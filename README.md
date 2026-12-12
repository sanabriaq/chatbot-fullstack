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