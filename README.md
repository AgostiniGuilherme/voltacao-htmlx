# VoltaCão - Versão HTMX

Versão do projeto VoltaCão convertida para usar **HTMX** com **Bootstrap** ao invés de React/Next.js.

## 🚀 Sobre o Projeto

Plataforma colaborativa para reunir pets perdidos com suas famílias. Esta versão utiliza:
- **HTMX** para interatividade sem JavaScript complexo
- **Bootstrap 5** para estilização
- **Express.js** como servidor backend
- **EJS** como engine de templates

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- **Node.js** (versão 14 ou superior) - [Download aqui](https://nodejs.org/)
- **npm** (vem junto com o Node.js) ou **yarn**

### Verificar Instalação

Abra o terminal (PowerShell no Windows, Terminal no Mac/Linux) e execute:

```bash
node --version
npm --version
```

Se ambos os comandos retornarem números de versão, você está pronto! Caso contrário, instale o Node.js primeiro.

## 🔧 Instalação

### Passo 1: Acessar o Diretório do Projeto

Abra o terminal e navegue até o diretório do projeto:

```bash
cd voltacao-htmx
```

**No Windows (PowerShell):**
```powershell
cd voltacao-htmx
```

**No Linux/Mac:**
```bash
cd voltacao-htmx
```

### Passo 2: Instalar as Dependências

Execute o comando para instalar todas as dependências necessárias:

```bash
npm install
```

Este comando irá:
- Ler o arquivo `package.json`
- Baixar e instalar todas as dependências listadas
- Criar a pasta `node_modules/` com os pacotes

**Tempo estimado:** 1-3 minutos dependendo da sua conexão de internet.

### Possíveis Erros e Soluções

**Erro: "npm não é reconhecido"**
- Instale o Node.js novamente e reinicie o terminal

**Erro: "permission denied"**
- No Linux/Mac, use `sudo npm install`
- No Windows, execute o terminal como administrador

**Erro de conexão/timeout**
- Verifique sua conexão com a internet
- Tente novamente: `npm install`

## 🏃 Como Executar o Projeto

### Opção 1: Modo Desenvolvimento (Recomendado)

O modo desenvolvimento reinicia automaticamente o servidor quando você faz alterações no código:

```bash
npm run dev
```

**Vantagens:**
- Reinicia automaticamente ao salvar alterações
- Melhor para desenvolvimento e testes
- Mostra erros detalhados no console

### Opção 2: Modo Produção

Para executar sem reinicialização automática:

```bash
npm start
```

**Quando usar:**
- Em ambiente de produção
- Quando não precisa de reinicialização automática

### Acessar a Aplicação

Após executar um dos comandos acima, você verá uma mensagem no terminal:

```
🚀 Servidor rodando em http://localhost:3000
```

Agora você pode:

1. **Abrir o navegador** (Chrome, Firefox, Edge, etc.)
2. **Acessar:** `http://localhost:3000`
3. **Explorar as páginas:**
   - Página inicial: `http://localhost:3000/`
   - Mapa: `http://localhost:3000/mapa`
   - Cadastrar pet: `http://localhost:3000/cadastrar`
   - Login: `http://localhost:3000/login`
   - Sobre: `http://localhost:3000/sobre`

### Parar o Servidor

Para parar o servidor, pressione no terminal:

```
Ctrl + C
```

## 📁 Estrutura do Projeto

```
voltacao-htmx/
├── server.js              # Servidor Express (arquivo principal)
├── package.json           # Dependências e scripts do projeto
├── package-lock.json      # Lock file das dependências
├── .gitignore            # Arquivos ignorados pelo Git
├── README.md             # Este arquivo
├── views/                # Templates EJS (páginas HTML)
│   ├── partials/         # Componentes reutilizáveis
│   │   ├── header.ejs    # Cabeçalho da página
│   │   ├── footer.ejs    # Rodapé da página
│   │   ├── pet-card.ejs  # Card de exibição de pet
│   │   └── pet-list.ejs  # Lista de pets
│   ├── layout-start.ejs  # Início do layout HTML
│   ├── layout-end.ejs    # Fim do layout HTML
│   ├── index.ejs         # Página inicial
│   ├── mapa.ejs          # Página do mapa
│   ├── cadastrar.ejs     # Formulário de cadastro
│   ├── login.ejs         # Página de login
│   ├── pet-detail.ejs    # Detalhes de um pet específico
│   └── sobre.ejs         # Sobre o projeto
└── public/               # Arquivos estáticos (CSS, JS, imagens)
    ├── pet-luna.jpg
    ├── pet-max.jpg
    └── ... (outras imagens)
```

## 🔍 Entendendo o Código

### Arquivo Principal: `server.js`

Este arquivo contém:
- Configuração do servidor Express
- Rotas da aplicação (URLs)
- Dados mockados (simulados) dos pets
- Lógica de filtros e busca

### Templates: Pasta `views/`

Os arquivos `.ejs` são templates que geram HTML dinâmico:
- **Layout:** Define a estrutura comum (header, footer)
- **Páginas:** Conteúdo específico de cada rota
- **Partials:** Componentes reutilizáveis

## 🎨 Tecnologias Utilizadas

### Backend:
- **Express.js** - Framework web para Node.js
- **EJS** - Engine de templates (Embedded JavaScript)
- **Body Parser** - Processa dados de formulários
- **CORS** - Permite requisições de diferentes origens

### Frontend:
- **HTMX** - Biblioteca para interatividade sem JavaScript complexo
- **Bootstrap 5** - Framework CSS para design responsivo
- **Bootstrap Icons** - Ícones do Bootstrap
- **Leaflet** - Biblioteca JavaScript para mapas interativos

## 🌟 Funcionalidades Implementadas

- ✅ **Página inicial** com estatísticas e casos recentes
- ✅ **Mapa interativo** com Leaflet mostrando pets perdidos/encontrados
- ✅ **Marcadores personalizados** no mapa com popups informativos
- ✅ **Cadastro de pets** (perdidos e encontrados)
- ✅ **Detalhes do pet** com informações completas
- ✅ **Sistema de login** (estrutura básica)
- ✅ **Página sobre** o projeto
- ✅ **Filtros dinâmicos** usando HTMX que atualizam o mapa em tempo real
- ✅ **Toggle entre mapa e lista** de visualização
- ✅ **Design responsivo** que funciona em mobile e desktop

## 🔄 Diferenças da Versão Original (Next.js)

Esta versão mantém o mesmo design e funcionalidades, mas com tecnologias diferentes:

| Aspecto | Versão Original | Versão HTMX |
|---------|----------------|-------------|
| Framework | Next.js (React) | Express.js |
| Templates | JSX/TSX | EJS |
| Estilização | Tailwind CSS | Bootstrap 5 |
| Interatividade | React Hooks | HTMX |
| Build | Necessário | Não necessário |
| Complexidade | Alta | Baixa |

## 🐛 Resolução de Problemas

### Porta 3000 já está em uso

**Erro:** `Error: listen EADDRINUSE: address already in use :::3000`

**Solução 1:** Pare o processo que está usando a porta
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID [número_do_PID] /F

# Linux/Mac
lsof -ti:3000 | xargs kill
```

**Solução 2:** Use outra porta
Edite `server.js` e altere:
```javascript
const PORT = process.env.PORT || 3001; // Mude para 3001 ou outra porta
```

### Erro ao acessar páginas

**Verifique:**
1. O servidor está rodando? (veja o terminal)
2. Você acessou `http://localhost:3000`?
3. A porta está correta?

### Página em branco

**Possíveis causas:**
- Erro no template EJS - veja o console do terminal
- Erro de sintaxe - verifique os arquivos `.ejs`
- Cache do navegador - pressione `Ctrl + F5` para forçar atualização

### Dependências não instaladas

**Solução:**
```bash
# Remova node_modules e reinstale
rm -rf node_modules package-lock.json  # Linux/Mac
rmdir /s node_modules                  # Windows
npm install
```

## 📝 Notas Importantes

- **Dados Mockados:** Os pets estão hardcoded no `server.js`. Em produção, você precisaria de um banco de dados (PostgreSQL, MongoDB, etc.)

- **Upload de Imagens:** O formulário está preparado, mas o upload real não está implementado. Você precisaria de uma biblioteca como `multer` para isso.

- **Autenticação:** O sistema de login está apenas como estrutura. Para produção, seria necessário implementar:
  - Hash de senhas (bcrypt)
  - Sessões (express-session)
  - JWT tokens
  - Validação de usuários

- **Segurança:** Este é um projeto educacional. Para produção, considere:
  - Validação de inputs
  - Sanitização de dados
  - Rate limiting
  - HTTPS
  - Proteção CSRF

## 🚀 Próximos Passos

Para desenvolver ainda mais o projeto:

1. **Banco de Dados:** Conectar a PostgreSQL ou MongoDB
2. **Upload de Imagens:** Implementar upload de fotos dos pets
3. **Autenticação Completa:** Sistema de login/registro funcional
4. **Mapa Real:** Integrar Google Maps ou Leaflet
5. **Notificações:** Sistema de alertas por email/SMS
6. **Busca Avançada:** Filtros mais robustos
7. **API REST:** Endpoints para integração

## 📚 Recursos Úteis

- [Documentação HTMX](https://htmx.org/)
- [Documentação Bootstrap 5](https://getbootstrap.com/docs/5.3/)
- [Documentação Express.js](https://expressjs.com/)
- [Documentação EJS](https://ejs.co/)

## 👨‍💻 Desenvolvedor

**Guilherme Agostini**  
Projeto de Extensão UFLA

## 📄 Licença

MIT License - Sinta-se livre para usar e modificar este projeto.

## 🔗 Links

- [Repositório Original no GitHub](https://github.com/agostiniGuilherme/voltacao)
- [Instagram @voltacao_](https://www.instagram.com/voltacao_)
- [Facebook VoltaCão](https://www.facebook.com/people/VoltaC%C3%A3o/61577147786368/)

## 💡 Dicas

- Use um editor de código como **VS Code** para melhor experiência
- Instale extensões: EJS Language Support, Prettier
- Use `console.log()` para debugar no terminal
- Verifique sempre o console do navegador (F12) para erros JavaScript

---

**Boa sorte com o desenvolvimento! 🐾**