import { useState } from 'react'
import { preco, produtos } from './dados'
import Moldura from './components/Moldura'
import Produto from './components/Produto'
import Checkout from './components/Checkout'

export default function App() {
  const [carrinho, setCarrinho] = useState([])
  const [mensagem, setMensagem] = useState('')
  const total = carrinho.reduce((soma, item) => soma + item.centavos * item.quantidade, 0)
  function adicionar(produto, quantidade) {
    setCarrinho((anterior) => anterior.some((item) => item.id === produto.id)
      ? anterior.map((item) => item.id === produto.id ? { ...item, quantidade: item.quantidade + quantidade } : item)
      : [...anterior, { ...produto, quantidade }])
    setMensagem(`${produto.nome} adicionado ao carrinho.`)
  }
  function remover(id) {
    setCarrinho((anterior) => anterior.filter((item) => item.id !== id))
    setMensagem('Item removido do carrinho.')
  }
  function finalizar(nome) {
    setMensagem(`Pedido de ${nome} confirmado. Total de ${preco(total)}.`)
    setCarrinho([])
  }
  return (
    <Moldura titulo="Papelaria de bolso" descricao="Escolha os materiais e monte um pedido de retirada simulado.">
      <div className="grid items-start gap-6 md:grid-cols-[1.2fr_1fr]">
        <section aria-label="Produtos" className="space-y-3">
          {produtos.map((produto) => (
            <Produto
              key={produto.id}
              produto={produto}
              onAdicionar={adicionar}
            />
))}
        </section>
        <aside className="rounded-lg border border-rule bg-surface p-6">
          <h2 className="font-serif text-3xl">Seu carrinho</h2>
          {!carrinho.length && <p className="my-4 text-muted">O carrinho está vazio.</p>}
          <ul className="my-3 divide-y divide-rule">{carrinho.map((item) => (
            <li key={item.id} className="py-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong>{item.nome}</strong>
                <span>{preco(item.centavos * item.quantidade)}</span>
              </div>
              <div className="mt-1 flex justify-between text-sm text-muted">
                <span>{item.quantidade} × {preco(item.centavos)}</span>
                <button
                  aria-label={`Remover ${item.nome}`}
                  onClick={() => remover(item.id)}
                  className="text-accent underline"
                >Remover</button>
              </div>
            </li>
))}</ul>
          <p className="flex justify-between border-t border-rule pt-3 text-lg">
            <strong>Total</strong>
            <strong>{preco(total)}</strong>
          </p>
          <Checkout desabilitado={!carrinho.length} onFinalizar={finalizar} />
          <p role="status" className="mt-3 text-sm text-accent">{mensagem}</p>
        </aside>
      </div>
    </Moldura>
  )
}
