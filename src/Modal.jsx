import React, { useEffect } from 'react'
import { X } from 'lucide-react'

export default function Modal({ title, subtitle, children, onClose, wide = false }) {
  useEffect(() => { const fn = e => { if (e.key === 'Escape') onClose() }; window.addEventListener('keydown', fn); const old = document.body.style.overflow; document.body.style.overflow = 'hidden'; return () => { window.removeEventListener('keydown', fn); document.body.style.overflow = old } }, [onClose])
  return <div className="modal-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}><section className={`modal ${wide ? 'wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}><header><div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div><button className="icon-btn" onClick={onClose} aria-label="Fechar"><X size={20}/></button></header><div className="modal-body">{children}</div></section></div>
}
