import React from 'react'
import { number } from './lib.js'

export function Sparkline({ values = [3, 5, 4, 7, 6, 9, 8], color = '#d2f85a', fill = false }) {
  const max = Math.max(...values, 1), min = Math.min(...values, 0), range = max - min || 1
  const points = values.map((v, i) => `${i * 100 / (values.length - 1)},${34 - (v - min) / range * 28}`).join(' ')
  return <svg viewBox="0 0 100 38" preserveAspectRatio="none" className="sparkline" aria-hidden="true"><defs><linearGradient id={`spark-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".22"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs>{fill && <polygon points={`0,38 ${points} 100,38`} fill={`url(#spark-${color.replace('#','')})`}/>}<polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
}

export function BarChart({ data, accent = '#d2f85a', target, height = 140 }) {
  const max = Math.max(...data.map(d => d.value), target || 0, 1)
  return <div className="bar-chart" style={{ height }}><div className="bar-grid"><span>{number(max / 1000, 1)}k</span><span>{number(max / 2000, 1)}k</span><span>0</span></div><div className="bars">{data.map((d, i) => <div className="bar-col" key={i}><div className={`bar ${i === data.length - 1 ? 'current' : ''}`} style={{ height: `${Math.max(3, d.value / max * 100)}%`, background: i === data.length - 1 ? accent : undefined }} title={`${d.label}: ${number(d.value)} kg`}/><span>{d.label}</span></div>)}</div></div>
}

export function LineChart({ data, color = '#d2f85a', height = 145, unit = 'kg', target }) {
  if (!data.length) return <div className="empty-chart">Sem registros ainda</div>
  const vals = data.map(d => Number(d.value)), min = Math.min(...vals, target ?? Infinity) - .3, max = Math.max(...vals, target ?? -Infinity) + .3, range = max - min || 1
  const points = vals.map((v, i) => [i * 460 / Math.max(1, vals.length - 1), 110 - (v - min) / range * 90])
  const path = points.map(([x,y], i) => `${i ? 'L' : 'M'}${x},${y}`).join(' ')
  return <svg className="line-chart" viewBox="0 0 480 145" style={{ height }} role="img" aria-label="Gráfico de evolução"><defs><linearGradient id={`line-${color.replace('#','')}`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={color} stopOpacity=".2"/><stop offset="1" stopColor={color} stopOpacity="0"/></linearGradient></defs><line x1="0" y1="25" x2="480" y2="25" stroke="#252c35" strokeDasharray="4 5"/><line x1="0" y1="70" x2="480" y2="70" stroke="#252c35" strokeDasharray="4 5"/><line x1="0" y1="115" x2="480" y2="115" stroke="#252c35" strokeDasharray="4 5"/><path d={`${path} L460,125 L0,125 Z`} fill={`url(#line-${color.replace('#','')})`}/><path d={path} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>{points.map(([x,y], i) => <circle key={i} cx={x} cy={y} r={i === points.length - 1 ? 4 : 2.5} fill={i === points.length - 1 ? color : '#11171e'} stroke={color} strokeWidth="2"><title>{data[i].label || data[i].date}: {number(vals[i], 1)} {unit}</title></circle>)}{data.map((d,i) => <text key={i} x={i * 460 / Math.max(1, data.length - 1)} y="142" textAnchor={i === 0 ? 'start' : i === data.length - 1 ? 'end' : 'middle'} fill="#74808e" fontSize="10">{d.label || d.date.slice(8)}</text>)}</svg>
}

export function Ring({ value = 75, size = 68, color = '#d2f85a', stroke = 6, children }) {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r
  return <div className="ring" style={{ width: size, height: size }}><svg width={size} height={size}><circle cx={size/2} cy={size/2} r={r} fill="none" stroke="#26313a" strokeWidth={stroke}/><circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={`${c * value / 100} ${c}`} strokeLinecap="round" transform={`rotate(-90 ${size/2} ${size/2})`}/></svg><span>{children || `${Math.round(value)}%`}</span></div>
}
