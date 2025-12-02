# 🚀 Guia Rápido - Como Rodar o VoltaCão HTMX

## Passo a Passo Simplificado

### 1️⃣ Verificar se tem Node.js
```bash
node --version
```
Se aparecer um número (ex: v18.17.0), pode continuar. Se não, instale: https://nodejs.org/

### 2️⃣ Entrar na pasta do projeto
```bash
cd voltacao-htmx
```

### 3️⃣ Instalar dependências
```bash
npm install
```
Aguarde terminar (1-3 minutos)

### 4️⃣ Rodar o servidor

**Opção A - Desenvolvimento (recomendado):**
```bash
npm run dev
```

**Opção B - Produção:**
```bash
npm start
```

### 5️⃣ Abrir no navegador
```
http://localhost:3000
```

### ✅ Pronto!
Se aparecer a página inicial, está funcionando!

---

## 🆘 Problemas Comuns

**Porta já está em uso?**
- Pare outros servidores ou mude a porta no `server.js`

**Erro ao instalar?**
- Verifique sua internet
- Tente: `npm cache clean --force` e depois `npm install`

**Não abre no navegador?**
- Verifique se o servidor está rodando (veja o terminal)
- Tente: `http://127.0.0.1:3000`

---

Para mais detalhes, veja o [README.md](README.md) completo!
