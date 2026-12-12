## Início rápido (uso diário)

**Demo online:** https://front-end-rho-six-78.vercel.app

> A primeira mensagem pode demorar cerca de um minuto, porque a API gratuita dorme após 15 minutos sem uso.

Terminal 1, back-end:

```
cd back-end
.venv\Scripts\activate
uvicorn main:app --reload
```

Terminal 2, front-end:

```
cd front-end
npm run dev
```

Depois abra http://localhost:5173

## Deploy

- **Front-end:** Vercel (build automático a cada push no GitHub)
- **Back-end:** Render, plano gratuito
- **Configuração:** a chave da API e os endereços permitidos (CORS) ficam em variáveis de ambiente, fora do código

O front-end lê o endereço da API pela variável `VITE_API_URL`, e o back-end lê as origens permitidas pela variável `ORIGENS_PERMITIDAS`.