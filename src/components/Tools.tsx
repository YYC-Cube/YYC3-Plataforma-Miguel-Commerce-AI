import { useState } from 'react'
import type { FormEvent } from 'react'
import { ArrowDownToLine, Check, Clipboard, ExternalLink, FileText, GitCompareArrows, Link2, Plus, Sparkles, Trash2, Zap } from 'lucide-react'
import { contentTypes, dateLabel, id, localProvider, money, normalize, validUrl } from '../lib/commerce'
import type { Entry, Offer, Workspace } from '../lib/commerce'
import { Button, Empty, Field, input, Modal, outline, panel } from './UI'

export function Compare({ data, add, remove, addProduct }: { data: Workspace; add: (offer: Offer) => boolean; remove: (offer: Offer) => void; addProduct: () => void }) {
  const [productId, select] = useState('')
  const [open, setOpen] = useState(false)
  const [error, setError] = useState('')
  const product = data.products.find((p) => p.id === productId) || data.products[0]
  const offers = data.offers.filter((o) => o.productId === product?.id).sort((a, b) => a.price - b.price)
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!product) return
    const values = new FormData(e.currentTarget)
    const platform = String(values.get('platform') || '').trim()
    const price = Number(values.get('price'))
    const url = String(values.get('url') || '').trim()
    if (!platform || !Number.isFinite(price) || price < 0 || (url && !validUrl(url))) return setError('Preencha plataforma e preço válidos. Use HTTP ou HTTPS no link.')
    if (add({ id: id(), productId: product.id, platform, price, url, date: new Date().toISOString() })) setOpen(false)
  }
  return <section className={`${panel} p-4 sm:p-5`}>
    {!product ? <Empty icon={GitCompareArrows} title="Cadastre um produto para comparar" description="Adicione preços que você encontrou em lojas diferentes e compare os valores informados."><Button onClick={addProduct}>Cadastrar produto</Button></Empty> : <>
      <div className="flex flex-wrap items-end justify-between gap-3"><div className="w-full max-w-sm"><Field label="Produto"><select className={input} value={product.id} onChange={(e) => select(e.target.value)}>{data.products.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></Field></div><Button onClick={() => { setError(''); setOpen(true) }}><Plus size={16}/> Adicionar preço</Button></div>
      <p className="mt-3 text-sm text-muted">Preços informados manualmente. Verifique frete, disponibilidade e preço final na loja.</p>
      {!offers.length ? <Empty icon={GitCompareArrows} title="Nenhum preço informado" description="Adicione ofertas para comparar os preços deste produto."/> : <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{offers.map((o) => <article key={o.id} className={`${panel} bg-shell p-4`}><h3 className="break-words font-bold">{o.platform}</h3><p className="my-1 text-xl font-bold text-accent">{money(o.price)} {offers.length > 1 && o.price === offers[0].price && <span className="ml-1 rounded-full bg-[#17384a] px-2 py-1 text-xs text-[#a3f2dd]">Menor preço informado</span>}</p><p className="text-sm text-muted">Registrado em {dateLabel(o.date, true)}</p><div className="mt-3 flex flex-wrap gap-2">{validUrl(o.url) && <a className={outline} href={o.url} target="_blank" rel="noopener noreferrer">Abrir oferta <ExternalLink size={14}/></a>}<Button variant="link" onClick={() => remove(o)} aria-label={`Remover oferta de ${o.platform}`}><Trash2 size={16}/></Button></div></article>)}</div>}
    </>}
    {open && <Modal title="Adicionar preço manual" onClose={() => setOpen(false)}><form onSubmit={submit} className="grid gap-4"><Field label="Loja ou plataforma"><input name="platform" required maxLength={60} className={input}/></Field><Field label="Preço (R$)"><input className={input} name="price" type="number" required min="0" max="999999999" step="0.01"/></Field><Field label="Link da oferta (opcional)"><input className={input} name="url" type="url"/></Field>{error && <p role="alert" className="text-sm text-[#ffadad]">{error}</p>}<Button type="submit">Salvar preço</Button></form></Modal>}
  </section>
}

export function Content({ data, studio, save, remove, copy }: { data: Workspace; studio: boolean; save: (entry: Entry) => boolean; remove: (entry: Entry) => void; copy: (text: string) => void }) {
  const [kind, setKind] = useState(studio ? contentTypes[0] : contentTypes[7])
  const [result, setResult] = useState<Entry>()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('')
  const [error, setError] = useState('')
  async function generate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const values = new FormData(e.currentTarget)
    const product = data.products.find((p) => p.id === values.get('product'))
    const subject = String(values.get('subject') || '').trim() || product?.name
    if (!subject) return setError('Informe um assunto ou selecione um produto.')
    setError('')
    setResult({ id: id(), title: `${kind}: ${subject}`, body: await localProvider.generate({ kind, subject, audience: String(values.get('audience') || '').trim() || 'seu público', notes: String(values.get('notes') || '').trim(), product }), kind, active: false })
  }
  const drafts = data.drafts.filter((d) => (!filter || d.kind === filter) && normalize(`${d.title} ${d.body}`).includes(normalize(query)))
  return <>
    <div className="mb-4 flex gap-2 rounded-xl border border-[#29467c] bg-[#142347] p-4 text-sm text-[#c4d7ff]"><Sparkles size={19} className="shrink-0"/> {studio ? 'Os rascunhos são criados a partir de modelos locais. Revise os textos antes de publicar.' : 'API de IA não conectada. As sugestões abaixo usam modelos locais e não consultam dados externos.'}</div>
    <div className="grid gap-4 lg:grid-cols-2">
      <form onSubmit={generate} className={`${panel} grid content-start gap-4 p-4 sm:p-5`}>
        <Field label="Ferramenta"><select className={input} value={kind} onChange={(e) => setKind(e.target.value)}>{contentTypes.map((k) => <option key={k}>{k}</option>)}</select></Field>
        <Field label="Produto do catálogo (opcional)"><select className={input} name="product"><option value="">Selecione um produto</option>{data.products.map((p) => <option value={p.id} key={p.id}>{p.name}</option>)}</select></Field>
        <Field label="Assunto"><input className={input} name="subject" maxLength={120} placeholder="Use um assunto livre ou selecione um produto"/></Field>
        <Field label="Público-alvo (opcional)"><input className={input} name="audience" maxLength={120} placeholder="Para quem é o conteúdo?"/></Field>
        <Field label="Contexto (opcional)"><textarea className={input} name="notes" rows={3} maxLength={900} placeholder="Informações verificadas ou objetivo da peça"/></Field>
        {error && <p className="text-sm text-[#ffadad]" role="alert">{error}</p>}
        <Button type="submit"><Sparkles size={16}/> Gerar com modelo local</Button>
      </form>
      <section className={`${panel} flex flex-col p-4 sm:p-5`}>
        {!result ? <Empty icon={FileText} title="Nenhum rascunho aberto" description="Gere uma sugestão ou abra um rascunho salvo no Estúdio de Conteúdo."/> : <div className="grid gap-4">
          <Field label="Título"><input className={input} maxLength={170} value={result.title} onChange={(e) => setResult({ ...result, title: e.target.value })}/></Field>
          <Field label="Resultado editável"><textarea className={input} rows={10} maxLength={6000} value={result.body} onChange={(e) => setResult({ ...result, body: e.target.value })}/></Field>
          <div className="flex flex-wrap gap-2"><Button disabled={!result.body.trim() || !result.title.trim()} onClick={() => save({ ...result, body: result.body.trim(), title: result.title.trim() })}>Salvar no estúdio</Button><Button variant="outline" disabled={!result.body.trim()} onClick={() => copy(result.body)}><Clipboard size={16}/> Copiar</Button></div>
        </div>}
      </section>
    </div>
    {studio && <section className={`${panel} mt-4 p-4 sm:p-5`}><h2 className="mb-3 font-display text-lg font-extrabold">Rascunhos salvos</h2><div className="grid gap-3 sm:grid-cols-2"><Field label="Pesquisar rascunhos"><input className={input} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Título ou conteúdo"/></Field><Field label="Tipo de conteúdo"><select className={input} value={filter} onChange={(e) => setFilter(e.target.value)}><option value="">Todos</option>{contentTypes.map((k) => <option key={k}>{k}</option>)}</select></Field></div>
      {!drafts.length ? <Empty icon={FileText} title={data.drafts.length ? 'Nenhum rascunho encontrado' : 'Nenhum rascunho salvo'} description="Os conteúdos salvos no estúdio ficam neste navegador."/> : <ul className="mt-3 divide-y divide-frame">{drafts.map((d) => <li key={d.id} className="flex flex-wrap items-center justify-between gap-2 py-2"><span className="min-w-0 break-words text-sm">{d.title}</span><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => { setResult(d); document.getElementById('workspace-main')?.scrollIntoView(); }}>Abrir</Button><Button variant="link" aria-label={`Excluir ${d.title}`} onClick={() => { remove(d); if (result?.id === d.id) setResult(undefined) }}><Trash2 size={16}/></Button></div></li>)}</ul>}
    </section>}
  </>
}

export function Affiliates({ data, copy, go }: { data: Workspace; copy: (value: string) => void; go: () => void }) {
  const [search, setSearch] = useState('')
  const links = data.products.filter((p) => validUrl(p.url))
  const filtered = links.filter((p) => normalize(`${p.name} ${p.platform}`).includes(normalize(search)))
  return <section className={`${panel} p-4 sm:p-5`}><Field label="Pesquisar links de afiliado"><input className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Nome ou plataforma"/></Field>
    {!filtered.length ? <Empty icon={Link2} title={links.length ? 'Nenhum resultado' : 'Nenhum link de afiliado cadastrado'} description="Os links informados nos produtos aparecem aqui. Nenhuma venda ou clique é rastreado.">{!links.length && <Button onClick={go}>Abrir catálogo</Button>}</Empty> : <ul className="mt-4 divide-y divide-frame">{filtered.map((p) => <li key={p.id} className="flex flex-wrap items-center justify-between gap-2 py-3"><div className="min-w-0"><p className="break-words font-bold">{p.name}</p><p className="break-all text-sm text-muted">{p.url}</p></div><div className="flex flex-wrap gap-2"><Button variant="outline" onClick={() => copy(p.url)}><Clipboard size={16}/> Copiar</Button><a className={outline} href={p.url} target="_blank" rel="noopener noreferrer sponsored">Abrir <ExternalLink size={14}/></a></div></li>)}</ul>}
  </section>
}

const checks = ['Produtos sem link de afiliado', 'Produtos sem avaliação comercial', 'Produtos sem preços para comparar']
export function Planner({ data, routines, save, remove, run }: { data: Workspace; routines: boolean; save: (e: Entry) => boolean; remove: (e: Entry) => void; run: (e: Entry, products: string[]) => void }) {
  const [form, setForm] = useState<Entry>()
  const [result, setResult] = useState<{ title: string; products: string[] }>()
  const [error, setError] = useState('')
  const items = routines ? data.routines : data.campaigns
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!form) return
    if (!form.title.trim()) return setError('Informe um nome.')
    if (save({ ...form, title: form.title.trim(), body: form.body.trim() })) setForm(undefined)
  }
  function execute(entry: Entry) {
    const products = data.products.filter((p) => entry.kind === checks[0] ? !validUrl(p.url) : entry.kind === checks[1] ? [p.popularity, p.potential].includes('Não avaliado') : !data.offers.some((o) => o.productId === p.id)).map((p) => p.name)
    setResult({ title: entry.title, products })
    run(entry, products)
  }
  return <section className={`${panel} p-4 sm:p-5`}>
    <div className="flex flex-wrap items-center justify-between gap-3"><p className="max-w-xl text-sm text-muted">{routines ? 'Crie verificações manuais do catálogo. As rotinas não rodam em segundo plano.' : 'Organize o planejamento local. Nenhuma campanha é publicada ou veiculada pela plataforma.'}</p><Button onClick={() => { setError(''); setForm({ id: id(), title: '', body: '', kind: routines ? checks[0] : 'Rascunho', active: false }) }}><Plus size={16}/> {routines ? 'Nova rotina' : 'Nova campanha'}</Button></div>
    {!items.length ? <Empty icon={routines ? Zap : FileText} title={routines ? 'Nenhuma rotina cadastrada' : 'Nenhuma campanha cadastrada'} description={routines ? 'Crie uma rotina para verificar os dados já cadastrados.' : 'Crie uma campanha para planejar sua divulgação.'}/> : <div className="mt-4 grid gap-3 sm:grid-cols-2">{items.map((item) => <article key={item.id} className={`${panel} min-w-0 bg-shell p-4`}><h3 className="break-words font-bold">{item.title}</h3><p className="mt-1 text-sm text-accent">{item.kind}</p>{item.body && <p className="mt-2 whitespace-pre-wrap break-words text-sm text-muted">{item.body}</p>}<div className="mt-3 flex flex-wrap gap-2">{routines && <Button onClick={() => execute(item)}><Check size={16}/> Executar verificação</Button>}<Button variant="outline" onClick={() => { setError(''); setForm(item) }}>Editar</Button><Button variant="link" onClick={() => { remove(item); setResult(undefined) }} aria-label={`Excluir ${item.title}`}><Trash2 size={16}/></Button></div></article>)}</div>}
    {result && <div role="status" className="mt-4 rounded-lg border border-frame p-4 text-sm"><p className="font-bold">{result.title}: {result.products.length} {result.products.length === 1 ? 'pendência' : 'pendências'}</p>{result.products.length > 0 ? <ul className="mt-2 list-disc pl-5 text-muted">{result.products.map((name, i) => <li className="break-words" key={`${name}-${i}`}>{name}</li>)}</ul> : <p className="mt-2 text-muted">Nenhum produto corresponde à regra no catálogo atual.</p>}</div>}
    {form && <Modal title={routines ? 'Configurar rotina' : 'Configurar campanha'} onClose={() => setForm(undefined)}><form className="grid gap-4" onSubmit={submit}><Field label="Nome"><input className={input} required maxLength={120} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}/></Field><Field label={routines ? 'Regra de verificação' : 'Situação do planejamento'}><select className={input} value={form.kind} onChange={(e) => setForm({ ...form, kind: e.target.value })}>{(routines ? checks : ['Rascunho', 'Planejada', 'Concluída', 'Arquivada']).map((k) => <option key={k}>{k}</option>)}</select></Field><Field label="Notas"><textarea rows={4} className={input} maxLength={1800} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })}/></Field>{error && <p className="text-sm text-[#ffadad]" role="alert">{error}</p>}<Button type="submit">Salvar</Button></form></Modal>}
  </section>
}

export function Reports({ exportReport, exportBackup, data }: { exportReport: () => void; exportBackup: () => void; data: Workspace }) {
  return <div className="grid gap-4 md:grid-cols-2">{[
    ['Resumo comercial', 'CSV com métricas comerciais zeradas e totais dos registros locais, sem estimativas de vendas.', 'Exportar CSV', exportReport],
    ['Cópia dos registros locais', `JSON com o catálogo (${data.products.length}), ofertas, conteúdos, campanhas, rotinas e histórico deste navegador.`, 'Exportar JSON', exportBackup],
  ].map(([title, description, button, action]) => <section key={String(title)} className={`${panel} grid justify-items-start gap-3 p-5`}><FileText className="text-accent" size={22}/><h2 className="font-display text-lg font-bold">{String(title)}</h2><p className="text-sm leading-6 text-muted">{String(description)}</p><Button onClick={action as () => void}><ArrowDownToLine size={16}/>{String(button)}</Button></section>)}</div>
}
