import { ArrowRight, ExternalLink, ImagePlus, Package, Pencil, Radar, Search, Trash2 } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { id, levels, money, normalize, validUrl } from '../lib/commerce'
import type { Product } from '../lib/commerce'
import { Button, Empty, Field, input, outline, panel, ProductImage } from './UI'

export function ProductForm({ value, onSave, onClose }: { value?: Product; onSave: (p: Product) => void; onClose: () => void }) {
  const [error, setError] = useState('')
  const [image, setImage] = useState(value?.image.startsWith('data:') ? value.image : '')
  const [reading, setReading] = useState(false)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fields = new FormData(e.currentTarget)
    const get = (key: string) => String(fields.get(key) || '').trim()
    const price = Number(get('price'))
    if (!get('name') || !get('category') || !get('price') || !Number.isFinite(price) || price < 0) return setError('Preencha nome, categoria e um preço válido.')
    if ([get('url'), get('imageUrl')].some((url) => url && !validUrl(url))) return setError('Informe endereços HTTP ou HTTPS válidos.')
    setError('')
    onSave({ id: value?.id || id(), name: get('name'), price, category: get('category'), platform: get('platform'), url: get('url'), image: get('imageUrl') || image, description: get('description'), popularity: get('popularity'), potential: get('potential'), featured: fields.has('featured') })
  }
  return <form onSubmit={submit} className="grid gap-4">
    <Field label="Nome do produto"><input name="name" required maxLength={120} defaultValue={value?.name} className={input} placeholder="Ex.: Nome do produto"/></Field>
    <div className="grid gap-4 sm:grid-cols-2">
      <Field label="Preço (R$)"><input name="price" type="number" min="0" max="999999999" step="0.01" required defaultValue={value?.price} className={input} placeholder="0,00"/></Field>
      <Field label="Categoria"><input name="category" required maxLength={60} defaultValue={value?.category} className={input} placeholder="Ex.: Tecnologia"/></Field>
      <Field label="Plataforma (opcional)"><input name="platform" maxLength={60} defaultValue={value?.platform} className={input} placeholder="Nome da loja ou plataforma"/></Field>
      <Field label="Link de afiliado (opcional)"><input name="url" type="url" defaultValue={value?.url} className={input} placeholder="https://"/></Field>
      <Field label="Popularidade (avaliação manual)"><select name="popularity" defaultValue={value?.popularity} className={input}>{levels.map((level) => <option key={level}>{level}</option>)}</select></Field>
      <Field label="Potencial comercial (avaliação manual)"><select name="potential" defaultValue={value?.potential} className={input}>{levels.map((level) => <option key={level}>{level}</option>)}</select></Field>
    </div>
    <Field label="Descrição"><textarea name="description" rows={2} maxLength={1800} defaultValue={value?.description} className={input}/></Field>
    <Field label="URL da imagem (opcional)"><input name="imageUrl" type="url" defaultValue={value?.image.startsWith('data:') ? '' : value?.image} className={input} placeholder="https://"/></Field>
    <Field label="Ou envie uma imagem local (até 1 MB)"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif" className={input} onChange={(e) => {
      const file = e.target.files?.[0]
      if (!file) return
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 1_048_576) { e.target.value = ''; setError('Use uma imagem PNG, JPEG, WebP ou GIF de até 1 MB.'); return }
      setError(''); setReading(true)
      const reader = new FileReader()
      reader.onload = () => { setImage(String(reader.result)); setReading(false) }
      reader.onerror = () => { setError('Não foi possível ler a imagem.'); setReading(false) }
      reader.readAsDataURL(file)
    }}/></Field>
    {image && <div className="flex flex-wrap items-center gap-2 text-sm text-muted"><ImagePlus size={16}/> Imagem local selecionada <Button variant="link" onClick={() => setImage('')}>Remover imagem</Button></div>}
    <label className="flex min-h-11 items-center gap-2 text-sm font-semibold"><input name="featured" type="checkbox" defaultChecked={value?.featured} className="size-4 accent-electric"/> Mostrar em produtos em destaque</label>
    {error && <p role="alert" className="text-sm text-[#ffadad]">{error}</p>}
    <div className="flex flex-wrap justify-end gap-2"><Button variant="outline" onClick={onClose}>Cancelar</Button><Button type="submit" disabled={reading}>Salvar produto</Button></div>
  </form>
}

export default function Catalog({ products, add, open, edit, remove, radar = false }: { products: Product[]; add: () => void; open: (p: Product) => void; edit: (p: Product) => void; remove: (p: Product) => void; radar?: boolean }) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [platform, setPlatform] = useState('')
  const [price, setPrice] = useState('')
  const [popularity, setPopularity] = useState('')
  const [potential, setPotential] = useState('')
  const unique = (values: string[]) => [...new Set(values.filter(Boolean))].sort((a, b) => a.localeCompare(b, 'pt-BR'))
  const selected = products.filter((p) => normalize(`${p.name} ${p.description} ${p.category}`).includes(normalize(search)) && (!category || p.category === category) && (!radar || ((!platform || p.platform === platform) && (!price || p.price <= Number(price)) && (!popularity || p.popularity === popularity) && (!potential || p.potential === potential))))
  const select = (label: string, value: string, setter: (v: string) => void, options: string[]) => <Field label={label}><select className={input} value={value} onChange={(e) => setter(e.target.value)}><option value="">Todos</option>{options.map((v) => <option key={v}>{v}</option>)}</select></Field>
  return <section className={`${panel} p-4 sm:p-5`}>
    {radar && <div className="mb-4 flex gap-2 rounded-lg border border-[#29467c] bg-[#142347] p-3 text-sm text-[#c4d7ff]"><Radar size={18} className="shrink-0"/> O radar usa apenas o catálogo e as avaliações que você cadastrou. Não há coleta externa nem estimativas de mercado.</div>}
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <Field label="Pesquisar"><span className="relative"><Search size={17} className="pointer-events-none absolute top-3.5 left-3 text-muted"/><input className={`${input} pl-9`} placeholder="Buscar no catálogo" value={search} onChange={(e) => setSearch(e.target.value)}/></span></Field>
      {select('Categoria', category, setCategory, unique(products.map((p) => p.category)))}
      {radar && <>{select('Plataforma', platform, setPlatform, unique(products.map((p) => p.platform)))}<Field label="Preço máximo (R$)"><input className={input} type="number" step="0.01" min="0" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="Sem limite"/></Field>{select('Popularidade', popularity, setPopularity, levels)}{select('Potencial comercial', potential, setPotential, levels)}</>}
    </div>
    <div className="mt-3 flex min-h-11 items-center justify-between gap-3 text-sm text-muted"><span aria-live="polite">{selected.length} {selected.length === 1 ? 'produto encontrado' : 'produtos encontrados'}</span>{(search || category || price || platform || popularity || potential) && <Button variant="link" onClick={() => { setSearch(''); setCategory(''); setPrice(''); setPlatform(''); setPopularity(''); setPotential('') }}>Limpar filtros</Button>}</div>
    {!selected.length ? <Empty icon={radar ? Radar : Package} title={products.length ? 'Nenhum resultado' : radar ? 'Nenhuma oportunidade cadastrada' : 'Seu catálogo está vazio'} description={products.length ? 'Ajuste os filtros para encontrar produtos.' : 'Adicione um produto para começar a organizar seu catálogo.'}>{!products.length && <Button onClick={add}>Cadastrar produto</Button>}</Empty> :
      <div className="grid gap-3 sm:grid-cols-2 2xl:grid-cols-3">{selected.map((p) => <article key={p.id} className={`${panel} min-w-0 bg-shell p-3`}>
        <div className="flex items-start gap-3"><ProductImage product={p}/><div className="min-w-0 flex-1"><h3 className="break-words font-bold">{p.name}</h3><p className="break-words text-sm text-muted">{p.category}{p.platform && ` · ${p.platform}`}</p></div><strong className="shrink-0 text-sm text-accent">{money(p.price)}</strong></div>
        {radar && <p className="mt-3 text-sm text-muted">Popularidade: {p.popularity} <br/>Potencial: {p.potential}</p>}
        <div className="mt-3 flex flex-wrap gap-2"><Button variant="outline" onClick={() => open(p)}>Detalhes <ArrowRight size={15}/></Button>{!radar && <><Button variant="link" onClick={() => edit(p)} aria-label={`Editar ${p.name}`}><Pencil size={16}/></Button><Button variant="link" onClick={() => remove(p)} aria-label={`Excluir ${p.name}`}><Trash2 size={16}/></Button></>}</div>
      </article>)}</div>}
  </section>
}

export function ProductDetails({ value, edit }: { value: Product; edit: () => void }) {
  return <div className="grid gap-4">
    <ProductImage product={value} large/>
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="text-sm text-muted">{value.category}{value.platform && ` · ${value.platform}`}</p><strong className="text-lg text-accent">{money(value.price)}</strong></div>
    <p className="whitespace-pre-wrap break-words text-sm text-muted">{value.description || 'Sem descrição.'}</p>
    <p className="text-sm text-muted">Popularidade: {value.popularity} · Potencial comercial: {value.potential}{value.featured ? ' · Em destaque' : ''}</p>
    <div className="flex flex-wrap gap-2"><Button onClick={edit}><Pencil size={16}/> Editar produto</Button>{validUrl(value.url) && <a href={value.url} target="_blank" rel="noopener noreferrer sponsored" className={outline}>Abrir link de afiliado <ExternalLink size={15}/></a>}</div>
  </div>
}
