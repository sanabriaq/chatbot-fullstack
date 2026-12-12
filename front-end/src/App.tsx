import { useState } from 'react'
import './App.css'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

interface Mensagem {
  role: 'user' | 'assistant'
  content: string
}

const SUGESTOES: string[] = [
  'Explique o que é uma API',
  'Me ajude a estudar Python',
  'Como funciona o React?',
]

const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://127.0.0.1:8000'

function App() {
  const [mensagens, setMensagens] = useState<Mensagem[]>([])
  const [texto, setTexto] = useState<string>('')
  const [carregando, setCarregando] = useState<boolean>(false)

  async function enviar(conteudo: string): Promise<void> {
    if (!conteudo.trim() || carregando) return

    const novas: Mensagem[] = [...mensagens, { role: 'user', content: conteudo }]
    setMensagens(novas)
    setTexto('')
    setCarregando(true)

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mensagens: novas })
      })
      if (!res.ok) throw new Error('Erro na API')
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
      <h1>ChatBot IA</h1>
      <p className="subtitulo">Powered by Claude - FastAPI + React</p>
      <div className="mensagens">
        {mensagens.length === 0 && (
          <div className="boas-vindas">
            <h2>Olá! Como posso ajudar?</h2>
            <p>Escolha uma sugestão ou digite sua pergunta abaixo.</p>
            <div className="sugestoes">
              {SUGESTOES.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="sugestao"
                  onClick={() => enviar(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {mensagens.map((m, i) => (
          <div key={i} className={`mensagem ${m.role}`}>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>{m.content}</ReactMarkdown>
          </div>
        ))}
        {carregando && <div className="mensagem assistant">Digitando...</div>}
      </div>
      <form onSubmit={(e) => { e.preventDefault(); enviar(texto) }}>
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