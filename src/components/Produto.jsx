import { useEffect, useState } from 'react'
import { preco } from '../dados'

export default function Produto({ produto, onAdicionar }) {
  const [quantidade, setQuantidade] = useState(1)
  const [adicoes, setAdicoes] = useState(0)
  useEffect(() => {
    if (adicoes === 0) return
    const timer = window.setTimeout(() => setAdicoes(0), 1100)
    return () => window.clearTimeout(timer)
  }, [adicoes])
  function adicionar() {
    onAdicionar(produto, quantidade)
    setAdicoes((total) => total + 1)
  }
  return (
    <article className="rounded-lg border border-rule bg-surface p-5">
      <h3 className="font-serif text-2xl">{produto.nome}</h3>
      <p className="mt-1 text-sm text-muted">{produto.detalhe}</p>
      <p className="my-3 text-lg font-semibold">{preco(produto.centavos)}</p>
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label={`Quantidade de ${produto.nome}`}
          className="flex items-center rounded border border-rule"
        >
          <button
            type="button"
            className="px-3 py-2"
            aria-label={`Diminuir quantidade de ${produto.nome}`}
            disabled={quantidade <= 1}
            onClick={() => setQuantidade((n) => n - 1)}
          >−</button>
          <span className="min-w-6 text-center tabular-nums">{quantidade}</span>
          <button
            type="button"
            className="px-3 py-2"
            aria-label={`Aumentar quantidade de ${produto.nome}`}
            onClick={() => setQuantidade((n) => n + 1)}
          >+</button>
        </div>
        <button
          type="button"
          className="rounded bg-accent px-3 py-2 text-sm font-semibold text-white"
          onClick={adicionar}
        >{adicoes ? 'Adicionado ✓' : 'Adicionar'}</button>
      </div>
    </article>
  )
}
