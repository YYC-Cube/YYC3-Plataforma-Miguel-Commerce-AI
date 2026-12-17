export type Product = { id: string; name: string; price: number; category: string; platform: string; url: string; image: string; description: string; popularity: string; potential: string; featured: boolean }
export type Offer = { id: string; productId: string; platform: string; price: number; url: string; date: string }
export type Entry = { id: string; title: string; body: string; kind: string; active: boolean }
export type Activity = { id: string; text: string; date: string }
export type Workspace = { products: Product[]; offers: Offer[]; drafts: Entry[]; campaigns: Entry[]; routines: Entry[]; activity: Activity[]; name: string }
export const storageKey = 'miguel-commerce-ai:v1'
export const initial: Workspace = { products: [], offers: [], drafts: [], campaigns: [], routines: [], activity: [], name: 'Miguel' }
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
export const dateLabel = (date: string | Date, long = false) => new Intl.DateTimeFormat('pt-BR', long ? { dateStyle: 'short', timeStyle: 'short' } : { day: '2-digit', month: 'short' }).format(new Date(date))
export const id = () => crypto.randomUUID()
export const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
export const validUrl = (value: string) => {
  try { return ['https:', 'http:'].includes(new URL(value).protocol) } catch { return false }
}
export const levels = ['Não avaliado', 'Baixo', 'Médio', 'Alto']
export const contentTypes = ['Título comercial', 'Descrição', 'Texto de anúncio', 'Legenda para Instagram', 'Ideia para vídeo', 'Ideias de conteúdo', 'Estratégia de divulgação', 'Análise de produto']
export type Brief = { kind: string; subject: string; audience: string; notes: string; product?: Product }
export interface ContentProvider { generate(brief: Brief): string | Promise<string> }

// Future remote providers should be connected through a server-side adapter.
export const localProvider: ContentProvider = {
  generate({ kind, subject, audience, notes, product }) {
    const context = notes ? `\n\nContexto informado: ${notes}` : ''
    const copy: Record<string, string> = {
      'Título comercial': `${subject}: o que ${audience} precisa saber antes de comprar`,
      'Descrição': `Conheça ${subject}. ${product?.description || `Este guia ajuda ${audience} a conferir características e decidir se o produto atende às suas necessidades.`}${product ? `\nPreço cadastrado: ${money(product.price)}. Confirme o valor na página da oferta.` : ''}`,
      'Texto de anúncio': `Está considerando ${subject}? Confira as especificações, compare as condições e decida se faz sentido para você.\nCTA: Consulte os detalhes da oferta.`,
      'Legenda para Instagram': `Vale a pena considerar ${subject}? Salve este post para lembrar de conferir preço, prazo e política de devolução antes de decidir.\n\nQual detalhe mais pesa na sua escolha?`,
      'Ideia para vídeo': `Abertura: “O que verificar antes de comprar ${subject}?”\nCena 1: Mostre o produto e explique sua finalidade.\nCena 2: Compare duas características verificáveis.\nCena 3: Mostre onde consultar preço e garantia.`,
      'Ideias de conteúdo': `1. Checklist de compra de ${subject}.\n2. Perguntas frequentes de ${audience}.\n3. Comparação de características com uma alternativa, citando as fontes.`,
      'Estratégia de divulgação': `1. Valide as informações e defina um objetivo para ${subject}.\n2. Publique um guia para ${audience} e inclua uma chamada para ação.\n3. Identifique links de afiliado e acompanhe somente resultados confirmados.`,
      'Análise de produto': `Produto: ${subject}${product ? `\nCategoria: ${product.category}\nPreço informado: ${money(product.price)}\nPlataforma informada: ${product.platform || 'Não cadastrada'}` : ''}\n\nChecklist: confirme preço, frete, disponibilidade e garantia. Compare ofertas equivalentes e verifique se a proposta atende a ${audience}. Demanda e margem não foram verificadas.`,
    }
    return (copy[kind] || copy['Ideias de conteúdo']) + context
  },
}

export function downloadFile(name: string, text: string, mime: string) {
  const url = URL.createObjectURL(new Blob([text], { type: mime }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
