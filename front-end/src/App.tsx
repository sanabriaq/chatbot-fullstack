import { useState } from 'react'
import './App.css'

interface Mensagem {
  role: 'user' | 'assistant'
  content: string
}

function App() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([])
  const [texto, setTexto] = useState<string>('')
  const [carregando, setCarregando] = useState<boolean>(false)

  async function enviar(): Promise<void> {
    if (!texto.trim() || carregando) return

    const novas: Mensagem[] = [...mensagens, { role: 'user', content: texto }]
    setMensagens(novas)
    setTexto('')
    setCarregando(true)

    try {
      const res = await fetch('http://127.0.0.1:8000/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagens: novas })
      })
      const dados: { resposta: string } = await res.json()
      setMensagens([...novas, { role: 'assistant', content: dados.resposta }])
    } catch {
      setMensagens([...novas, { role: 'assistant', content: 'Erro ao conectar com o servidor.' }])
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="chat">
      <h1>Chatbot IA</h1>
      <div className="mensagens">
        {mensagens.map((m, i) => (
          <div key={i} className={`mensagem ${m.role}`}>
            {m.content}
          </div>
        ))}
        {carregando && <div className="mensagem assistant">Digitando...</div>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); enviar() }}>
        <input
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Digite sua mensagem"
        />
        <button type="submit" disabled={carregando}>Enviar</button>
      </form>
    </div>
  )
}

export default App