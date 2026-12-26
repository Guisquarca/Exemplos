import React, { useMemo, useState } from 'react'
import { ArrowRight, CalendarDays, Clock3, Download, Dumbbell, Flame, Search, Trash2, Utensils } from 'lucide-react'
import { Badge, Button, EmptyState, IconButton, MuscleTag, PageHeader } from './ui.jsx'
import { calorieStatus, dateKey, dateLabel, number, sessionKcal, sessionSets, sessionVolume, tdee, workoutMuscles } from './lib.js'

export default function History({ state, exercises, openModal, deleteSession, exportCSV }) {
  const [filter, setFilter] = useState('all'), [query, setQuery] = useState('')
  const inRange = (iso) => filter === 'all' || (Date.now() - new Date(iso).getTime()) / 86400000 <= Number(filter)
  const kcalOf = (s) => (typeof s.kcal === 'number' ? s.kcal : sessionKcal(s, state.profile.weight))

  const list = state.history.filter(s => inRange(s.date) && s.name.toLowerCase().includes(query.toLowerCase()))
  const target = tdee(state.profile)

  // Resumo por dia: treinos feitos + calorias ingeridas registradas
  const days = useMemo(() => {
    const map = new Map()
    const ensure = (d) => { if (!map.has(d)) map.set(d, { date: d, sessions: [], burned: 0, intake: null }); return map.get(d) }
    state.history.filter(s => inRange(s.date)).forEach(s => { const d = ensure(dateKey(s.date)); d.sessions.push(s); d.burned += kcalOf(s) })
    state.calories.filter(c => inRange(c.date + 'T12:00:00')).forEach(c => { ensure(c.date).intake = c.value })
    return [...map.values()].sort((a, b) => b.date.localeCompare(a.date))
  }, [state.history, state.calories, filter, state.profile.weight])

  const totalBurned = list.reduce((sum, s) => sum + kcalOf(s), 0)
  const intakes = days.filter(d => d.intake != null)
  const avgIntake = intakes.length ? Math.round(intakes.reduce((s, d) => s + d.intake, 0) / intakes.length) : null

  return <>
    <PageHeader title="Histórico" subtitle="Seus treinos, calorias gastas estimadas e calorias ingeridas, dia a dia.">
      <Button icon={Download} variant="secondary" onClick={exportCSV}>Exportar CSV</Button>
    </PageHeader>

    <div className="filter-row history-filters">
      <div className="filter-chips">{[['all', 'Todos'], ['7', '7 dias'], ['30', '30 dias']].map(([id, label]) => <button key={id} className={filter === id ? 'active' : ''} onClick={() => setFilter(id)}>{label}</button>)}</div>
      <label className="search-small"><Search size={16}/><input placeholder="Buscar treino…" value={query} onChange={e => setQuery(e.target.value)}/></label>
    </div>

    <div className="diet-kpis">
      <div className="card diet-kpi"><span>Treinos no período</span><strong>{list.length}</strong><p>{list.reduce((s, x) => s + sessionSets(x), 0)} séries no total</p></div>
      <div className="card diet-kpi"><span>Gasto estimado no treino</span><strong>{number(totalBurned)} <small>kcal</small></strong><p>Estimativa, não medição</p></div>
      <div className="card diet-kpi"><span>Ingestão média registrada</span><strong>{avgIntake != null ? number(avgIntake) : '—'} <small>kcal</small></strong><p>{avgIntake != null ? `Manutenção estimada: ${number(target)} kcal` : 'Registre calorias na aba Dieta'}</p></div>
    </div>

    <section className="card history-list" style={{ marginBottom: 18 }}>
      <div className="section-title" style={{ padding: '18px 20px 6px' }}><div><h3>Resumo por dia</h3><p>Calorias ingeridas (aba Dieta) e gasto estimado do treino do dia.</p></div></div>
      {days.map(d => {
        const status = d.intake != null ? calorieStatus(d.intake, state.profile) : null
        return <div className="calorie-log" key={d.date} style={{ padding: '0 20px' }}>
          <div>
            <span><CalendarDays size={14}/>{dateLabel(d.date + 'T12:00:00', { day: '2-digit', month: 'long' })}</span>
            <span style={{ flex: 2 }}>{d.sessions.length ? d.sessions.map(s => <Badge key={s.id} tone="lime">{s.name}</Badge>) : <span className="muted">Sem treino</span>}</span>
            <span><Flame size={14}/> {d.burned ? `${number(d.burned)} kcal treino` : '—'}</span>
            <span><Utensils size={14}/> {d.intake != null ? `${number(d.intake)} kcal ingeridas` : 'sem registro'}</span>
            {status ? <Badge tone={status.tone === 'green' ? 'green' : status.tone === 'amber' ? 'amber' : 'neutral'} dot>{status.label}</Badge> : null}
          </div>
        </div>
      })}
      {!days.length && <EmptyState icon={CalendarDays} title="Nada por aqui ainda" text="Conclua um treino ou registre calorias para ver o resumo do dia."/>}
    </section>

    <section className="card history-list">
      <div className="section-title" style={{ padding: '18px 20px 6px' }}><div><h3>Treinos feitos</h3><p>Qual treino foi feito em cada dia e quanto ele gastou (estimativa com 3,5 MET, peso atual).</p></div></div>
      {list.map(s => <article className="history-row" key={s.id}>
        <span className="history-icon"><Dumbbell size={22}/></span>
        <div className="history-name">
          <h3>{s.name}</h3>
          <p><CalendarDays size={13}/>{dateLabel(s.date, { day: '2-digit', month: 'long', year: 'numeric' })}<i>•</i><Clock3 size={13}/>{s.duration} min{s.partial ? <><i>•</i>parcial</> : null}</p>
          <div>{workoutMuscles(s, exercises).slice(0, 4).map(m => <MuscleTag key={m} id={m}/>)}</div>
        </div>
        <div className="history-stat"><strong>{number(kcalOf(s))}</strong><span>kcal estimadas</span></div>
        <div className="history-stat"><strong>{sessionSets(s)}</strong><span>séries</span></div>
        <div className="history-stat"><strong>{number(sessionVolume(s))}</strong><span>kg de volume</span></div>
        <Button variant="secondary" onClick={() => openModal({ type: 'history', session: s })}>Detalhes <ArrowRight size={14}/></Button>
        <IconButton icon={Trash2} label="Excluir treino do histórico" onClick={() => deleteSession(s.id)}/>
      </article>)}
      {!list.length && <EmptyState icon={Dumbbell} title="Nenhum treino ainda" text="Quando você concluir um treino na aba Treino do dia, ele aparece aqui com as calorias estimadas."/>}
    </section>
  </>
}
