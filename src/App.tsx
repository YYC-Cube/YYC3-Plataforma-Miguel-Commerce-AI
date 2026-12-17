'use client'

import { useEffect, useState } from 'react'
import { Activity, ArrowDownToLine, ArrowRight, Bell, ChartNoAxesCombined, ChevronDown, CircleHelp, FileChartColumn, GitCompareArrows, LayoutDashboard, Link2, Menu, Megaphone, Package, Plus, Radar, Search, Settings, ShoppingBag, Sparkles, SquarePen, Zap } from 'lucide-react'
import Dashboard, { metrics } from './components/Dashboard'
import Catalog, { ProductDetails, ProductForm } from './components/Catalog'
import { Affiliates, Compare, Content, Planner, Reports } from './components/Tools'
import { Button, Empty, Field, iconButton, input, Modal, outline, panel } from './components/UI'
import { dateLabel, downloadFile, id, initial, normalize, storageKey } from './lib/commerce'
import type { Entry, Product, Workspace } from './lib/commerce'

const groups = [
  { label: 'Workspace', items: [
    { key: 'dashboard', title: 'Dashboard', icon: LayoutDashboard, description: 'Visão geral da operação comercial.' },
    { key: 'produtos', title: 'Produtos', icon: Package, description: 'Cadastre, organize e pesquise os produtos do seu catálogo local.' },
    { key: 'radar', title: 'Radar de Oportunidades', icon: Radar, description: 'Filtre oportunidades a partir das informações do seu catálogo.' },
    { key: 'comparador', title: 'Comparador de Preços', icon: GitCompareArrows, description: 'Compare preços informados por você em diferentes plataformas.' },
  ] },
  { label: 'Crescimento', items: [
    { key: 'ia', title: 'Inteligência Artificial', icon: Sparkles, description: 'Transforme suas informações em análises e sugestões com modelos locais.' },
    { key: 'afiliados', title: 'Afiliados', icon: Link2, description: 'Acesse em um só lugar os links de afiliado dos seus produtos.' },
    { key: 'estudio', title: 'Estúdio de Conteúdo', icon: SquarePen, description: 'Crie, revise e organize rascunhos para seus canais.' },
    { key: 'campanhas', title: 'Campanhas', icon: Megaphone, description: 'Planeje suas iniciativas de divulgação sem publicar anúncios.' },
    { key: 'automacao', title: 'Automação', icon: Zap, description: 'Configure regras e verifique seu catálogo sob demanda.' },
  ] },
  { label: 'Gestão', items: [
    { key: 'analytics', title: 'Analytics', icon: ChartNoAxesCombined, description: 'Acompanhe os indicadores comerciais.' },
    { key: 'relatorios', title: 'Relatórios', icon: FileChartColumn, description: 'Exporte seus indicadores e registros do workspace.' },
    { key: 'configuracoes', title: 'Configurações', icon: Settings, description: 'Personalize seu workspace e consulte o status das integrações.' },
  ] },
]
const pages = groups.flatMap((g) => g.items)
type ProductDialog = { mode: 'form' | 'details' | 'remove'; product?: Product }
type Notice = { text: string; error: boolean }

function Navigation({ page, navigate }: { page: string; navigate: (key: string) => void }) {
  return <nav aria-label="Navegação principal" className="grid gap-4 px-3 py-3">{groups.map((group) => <div key={group.label}>
    <p className="mb-1 px-3 text-xs font-bold tracking-[.15em] text-muted uppercase">{group.label}</p>
    <ul className="grid gap-0.5">{group.items.map(({ key, title, icon: Icon }) => <li key={key}><a href={`#${key}`} onClick={(event) => { if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); navigate(key) } }} aria-current={page === key ? 'page' : undefined} className={`flex min-h-11 items-center gap-2.5 rounded-lg border px-2.5 text-sm font-semibold transition ${page === key ? 'border-[#2b4b83] bg-[#182b52] text-[#a9c9ff]' : 'border-transparent text-muted hover:bg-[#172138] hover:text-ink'}`}><Icon size={17} strokeWidth={1.8} className="shrink-0"/><span>{title}</span>{page === key && <span className="ml-auto size-1.5 shrink-0 rounded-full bg-[#71aaff]"/>}</a></li>)}</ul>
  </div>)}</nav>
}

export default function App({ downloadable = true }: { downloadable?: boolean }) {
  const [data, setData] = useState<Workspace>(initial)
  const [page, setPage] = useState('dashboard')
  const [notice, setNotice] = useState<Notice>()
  const [storageError, setStorageError] = useState('')
  const [dialog, setDialog] = useState<ProductDialog>()
  const [popup, setPopup] = useState<'search' | 'notifications' | 'menu' | 'help'>()
  const [search, setSearch] = useState('')
  const [confirm, setConfirm] = useState<{ title: string; description: string; action: () => boolean }>()
  const current = pages.find((p) => p.key === page) || pages[0]

  useEffect(() => {
    try {
      const raw = localStorage.getItem(storageKey)
      if (raw) {
        const saved = JSON.parse(raw) as Workspace
        if (!saved || typeof saved.name !== 'string' || !['products', 'offers', 'drafts', 'campaigns', 'routines', 'activity'].every((key) => Array.isArray(saved[key as keyof Workspace]))) throw new Error('Invalid workspace')
        setData(saved)
      }
    } catch { setStorageError('Não foi possível ler os dados locais. Para evitar sobrescrever os registros, as alterações estão bloqueadas neste navegador.') }
    const sync = () => {
      const hash = window.location.hash.slice(1)
      setPage(pages.some((p) => p.key === hash) ? hash : 'dashboard')
    }
    const shortcuts = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && !document.querySelector('dialog[open]')) { e.preventDefault(); setSearch(''); setPopup('search') } }
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('keydown', shortcuts)
    return () => { window.removeEventListener('hashchange', sync); window.removeEventListener('keydown', shortcuts) }
  }, [])

  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(undefined), 5500)
    return () => clearTimeout(timer)
  }, [notice])

  function navigate(key: string) {
    setPage(key)
    setPopup(undefined)
    if (window.location.hash !== `#${key}`) window.location.hash = key
    window.scrollTo(0, 0)
    requestAnimationFrame(() => document.getElementById('workspace-main')?.focus({ preventScroll: true }))
  }
  const notify = (text: string, error = false) => setNotice({ text, error })
  function update(next: Workspace, text: string) {
    if (storageError) { notify('Os registros locais não estão acessíveis.', true); return false }
    const modified = { ...next, activity: [{ id: id(), text, date: new Date().toISOString() }, ...next.activity].slice(0, 150) }
    try { localStorage.setItem(storageKey, JSON.stringify(modified)) } catch { notify('Não foi possível salvar. Verifique o espaço disponível no navegador ou use uma imagem menor.', true); return false }
    setData(modified)
    notify(text)
    return true
  }
  const addProduct = () => setDialog({ mode: 'form' })
  const openProduct = (product: Product) => setDialog({ mode: 'details', product })
  const exportReport = (period?: number) => {
    const rows = ['Indicador;Valor', `Período;${period ? `Últimos ${period} dias` : 'Sem filtro'}`, ...metrics.map((m) => `${m.label};${m.value}`), 'Fonte comercial;Sem integração', `Produtos cadastrados (total atual);${data.products.length}`, `Ofertas manuais (total atual);${data.offers.length}`, `Campanhas planejadas (registros locais);${data.campaigns.length}`]
    downloadFile('miguel-resumo-comercial.csv', `\uFEFF${rows.join('\r\n')}`, 'text/csv;charset=utf-8')
    notify('Relatório CSV exportado.')
  }
  const exportBackup = () => { downloadFile('miguel-workspace.json', JSON.stringify(data, null, 2), 'application/json'); notify('Registros locais exportados.') }
  const copy = async (text: string) => { try { await navigator.clipboard.writeText(text); notify('Copiado para a área de transferência.') } catch { notify('Não foi possível copiar. Selecione e copie o texto manualmente.', true) } }
  const saveEntry = (key: 'drafts' | 'campaigns' | 'routines', entry: Entry) => {
    const list = data[key]
    return update({ ...data, [key]: list.some((item) => item.id === entry.id) ? list.map((item) => item.id === entry.id ? entry : item) : [entry, ...list] }, `Salvo: ${entry.title}`)
  }
  const removeEntry = (key: 'drafts' | 'campaigns' | 'routines', entry: Entry) => setConfirm({ title: 'Excluir registro?', description: `“${entry.title}” será removido deste navegador.`, action: () => update({ ...data, [key]: data[key].filter((item) => item.id !== entry.id) }, `Removido: ${entry.title}`) })
  const searchOptions = pages.filter((p) => normalize(p.title).includes(normalize(search)))
  const productMatches = search.trim() ? data.products.filter((p) => normalize(`${p.name} ${p.category}`).includes(normalize(search))).slice(0, 8) : []

  return <div className="min-h-dvh">
    <a href="#workspace-main" className="sr-only z-50 rounded-lg bg-electric p-3 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">Pular para o conteúdo</a>
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-[246px] flex-col border-r border-frame bg-shell lg:flex">
      <a href="#dashboard" onClick={(e) => { e.preventDefault(); navigate('dashboard') }} className="flex min-h-[68px] items-center gap-2.5 border-b border-frame px-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-[11px] bg-electric shadow-[0_0_22px_#2459e054]"><ShoppingBag size={22} strokeWidth={2}/></span>
        <span className="min-w-0 font-display text-[15px] leading-tight font-extrabold tracking-tight">Miguel Commerce <span className="text-accent">AI</span><span className="mt-1 block font-sans text-xs font-semibold tracking-wide text-muted">Inteligência comercial</span></span>
      </a>
      <div className="min-h-0 flex-1 overflow-y-auto"><Navigation page={page} navigate={navigate}/></div>
      <button onClick={() => setPopup('help')} className="mx-3 mb-3 flex min-h-11 shrink-0 items-center gap-2 rounded-lg border border-frame bg-panel px-3 text-left text-sm font-semibold text-muted hover:text-ink"><CircleHelp size={17}/> Sobre o workspace <ArrowRight size={14} className="ml-auto"/></button>
    </aside>
    <div className="lg:pl-[246px]">
      <header className="flex min-h-[68px] flex-wrap items-center justify-between gap-2 border-b border-frame bg-shell px-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-1.5 sm:gap-3"><button className={`${iconButton} lg:hidden`} aria-label="Abrir menu" onClick={() => setPopup('menu')}><Menu size={21}/></button><span className="hidden text-sm font-semibold text-muted sm:block">Workspace</span><span className="hidden text-sm text-muted sm:block">/</span><span className="min-w-0 text-sm font-bold">{current.title}</span></div>
        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <button onClick={() => { setSearch(''); setPopup('search') }} aria-label="Buscar no workspace" className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-sm text-muted hover:bg-panel sm:min-w-44 sm:justify-start sm:border sm:border-frame sm:bg-base sm:px-3"><Search size={17}/><span className="hidden sm:inline">Buscar...</span><kbd className="ml-auto hidden rounded border border-frame px-1.5 py-0.5 font-sans text-xs sm:inline">Ctrl K</kbd></button>
          <button onClick={() => setPopup('notifications')} className={iconButton} aria-label="Atividades e avisos"><Bell size={19}/></button>
          <div className="hidden h-7 w-px bg-frame sm:block"/>
          <button onClick={() => navigate('configuracoes')} aria-label="Configurações do perfil" className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg hover:bg-panel sm:px-1.5"><span className="grid size-8 place-items-center rounded-lg border border-[#315598] bg-[#17356d] text-sm font-bold text-[#c4daff]">{[...data.name][0]?.toLocaleUpperCase('pt-BR') || 'M'}</span><span className="hidden max-w-28 truncate text-sm font-bold sm:inline">{data.name}</span><ChevronDown size={15} className="hidden text-muted sm:block"/></button>
        </div>
      </header>
      <main id="workspace-main" tabIndex={-1} className="mx-auto min-w-0 max-w-[1700px] px-4 pt-6 pb-10 outline-none sm:px-6 xl:px-7">
        {storageError && <p className="mb-4 rounded-lg border border-[#83464d] bg-[#392027] p-3 text-sm text-[#ffbfc0]" role="alert">{storageError}</p>}
        {!['dashboard', 'analytics'].includes(page) && <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><div className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[.15em] text-accent uppercase"><current.icon size={15}/> Workspace comercial</div><h1 className="font-display text-[30px] leading-tight font-extrabold tracking-[-.04em] sm:text-[34px]">{current.title}</h1><p className="mt-2 text-sm text-muted">{current.description}</p></div>{page === 'produtos' && <Button onClick={addProduct}><Plus size={17}/> Novo produto</Button>}</div>}
        {['dashboard', 'analytics'].includes(page) && <Dashboard key={page} analytics={page === 'analytics'} data={data} addProduct={addProduct} openProduct={openProduct} explore={() => navigate('radar')} exportReport={exportReport}/>}
        {['produtos', 'radar'].includes(page) && <Catalog key={page} products={data.products} radar={page === 'radar'} add={addProduct} open={openProduct} edit={(product) => setDialog({ mode: 'form', product })} remove={(product) => setDialog({ mode: 'remove', product })}/>}
        {page === 'comparador' && <Compare data={data} addProduct={addProduct} add={(offer) => update({ ...data, offers: [offer, ...data.offers] }, `Preço cadastrado: ${offer.platform}`)} remove={(offer) => setConfirm({ title: 'Remover oferta?', description: `O preço informado para ${offer.platform} será removido da comparação.`, action: () => update({ ...data, offers: data.offers.filter((o) => o.id !== offer.id) }, 'Oferta removida.') })}/>}
        {['ia', 'estudio'].includes(page) && <Content key={page} data={data} studio={page === 'estudio'} save={(entry) => saveEntry('drafts', entry)} remove={(entry) => removeEntry('drafts', entry)} copy={copy}/>}
        {page === 'afiliados' && <Affiliates data={data} copy={copy} go={() => navigate('produtos')}/>}
        {['campanhas', 'automacao'].includes(page) && <Planner key={page} data={data} routines={page === 'automacao'} save={(entry) => saveEntry(page === 'automacao' ? 'routines' : 'campaigns', entry)} remove={(entry) => removeEntry(page === 'automacao' ? 'routines' : 'campaigns', entry)} run={(entry, products) => { update(data, `Rotina executada: ${entry.title} (${products.length} ${products.length === 1 ? 'pendência' : 'pendências'})`) }}/>}
        {page === 'relatorios' && <Reports data={data} exportReport={exportReport} exportBackup={exportBackup}/>}
        {page === 'configuracoes' && <div className="grid gap-4 lg:grid-cols-2">
          <form className={`${panel} grid gap-4 p-5`} onSubmit={(e) => { e.preventDefault(); const name = String(new FormData(e.currentTarget).get('name') || '').trim(); if (!name) return notify('Informe um nome para exibição.', true); update({ ...data, name }, 'Preferências salvas.') }}>
            <h2 className="font-display text-lg font-bold">Preferências</h2><Field label="Nome de exibição"><input key={data.name} name="name" required maxLength={32} className={input} defaultValue={data.name}/></Field><div><Button type="submit">Salvar preferências</Button></div>
          </form>
          <section className={`${panel} grid content-start justify-items-start gap-3 p-5`}><h2 className="font-display text-lg font-bold">Dados e integrações</h2><p className="text-sm text-muted">Os dados ficam neste navegador. Nenhum marketplace ou provedor de IA está conectado.</p><Button variant="outline" onClick={exportBackup}><ArrowDownToLine size={16}/> Exportar registros locais</Button>{downloadable && <a className={outline} href="/miguel-commerce-ai.zip" download><ArrowDownToLine size={16}/> Baixar projeto Next.js (ZIP)</a>}</section>
        </div>}
      </main>
    </div>
    {popup && <Modal title={{ search: 'Buscar no workspace', notifications: 'Atividades e avisos', menu: 'Miguel Commerce AI', help: 'Sobre o workspace' }[popup]} onClose={() => setPopup(undefined)}>
      {popup === 'menu' && <Navigation page={page} navigate={navigate}/>}
      {popup === 'search' && <div className="grid gap-3"><Field label="Buscar módulo ou produto"><input autoFocus className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Ex.: Produtos, relatórios..."/></Field><ul className="divide-y divide-frame">{searchOptions.map((p) => <li key={p.key}><button onClick={() => navigate(p.key)} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-sm hover:bg-shell"><p.icon size={16} className="shrink-0 text-accent"/>{p.title}</button></li>)}{productMatches.map((p) => <li key={p.id}><button onClick={() => { setPopup(undefined); openProduct(p) }} className="flex min-h-11 w-full items-center gap-2 rounded-lg px-2 text-left text-sm hover:bg-shell"><Package size={16} className="shrink-0 text-accent"/><span className="break-words">{p.name}</span></button></li>)}</ul>{!searchOptions.length && !productMatches.length && <p className="text-sm text-muted">Nenhum resultado encontrado.</p>}</div>}
      {popup === 'notifications' && (!data.activity.length ? <Empty icon={Bell} title="Nenhum aviso" description="As atividades do seu workspace aparecem aqui quando você realiza alterações."/> : <ul className="divide-y divide-frame">{data.activity.slice(0, 10).map((a) => <li key={a.id} className="flex gap-2 py-3 text-sm"><Activity size={16} className="shrink-0 text-accent"/><span className="min-w-0 break-words">{a.text}<time className="block text-muted" dateTime={a.date}>{dateLabel(a.date, true)}</time></span></li>)}</ul>)}
      {popup === 'help' && <div className="grid justify-items-start gap-3"><p className="text-sm leading-6 text-muted">Comece cadastrando um produto. O painel mostra apenas registros deste navegador. Vendas, pedidos, cliques e comissões não são importados nesta versão.</p><Button variant="outline" onClick={() => navigate('configuracoes')}>Abrir configurações <ArrowRight size={16}/></Button></div>}
    </Modal>}
    {dialog && <Modal title={dialog.mode === 'form' ? dialog.product ? 'Editar produto' : 'Novo produto' : dialog.mode === 'details' ? dialog.product!.name : 'Excluir produto?'} onClose={() => setDialog(undefined)}>
      {dialog.mode === 'form' && <ProductForm value={dialog.product} onClose={() => setDialog(undefined)} onSave={(product) => { if (update({ ...data, products: dialog.product ? data.products.map((p) => p.id === product.id ? product : p) : [product, ...data.products] }, dialog.product ? `Produto atualizado: ${product.name}` : `Produto cadastrado: ${product.name}`)) setDialog(undefined) }}/>}
      {dialog.mode === 'details' && <ProductDetails value={dialog.product!} edit={() => setDialog({ ...dialog, mode: 'form' })}/>}
      {dialog.mode === 'remove' && <div className="grid gap-4"><p className="break-words text-sm text-muted">“{dialog.product!.name}” e suas ofertas serão removidos deste navegador.</p><div className="flex flex-wrap justify-end gap-2"><Button variant="outline" onClick={() => setDialog(undefined)}>Cancelar</Button><Button onClick={() => { if (update({ ...data, products: data.products.filter((p) => p.id !== dialog.product!.id), offers: data.offers.filter((o) => o.productId !== dialog.product!.id) }, `Produto excluído: ${dialog.product!.name}`)) setDialog(undefined) }}>Excluir produto</Button></div></div>}
    </Modal>}
    {confirm && <Modal title={confirm.title} onClose={() => setConfirm(undefined)}><p className="break-words text-sm text-muted">{confirm.description}</p><div className="mt-4 flex flex-wrap justify-end gap-2"><Button variant="outline" onClick={() => setConfirm(undefined)}>Cancelar</Button><Button onClick={() => { if (confirm.action()) setConfirm(undefined) }}>Confirmar exclusão</Button></div></Modal>}
    {notice && <div role={notice.error ? 'alert' : 'status'} className={`fixed right-4 bottom-4 z-40 w-[calc(100%-2rem)] max-w-sm rounded-xl border px-4 py-3 text-sm font-semibold shadow-xl ${notice.error ? 'border-[#83464d] bg-[#392027] text-[#ffbfc0]' : 'border-[#2c6870] bg-[#153240] text-[#a3f2dd]'}`}>{notice.text}</div>}
  </div>
}
