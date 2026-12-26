import React from 'react'
import { Dumbbell, Activity, MoveUpRight, Flame, Target, Scale, CalendarDays, ChevronRight, Plus, Search, Check, X, ArrowUpRight, Info } from 'lucide-react'
import { muscleById } from './lib.js'

export function IconButton({ icon: Icon, label, onClick, className = '', children }) { return <button className={`icon-btn ${className}`} onClick={onClick} aria-label={label} title={label}>{Icon && <Icon size={18}/>} {children}</button> }
export function Button({ children, icon: Icon, variant = 'primary', className = '', ...props }) { return <button className={`btn ${variant} ${className}`} {...props}>{Icon && <Icon size={16}/>} {children}</button> }
export function Badge({ children, tone = 'neutral', dot = false }) { return <span className={`badge ${tone}`}>{dot && <i/>}{children}</span> }
export function MuscleTag({ id, children }) { const m = muscleById[id]; return <span className={`muscle-tag ${m?.icon || ''}`}>{children || m?.short || id}</span> }
export function ExerciseIcon({ muscle = 'chest', size = 20 }) { const m = muscleById[muscle]; const icon = m?.icon || 'chest'; return <span className={`exercise-icon ${icon}`}>{icon === 'legs' ? <Activity size={size}/> : icon === 'core' ? <Target size={size}/> : icon === 'back' ? <MoveUpRight size={size}/> : <Dumbbell size={size}/>}</span> }
export function PageHeader({ eyebrow, title, subtitle, children }) { return <div className="page-header"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1><p>{subtitle}</p></div><div className="page-actions">{children}</div></div> }
export function EmptyState({ icon: Icon = Search, title = 'Nada por aqui ainda', text, action }) { return <div className="empty-state"><span><Icon size={28}/></span><h3>{title}</h3><p>{text}</p>{action}</div> }
export function SectionTitle({ title, subtitle, children }) { return <div className="section-title"><div><h3>{title}</h3>{subtitle && <p>{subtitle}</p>}</div>{children}</div> }
export function Progress({ value = 0, color = 'lime', label }) { return <div className="progress-wrap"><div className={`progress ${color}`}><span style={{ width: `${Math.max(0, Math.min(100, value))}%` }}/></div>{label && <span className="progress-label">{label}</span>}</div> }
