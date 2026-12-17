import { useEffect, useRef } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Product } from '../lib/commerce'
import { Package } from 'lucide-react'
import { useState } from 'react'

export const panel = 'rounded-2xl border border-frame bg-panel'
export const input = 'min-h-11 w-full rounded-lg border border-frame bg-shell px-3 py-2 text-sm text-ink placeholder:text-muted focus:border-accent'
export const outline = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-frame bg-shell px-3.5 py-2 text-sm font-semibold text-ink transition hover:border-accent hover:bg-[#162342]'
export const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-electric px-4 py-2 text-sm font-bold text-white shadow-[0_4px_15px_#2459e028] transition hover:bg-[#1b4aca] disabled:opacity-60'
export const iconButton = 'inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted transition hover:bg-[#1a2846] hover:text-white'
export const linkStyle = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-2 text-sm font-bold text-accent hover:bg-[#18264a]'

export function Button({ variant = 'primary', children, type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'outline' | 'link' }) {
  return <button type={type} className={variant === 'outline' ? outline : variant === 'link' ? linkStyle : primary} {...props}>{children}</button>
}

export function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid min-w-0 gap-1.5 text-sm font-semibold text-ink">{label}{children}</label>
}

export function Empty({ icon: Icon, title, description, children }: { icon: LucideIcon; title: string; description: string; children?: ReactNode }) {
  return <div className="grid flex-1 place-content-center justify-items-center px-4 py-7 text-center">
    <span className="mb-3 grid size-13 place-items-center rounded-2xl border border-[#274375] bg-[#162747] text-accent"><Icon size={23} strokeWidth={1.65}/></span>
    <h3 className="font-display text-[15px] font-extrabold">{title}</h3>
    <p className="mt-1.5 max-w-80 text-sm leading-6 text-muted">{description}</p>
    {children && <div className="mt-3">{children}</div>}
  </div>
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const node = dialog.current
    const prior = document.activeElement instanceof HTMLElement ? document.activeElement : null
    node?.showModal()
    return () => { node?.close(); prior?.focus() }
  }, [])
  return <dialog ref={dialog} aria-label={title} onCancel={(event) => { event.preventDefault(); onClose() }} onClick={(event) => { if (event.target === event.currentTarget) onClose() }} className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-2xl overflow-auto rounded-2xl border border-frame bg-panel text-ink shadow-2xl backdrop:bg-[#03050bd9]">
    <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-frame bg-panel px-5 py-2"><h2 className="font-display text-lg font-extrabold">{title}</h2><button type="button" className={iconButton} aria-label="Fechar" onClick={onClose}><X size={20}/></button></div>
    <div className="p-5">{children}</div>
  </dialog>
}

export function ProductImage({ product, large = false }: { product: Product; large?: boolean }) {
  const [failed, setFailed] = useState('')
  return <div className={`${large ? 'h-48 w-full' : 'size-12 shrink-0'} grid place-items-center overflow-hidden rounded-lg border border-frame bg-[#152340] text-accent`}>
    {product.image && failed !== product.image ? <img src={product.image} alt={product.name} onError={() => setFailed(product.image)} className={`h-full w-full ${large ? 'object-contain' : 'object-cover'}`}/> : <Package size={large ? 36 : 20} aria-label="Imagem indisponível"/>}
  </div>
}
