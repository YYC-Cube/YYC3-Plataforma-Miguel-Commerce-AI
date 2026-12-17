import { Activity, ArrowDownToLine, ArrowRight, CalendarDays, ChartNoAxesCombined, ChevronDown, CircleDollarSign, MousePointer2, Package, Plus, ShoppingBag, ShoppingCart, Sparkles, Wallet } from 'lucide-react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useMemo, useState } from 'react'
import type { Product, Workspace } from '../lib/commerce'
import { dateLabel, money } from '../lib/commerce'
import Artwork from './Artwork'
import { Button, Empty, input, outline, panel, ProductImage } from './UI'

export const metrics = [
  { label: 'Faturamento', value: money(0), note: 'Receita total no período', icon: Wallet, color: 'bg-[#152a54] text-[#83b2ff]' },
  { label: 'Vendas confirmadas', value: '0', note: 'Nenhuma venda concluída', icon: ShoppingBag, color: 'bg-[#123b3c] text-[#74e6c6]' },
  { label: 'Cliques', value: '0', note: 'Nenhum clique registrado', icon: MousePointer2, color: 'bg-[#2a204a] text-[#c7a8ff]' },
  { label: 'Comissões', value: money(0), note: 'Comissões recebidas', icon: CircleDollarSign, color: 'bg-[#3b2c1c] text-[#ffd28a]' },
  { label: 'Pedidos', value: '0', note: 'Pedidos no período', icon: ShoppingCart, color: 'bg-[#142f49] text-[#83d7ff]' },
]

export default function Dashboard({ data, addProduct, openProduct, explore, exportReport, analytics = false }: { data: Workspace; addProduct: () => void; openProduct: (product: Product) => void; explore: () => void; exportReport: (period: number) => void; analytics?: boolean }) {
  const [period, setPeriod] = useState(30)
  const [metric, setMetric] = useState(0)
  const featured = data.products.filter((product) => product.featured)
  const dates = useMemo(() => Array.from({ length: period }, (_, index) => {
    const day = new Date()
    day.setDate(day.getDate() - period + index + 1)
    return { day: dateLabel(day), value: 0 }
  }), [period])
  const start = new Date()
  start.setHours(0, 0, 0, 0)
  start.setDate(start.getDate() - period + 1)
  const activities = data.activity.filter((item) => new Date(item.date) >= start)
  const currency = metric === 0 || metric === 3
  return <>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><div className="mb-1 flex items-center gap-2 text-xs font-bold tracking-[.17em] text-accent uppercase"><span className="size-1.5 rounded-full bg-[#5a98ff]"/>{analytics ? 'Desempenho' : 'Workspace comercial'}</div><h1 className="font-display text-[30px] leading-tight font-extrabold tracking-[-.045em] sm:text-[34px]">{analytics ? 'Analytics' : 'Visão geral'}</h1><p className="mt-1.5 text-sm text-muted">{analytics ? 'Consulte as métricas do seu workspace por período.' : 'Acompanhe o desempenho e gerencie sua operação comercial.'}</p></div>
      <div className="flex flex-wrap items-center gap-2">
        <label className={`${outline} relative px-3`}><CalendarDays size={16} className="text-muted"/><span className="sr-only">Período</span><select value={period} onChange={(e) => setPeriod(Number(e.target.value))} className="appearance-none bg-transparent pr-5 text-sm"><option value={7}>Últimos 7 dias</option><option value={30}>Últimos 30 dias</option><option value={90}>Últimos 90 dias</option></select><ChevronDown size={14} className="pointer-events-none absolute right-2.5 text-muted"/></label>
        <Button variant="outline" onClick={() => exportReport(period)}><ArrowDownToLine size={16}/> Exportar</Button>
      </div>
    </div>
    {!analytics && <section className="relative mt-6 min-h-[222px] overflow-hidden rounded-2xl border border-[#29467c] bg-[linear-gradient(105deg,#101d3c_2%,#11275b_60%,#101d3f)] px-5 py-5 sm:px-7 sm:py-6">
      <Artwork/>
      <div className="relative max-w-[540px] sm:w-[56%]">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#345894] bg-[#1a315f] px-2.5 py-1 text-xs font-bold tracking-[.12em] text-[#a5c6ff] uppercase"><Sparkles size={13}/> Sua central de comércio</div>
        <h2 className="font-display text-[26px] leading-[1.12] font-extrabold tracking-[-.035em] sm:text-[34px]">Bem-vindo, {data.name}!</h2>
        <p className="mt-2 max-w-[410px] text-sm leading-6 text-[#c1d1ef]">Cadastre seu primeiro produto, descubra oportunidades e organize sua operação em um só lugar.</p>
        <div className="mt-4 flex flex-wrap gap-2"><Button onClick={addProduct}><Plus size={17}/> Novo produto</Button><Button variant="link" onClick={explore}>Explorar radar <ArrowRight size={16}/></Button></div>
      </div>
    </section>}
    <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
      {metrics.map(({ label, value, note, icon: Icon, color }) => <section key={label} className={`${panel} min-w-0 p-3.5 sm:p-4`}><div className="flex min-h-10 flex-wrap items-center gap-2"><span className={`grid size-9 shrink-0 place-items-center rounded-lg ${color}`}><Icon size={18} strokeWidth={1.8}/></span><h2 className="text-sm leading-tight font-semibold text-muted">{label}</h2></div><p className="mt-2.5 font-display text-[25px] leading-tight font-extrabold tracking-[-.035em]">{value}</p><p className="mt-1 text-sm leading-tight text-muted">{note}</p></section>)}
    </div>
    <div className={`mt-5 grid gap-4 ${analytics ? '' : 'lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]'}`}>
      <section className={`${panel} min-w-0 p-4 sm:p-5`} aria-label="Desempenho comercial">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div><h2 className="flex items-center gap-2 font-display text-[17px] font-extrabold"><ChartNoAxesCombined size={19} className="text-accent"/> Desempenho comercial</h2><p className="mt-1 text-sm text-muted">Evolução das métricas no período</p></div>
          <select className={`${input} w-auto max-w-full`} aria-label="Métrica do gráfico" value={metric} onChange={(e) => setMetric(Number(e.target.value))}>{metrics.map((m, i) => <option key={m.label} value={i}>{m.label}</option>)}</select>
        </div>
        <div className="mt-4 h-[174px] min-w-0" aria-label={`${metrics[metric].label}: zero em todos os dias do período`}>
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <LineChart data={dates} margin={{ top: 9, right: 12, bottom: 0, left: 0 }}>
              <CartesianGrid stroke="#25324a" strokeDasharray="4 5" vertical={false}/>
              <YAxis width={currency ? 47 : 22} domain={[0, 4]} ticks={[0, 1, 2, 3, 4]} tickLine={false} axisLine={false} tick={{ fill: '#a0aec8', fontSize: 12 }} tickFormatter={(value) => currency ? `R$ ${value}` : String(value)}/>
              <XAxis dataKey="day" minTickGap={22} tickMargin={8} axisLine={false} tickLine={false} tick={{ fill: '#a0aec8', fontSize: 12 }} padding={{ left: 8, right: 12 }}/>
              <Tooltip contentStyle={{ background: '#10182c', border: '1px solid #284372', borderRadius: 8 }} itemStyle={{ color: '#a1c7ff' }} formatter={() => [currency ? money(0) : '0', metrics[metric].label]}/>
              <Line type="linear" dataKey="value" stroke="#619cff" strokeWidth={2.5} dot={false} activeDot={{ r: 4 }} isAnimationActive={false}/>
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 flex items-center gap-2 pl-1 text-sm text-muted"><span className="size-2 rounded-full bg-[#619cff]"/> {metrics[metric].label} <span aria-hidden="true">·</span> Sem movimentação registrada</p>
      </section>
      {!analytics && <section className={`${panel} flex min-w-0 flex-col p-4 sm:p-5`}>
        <h2 className="flex items-center gap-2 font-display text-[17px] font-extrabold"><Package size={19} className="text-accent"/> Produtos em destaque</h2>
        <p className="mt-1 text-sm text-muted">Itens selecionados do seu catálogo</p>
        {!featured.length ? <Empty icon={Package} title="Nenhum produto em destaque" description="Marque um item do catálogo como destaque para exibi-lo aqui."><Button variant="link" onClick={addProduct}><Plus size={16}/> Cadastrar produto</Button></Empty> : <ul className="mt-3 divide-y divide-frame">{featured.slice(0, 4).map((p) => <li key={p.id}><button onClick={() => openProduct(p)} className="flex w-full items-center gap-3 rounded-lg px-1 py-2 text-left hover:bg-shell"><ProductImage product={p}/><span className="min-w-0 flex-1 break-words text-sm font-bold">{p.name}<span className="block font-normal text-muted">{money(p.price)}</span></span><ArrowRight size={16} className="shrink-0 text-accent"/></button></li>)}</ul>}
      </section>}
    </div>
    <section className={`${panel} mt-5 p-4 sm:p-5`}>
      <h2 className="flex items-center gap-2 font-display text-[17px] font-extrabold"><Activity size={19} className="text-accent"/> Atividades recentes</h2>
      <p className="mt-1 text-sm text-muted">Ações registradas neste workspace no período</p>
      {!activities.length ? <Empty icon={Activity} title="Nenhuma atividade registrada" description="Alterações no catálogo e em outros módulos aparecerão aqui."/> : <ul className="mt-3 divide-y divide-frame">{activities.slice(0, 8).map((item) => <li key={item.id} className="flex flex-wrap justify-between gap-2 py-3 text-sm"><span className="break-all">{item.text}</span><time dateTime={item.date} className="text-muted">{dateLabel(item.date, true)}</time></li>)}</ul>}
    </section>
  </>
}
