import { useRef, useState } from 'react'
export default function Checkout({ desabilitado, onFinalizar }) {
  const [nome, setNome] = useState('')
  const [erro, setErro] = useState(false)
  const campo = useRef(null)
  function enviar(evento) {
    evento.preventDefault()
    if (desabilitado) return
    if (!nome.trim()) { setErro(true); campo.current.focus(); return }
    onFinalizar(nome.trim())
    setNome('')
    setErro(false)
  }
  return (
    <form
      onSubmit={enviar}
      noValidate
      className="mt-5 border-t border-rule pt-4"
    >
      <label htmlFor="nome" className="text-sm font-semibold">Nome para retirada</label>
      <input
        id="nome"
        ref={campo}
        value={nome}
        autoComplete="given-name"
        aria-invalid={erro}
        aria-describedby={erro ? 'erro-nome' : undefined}
        onChange={(e) => { setNome(e.target.value); setErro(false) }}
        className={`mt-1 block w-full rounded border bg-surface px-3 py-2 ${erro ? 'border-red-700' : 'border-rule'}`}
      />
      {erro && <p
        id="erro-nome"
        role="alert"
        className="mt-1 text-sm text-red-800"
      >Informe seu nome para finalizar.</p>}
      <button disabled={desabilitado} className="mt-4 w-full rounded bg-accent px-4 py-2.5 font-semibold text-white">Finalizar pedido</button>
    </form>
  )
}
