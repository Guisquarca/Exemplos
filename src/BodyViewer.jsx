import React, { useEffect, useRef, useState } from 'react'
import { RotateCcw, RotateCw, Plus, Minus, Maximize2, Move3D, ChevronLeft, ChevronRight } from 'lucide-react'
import { createBodyViewer } from '../vendor/body3d/src/index.js'
import { estimatedFFMI, fatigueActivations, fatigueStatus, muscleById } from './lib.js'

const colors = { muscle: '#647b70', tissue: '#41534b', bone: '#83968b', cartilage: '#71887b', low: '#e9b65b', mid: '#ff5b61', high: '#ff303d', highlight: '#d2f85a', rim: '#90c6a3' }

function groupToMuscle(group = '', label = '') {
  const s = `${group} ${label}`.toLowerCase()
  if (s.includes('chest') || s.includes('peitoral')) return 'chest'
  if (s.includes('biceps') || s.includes('bíceps')) return 'biceps'
  if (s.includes('triceps') || s.includes('tríceps')) return 'triceps'
  if (s.includes('delt') || s.includes('delto')) return 'shoulders'
  if (s.includes('quad') || s.includes('femoral') || s.includes('vasto')) return 'quadriceps'
  if (s.includes('ham') || s.includes('bíceps femoral') || s.includes('posterior')) return 'hamstrings'
  if (s.includes('glute') || s.includes('glúte')) return 'glutes'
  if (s.includes('calf') || s.includes('gastro') || s.includes('soleus') || s.includes('panturr')) return 'calves'
  if (s.includes('abs') || s.includes('abd') || s.includes('obli')) return 'abdominals'
  if (s.includes('lat') || s.includes('dors')) return 'lats'
  if (s.includes('erector') || s.includes('lomb')) return 'lower back'
  if (s.includes('trap')) return 'traps'
  if (s.includes('forearm') || s.includes('antebra')) return 'forearms'
  if (s.includes('rhomboid') || s.includes('rombo')) return 'middle back'
  return null
}

function FallbackBody({ fatigue, sex, view }) {
  const color = (id) => fatigue[id] >= 25 ? fatigueStatus(fatigue[id]).color : '#71877a'
  return <svg className="fallback-body" viewBox="0 0 260 520" aria-label={`Modelo ${sex === 'male' ? 'masculino' : 'feminino'} de compatibilidade`}>
    <defs><linearGradient id="bodyGrad" x1="0" x2="1"><stop stopColor="#51675b"/><stop offset=".5" stopColor="#91a79a"/><stop offset="1" stopColor="#40584a"/></linearGradient></defs>
    <ellipse cx="130" cy="495" rx="65" ry="12" fill="#000" opacity=".3"/>
    <path d="M110 20Q130 5 150 20L157 54Q154 78 130 85Q106 78 103 54Z" fill="url(#bodyGrad)"/>
    <path d="M116 78L111 96Q78 99 67 118L44 195L24 258L36 266L63 211L84 159L89 235L78 327L82 421L74 478L95 482L112 420L126 337L134 337L148 420L165 482L186 478L178 421L182 327L171 235L176 159L197 211L224 266L236 258L216 195L193 118Q182 99 149 96L144 78Z" fill="url(#bodyGrad)" stroke="#a1b5a8" strokeWidth="1"/>
    {view === 'back' ? <><path d="M96 113Q112 103 128 113L126 188L94 172Z" fill={color('lats')}/><path d="M132 113Q148 103 164 113L166 172L134 188Z" fill={color('lats')}/><path d="M92 198L125 196L124 265L91 260Z" fill={color('glutes')}/><path d="M135 196L168 198L169 260L136 265Z" fill={color('glutes')}/><path d="M93 274L122 274L111 352L88 350Z" fill={color('hamstrings')}/><path d="M138 274L167 274L172 350L149 352Z" fill={color('hamstrings')}/></> : <><path d="M89 112Q110 103 127 116L126 153Q105 165 86 150Z" fill={color('chest')}/><path d="M133 116Q150 103 171 112L174 150Q155 165 134 153Z" fill={color('chest')}/><path d="M100 175L125 172L124 225L102 220Z" fill={color('abdominals')}/><path d="M135 172L160 175L158 220L136 225Z" fill={color('abdominals')}/><path d="M93 272L122 268L116 348L88 350Z" fill={color('quadriceps')}/><path d="M138 268L167 272L172 350L144 348Z" fill={color('quadriceps')}/></>}
    <path d="M69 117Q80 105 89 116L80 155L63 172L54 157Z" fill={color('shoulders')}/><path d="M171 116Q180 105 191 117L206 157L197 172L180 155Z" fill={color('shoulders')}/>
    <path d="M58 174L74 165L65 204L48 224L39 210Z" fill={color('biceps')}/><path d="M186 165L202 174L221 210L212 224L195 204Z" fill={color('biceps')}/>
    <path d="M44 224L58 216L42 255L29 254Z" fill={color('forearms')}/><path d="M202 216L216 224L231 254L218 255Z" fill={color('forearms')}/>
    <path d="M87 364L111 358L105 423L88 424Z" fill={color('calves')}/><path d="M149 358L173 364L172 424L155 423Z" fill={color('calves')}/>
  </svg>
}

export default function BodyViewer({ profile, fatigue, mode = 'fatigue', lastMuscles = [], expanded = false, onSelect }) {
  const host = useRef(null), viewer = useRef(null)
  const [ready, setReady] = useState(false), [failed, setFailed] = useState(false), [view, setView] = useState('front'), [rotate, setRotate] = useState(false), [selected, setSelected] = useState(null)
  const latest = useRef({ fatigue, mode, lastMuscles, profile })
  latest.current = { fatigue, mode, lastMuscles, profile }

  useEffect(() => {
    if (!host.current) return
    setReady(false); setFailed(false)
    let v
    try {
      v = createBodyViewer(host.current, { model: profile.sex, lod: 'lite', modelBaseUrl: `${import.meta.env.BASE_URL}models/`, view: { yaw: 12, pitch: 3, zoom: 1.03, focus: [0, 0, 0] }, locale: 'pt-BR', colors, credit: true, splitButton: false, showBones: false, hover: true, tooltip: true, transitionMs: 350, pixelRatio: Math.min(window.devicePixelRatio || 1, 1.75), ffmi: estimatedFFMI(profile) })
      viewer.current = v
      v.ready.then(() => { if (viewer.current !== v) return; setReady(true); v.setActivations(fatigueActivations(latest.current.fatigue, latest.current.mode, latest.current.lastMuscles)); v.setFfmi(estimatedFFMI(latest.current.profile)) }).catch(() => setFailed(true))
      v.addEventListener('select', e => { const p = e.detail; if (!p) return; const id = groupToMuscle(p.group || '', p.groupLabel || p.label || ''); const item = id ? muscleById[id] : null; setSelected(item?.name || p.groupLabel || p.label); if (id) onSelect?.(id) })
    } catch { setFailed(true) }
    return () => { if (v) v.dispose(); if (viewer.current === v) viewer.current = null }
  }, [profile.sex])

  useEffect(() => { if (ready && viewer.current) viewer.current.setActivations(fatigueActivations(fatigue, mode, lastMuscles)) }, [ready, fatigue, mode, lastMuscles])
  useEffect(() => { if (ready && viewer.current) viewer.current.setFfmi(estimatedFFMI(profile)) }, [ready, profile.weight, profile.height, profile.bodyFat])
  useEffect(() => { if (ready && viewer.current) viewer.current.setAutoRotate(rotate) }, [ready, rotate])
  const changeView = (v) => { setView(v); viewer.current?.setView(v) }
  const zoom = (factor) => { const v = viewer.current; if (!v) return; const current = v.getView(); v.setView({ ...current, zoom: Math.min(2, Math.max(.7, current.zoom * factor)) }) }

  return <div className={`body-viewer ${expanded ? 'expanded' : ''}`}>
    <div className="body-grid" aria-hidden="true" />
    <div className="body-orbit orbit-one" aria-hidden="true"/><div className="body-orbit orbit-two" aria-hidden="true"/>
    <div className="body-ruler"><span>{profile.height} cm</span><i/><i/><i/><i/><i/><i/><i/><i/></div>
    <div ref={host} className="body-canvas" aria-label="Corpo 3D interativo" />
    {!ready && !failed && <div className="model-loading"><span className="spinner"/><span>Carregando seu corpo 3D…</span></div>}
    {failed && <FallbackBody fatigue={fatigue} sex={profile.sex} view={view}/>}
    {selected && <div className="selected-muscle">{selected}<button onClick={() => setSelected(null)} aria-label="Fechar músculo selecionado">×</button></div>}
    <div className="body-view-controls"><button className={view === 'front' ? 'active' : ''} onClick={() => changeView('front')}>Frente</button><button className={view === 'back' ? 'active' : ''} onClick={() => changeView('back')}>Costas</button><span/><button aria-label="Girar corpo" className={rotate ? 'active' : ''} onClick={() => setRotate(!rotate)}><RotateCw size={15}/></button><button aria-label="Aproximar" onClick={() => zoom(1.15)}><Plus size={15}/></button><button aria-label="Afastar" onClick={() => zoom(.87)}><Minus size={15}/></button><button aria-label="Resetar visão" onClick={() => { setRotate(false); setView('front'); viewer.current?.setView({ yaw: 12, pitch: 3, zoom: 1.03, focus: [0,0,0] }) }}><RotateCcw size={15}/></button></div>
    <div className="body-hint"><Move3D size={12}/> Arraste para girar · role para aproximar</div>
  </div>
}
