export const produtos = [
  { id: 'caderno', nome: 'Caderno pautado', detalhe: '80 folhas · formato A5', centavos: 1800 },
  { id: 'bloco', nome: 'Bloco de notas', detalhe: '50 folhas · papel liso', centavos: 850 },
  { id: 'caneta', nome: 'Caneta de gel', detalhe: 'Tinta preta · ponta fina', centavos: 450 },
]
const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export function preco(centavos) { return moeda.format(centavos / 100) }
