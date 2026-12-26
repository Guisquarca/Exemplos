import React, { useMemo, useState } from 'react'
import { Activity, ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Dumbbell, Flame, Info, Maximize2, MoreHorizontal, Plus, Scale, Sparkles, Target, TrendingUp, Zap } from 'lucide-react'
import BodyViewer from './BodyViewer.jsx'
import { BarChart, LineChart, Ring, Sparkline } from './Charts.jsx'
import { Badge, Button, ExerciseIcon, IconButton, MuscleTag, PageHeader, Progress, SectionTitle } from './ui.jsx'
import { MUSCLES, calorieStatus, clamp, dateLabel, fatigueStatus, muscleById, number, relativeTime, sessionSets, sessionVolume, weeklySessions, weeklyVolume, workoutMuscles } from './lib.js'

function Kpi({ icon: Icon, title, value, suffix, detail, trend, spark, color = '#d2f85a' }) { return <article className="kpi-card"><div className="kpi-top"><span className="kpi-icon"><Icon size={17}/></span><span>{title}</span><MoreHorizontal size={16} className="muted"/></div><div className="kpi-main"><div><strong>{value}</strong>{suffix && <span className="kpi-suffix">{suffix}</span>}</div><Sparkline values={spark} color={color} fill/></div><div className="kpi-bottom">{trend && <span className="trend"><ArrowUpRight size={13}/>{trend}</span>}<span>{detail}</span></div></article> }

export default function Dashboard({ state, exercises, fatigue, heatMode, setHeatMode, navigate, openModal, startWorkout }) {
  const [range, setRange] = useState(7)
  const current = state.workouts.find(w => w.id === state.selectedWorkout) || state.workouts[0]
  const sessions = weeklySessions(state.history, range)
  const volume = sessions.reduce((s, x) => s + sessionVolume(x), 0)
  const previous = state.history.filter(s => { const h = (Date.now() - new Date(s.date).getTime()) / 3600000; return h > range * 24 && h <= range * 48 })
  const previousVolume = previous.reduce((s,x) => s + sessionVolume(x),0)
  const volumeTrend = previousVolume ? Math.round((volume / previousVolume - 1) * 100) : null
  const major = ['chest','lats','shoulders','biceps','triceps','quadriceps','hamstrings','glutes']
  const recovery = Math.round(100 - major.reduce((s,m) => s + fatigue[m],0) / major.length)
  const fatigued = major.filter(m => fatigue[m] >= 65)
  const latest = state.history[0]
  const lastMuscles = latest ? workoutMuscles(latest, exercises) : []
  const weightDelta = state.weights.length > 1 ? state.weights.at(-1).value - state.weights[0].value : 0
  const calories = state.calories.at(-1)?.value
  const calStatus = calories ? calorieStatus(calories, state.profile) : null
  const chart = weeklyVolume(state.history, exercises)
  const weightChart = state.weights.slice(-7).map(w => ({ ...w, label: dateLabel(w.date, { day: '2-digit', month: '2-digit' }) }))
  const topFatigue = [...MUSCLES].filter(m => major.includes(m.id)).sort((a,b) => fatigue[b.id] - fatigue[a.id]).slice(0,5)
  const goal = state.goals.weight
  const goalProgress = goal ? clamp((goal.start - state.profile.weight) / (goal.start - goal.target) * 100, 0, 100) : 0
  const totalSets = current?.exercises.reduce((s,e) => s + e.sets,0) || 0
  const insightMuscle = fatigued[0] || major.sort((a,b) => fatigue[b] - fatigue[a])[0]
  const insightText = fatigue[insightMuscle] >= 25 ? `Seu ${muscleById[insightMuscle]?.short.toLowerCase() || 'músculo'} ainda está em recuperação. Priorize outros grupos e observe sua performance.` : 'Sua recuperação está boa. Mantenha a consistência e aumente a carga de forma progressiva.'

  return <>
    <PageHeader title="Visão geral" subtitle="Treine com intenção. Evolua com dados."><label className="select-wrap"><CalendarDays size={15}/><select value={range} onChange={e => setRange(Number(e.target.value))}><option value="7">Últimos 7 dias</option><option value="30">Últimos 30 dias</option></select><ChevronDown size={14}/></label><Button icon={Plus} onClick={() => navigate('builder')}>Novo treino</Button></PageHeader>
    <div className="kpi-grid">
      <Kpi icon={Dumbbell} title="Treinos na semana" value={sessions.length} suffix={`/ ${state.profile.weeklyTarget}`} detail="consistência é o que transforma" trend={previous.length ? `+${Math.max(0, sessions.length - previous.length)} vs. anterior` : 'Sua semana está começando'} spark={[2,3,2,4,3,4,4]}/>
      <Kpi icon={TrendingUp} title="Volume de treino" value={number(volume)} suffix="kg" detail={`nos últimos ${range} dias`} trend={volumeTrend ? `${volumeTrend > 0 ? '+' : ''}${volumeTrend}% vs. anterior` : 'Carga × repetições'} spark={chart.map(d => d.value)} color="#8dd8ff"/>
      <Kpi icon={Scale} title="Peso atual" value={number(state.profile.weight,1)} suffix="kg" detail={weightDelta ? `${weightDelta < 0 ? '−' : '+'}${number(Math.abs(weightDelta),1)} kg nos últimos 7 dias` : 'registre sua evolução'} trend={goal ? `Meta: ${number(goal.target,1)} kg` : 'Acompanhe sua tendência'} spark={state.weights.slice(-7).map(w => w.value)} color="#bca3ff"/>
      <Kpi icon={Activity} title="Recuperação média" value={recovery} suffix="%" detail={`${fatigued.length} grupos com fadiga alta`} trend="Estimativa individual" spark={[60,65,62,70,72,76,recovery]} color="#ff9a76"/>
    </div>
    <div className="dashboard-main-grid">
      <section className="card body-card">
        <div className="card-header"><div><div className="title-row"><h2>Mapa muscular 3D</h2><Badge tone="green" dot>Interativo</Badge></div><p>Seu corpo, suas medidas e sua recuperação.</p></div><div className="body-header-actions"><div className="segmented"><button className={state.profile.sex === 'male' ? 'active' : ''} onClick={() => openModal({ type: 'sex', value: 'male' })}>Masculino</button><button className={state.profile.sex === 'female' ? 'active' : ''} onClick={() => openModal({ type: 'sex', value: 'female' })}>Feminino</button></div><IconButton icon={Maximize2} label="Expandir corpo 3D" onClick={() => openModal({ type: 'body' })}/></div></div>
        <div className="body-stage"><div className="body-metrics"><span><Scale size={13}/> {number(state.profile.weight,1)} <small>kg</small></span><span><ArrowUpRight size={13}/> {state.profile.height} <small>cm</small></span><button onClick={() => openModal({ type: 'profile' })}>Editar <ChevronDown size={12}/></button></div><div className="body-mode"><button className={heatMode === 'fatigue' ? 'active' : ''} onClick={() => setHeatMode('fatigue')}>Fadiga</button><button className={heatMode === 'last' ? 'active' : ''} onClick={() => setHeatMode('last')}>Último treino</button></div><BodyViewer profile={state.profile} fatigue={fatigue} mode={heatMode} lastMuscles={lastMuscles} onSelect={id => openModal({ type: 'muscle', id })}/><div className="muscle-readout"><div className="readout-title"><span className="live-dot"/> FADIGA ESTIMADA</div>{topFatigue.map(m => <div className="muscle-readout-row" key={m.id}><span><i style={{ background: fatigueStatus(fatigue[m.id]).color }}/>{m.short}</span><strong style={{ color: fatigueStatus(fatigue[m.id]).color }}>{fatigue[m.id]}<small>%</small></strong></div>)}</div></div>
        <div className="body-footer"><div className="legend"><span><i className="green"/>Recuperado</span><span><i className="amber"/>Recuperando</span><span><i className="red"/>Fadigado</span></div></div>
      </section>
      <section className="card today-card"><div className="card-header"><div className="title-row"><h2>Treino do dia</h2><Badge tone="lime">Hoje</Badge></div><IconButton icon={MoreHorizontal} label="Escolher treino" onClick={() => navigate('today')}/></div><div className="today-intro"><span className="workout-code">{current?.short || 'A'}</span><h3>{current?.name || 'Crie seu primeiro treino'}</h3><p>{current?.exercises.length || 0} exercícios <span>•</span> {totalSets} séries <span>•</span> ~55 min</p></div><div className="today-progress"><span>Seu próximo passo</span><strong>0/{current?.exercises.length || 0}</strong></div><Progress value={0}/><div className="today-exercises">{current?.exercises.slice(0,4).map((e,i) => { const x = exercises.find(x => x.id === e.id); return <button key={`${e.id}-${i}`} className="today-exercise" onClick={() => x && openModal({ type: 'exercise', exercise: x })}><ExerciseIcon muscle={x?.primaryMuscles?.[0]}/><span><strong>{x?.name || e.id.replaceAll('_',' ')}</strong><small>{e.sets} séries × {e.reps} <i>•</i> {e.weight ? `${e.weight} kg` : 'Peso corporal'}</small></span><span className="exercise-check"/></button> })}</div><button className="text-link today-all" onClick={() => navigate('today')}>Ver treino completo <ArrowRight size={14}/></button><Button icon={Dumbbell} className="full" onClick={() => startWorkout(current?.id)}>Iniciar treino <ArrowRight size={16}/></Button></section>
    </div>
    <div className="dashboard-bottom-grid">
      <section className="card chart-card"><SectionTitle title="Volume de treino" subtitle="Carga × repetições por dia"><Badge tone="neutral">Esta semana</Badge></SectionTitle><div className="chart-summary"><strong>{number(chart.reduce((s,d)=>s+d.value,0))}<small> kg</small></strong><span className="muted">{chart.filter(d=>d.value>0).length} dias ativos</span></div><BarChart data={chart}/></section>
      <section className="card chart-card"><SectionTitle title="Evolução do peso" subtitle="A tendência importa mais que um dia"><button className="text-link" onClick={() => navigate('goals')}>Ver metas <ArrowUpRight size={14}/></button></SectionTitle><div className="chart-summary"><strong>{number(state.profile.weight,1)}<small> kg</small></strong><span className={weightDelta <= 0 ? 'positive' : 'muted'}>{weightDelta < 0 ? '↘' : '↗'} {number(Math.abs(weightDelta),1)} kg</span></div><LineChart data={weightChart}/></section>
      <section className="card insight-card"><div className="insight-icon"><Sparkles size={21}/></div><Badge tone="lime">INSIGHT FORMA</Badge><h3>Recuperar também é treinar.</h3><p>{insightText}</p><div className="insight-bottom"><span className="live-dot"/> Baseado no seu histórico de treino</div></section>
    </div>
    <div className="dashboard-footer"><span><span className="live-dot"/> Dados salvos neste navegador</span><span>Modelo 3D: BodyParts3D / DBCLS · CC BY 4.0</span></div>
  </>
}
