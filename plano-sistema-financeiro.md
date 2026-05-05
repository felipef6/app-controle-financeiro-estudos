# 💰 Plano Completo: Sistema de Controle Financeiro

### Node.js + Express.js — Do Zero ao Avançado

---

## 📁 Fase 1 — Fundação e Estrutura do Projeto

> **Objetivo:** Criar a base profissional do projeto antes de escrever qualquer lógica de negócio.

---

### 1.1 Inicialização do Projeto

- Criar a pasta do projeto e inicializar com `npm init -y`
- Instalar o Express: `npm install express`
- Instalar dependências de desenvolvimento: `nodemon`, `eslint`, `prettier`
- Criar o arquivo de entrada `src/server.js` (ou `src/app.js`)
- Configurar o script `"dev": "nodemon src/server.js"` no `package.json`
- Definir a versão do Node no `package.json` com o campo `"engines"`

---

### 1.2 Estrutura de Pastas

Criar a seguinte estrutura desde o início:

```
src/
├── config/         → configurações globais (banco, env, etc.)
├── controllers/    → recebe req/res, chama services
├── services/       → regras de negócio
├── repositories/   → acesso direto ao banco de dados
├── routes/         → definição dos endpoints
├── middlewares/    → funções intermediárias (auth, erros, logs)
├── validations/    → schemas de validação
├── utils/          → funções auxiliares reutilizáveis
├── errors/         → classes de erros customizados
└── server.js       → ponto de entrada da aplicação
```

**Por que isso importa:** manter essa separação desde o início evita que o projeto vire um "spaghetti" conforme cresce.

---

### 1.3 Variáveis de Ambiente

- Instalar o pacote `dotenv`
- Criar o arquivo `.env` na raiz com as variáveis iniciais:
  - `PORT`
  - `NODE_ENV` (development, production)
  - `DATABASE_URL`
  - `JWT_SECRET`
- Criar o arquivo `.env.example` com os mesmos campos mas sem valores reais
- Adicionar `.env` no `.gitignore` imediatamente
- Criar um arquivo `src/config/env.js` que importa e valida as variáveis de ambiente, lançando erro se alguma obrigatória estiver faltando

---

### 1.4 Configuração do Servidor Express

- Instanciar o Express e configurar os middlewares globais:
  - `express.json()` → para aceitar corpo JSON nas requisições
  - `express.urlencoded({ extended: true })` → para aceitar form data
  - `cors` → para liberar acesso de outras origens (instalar o pacote `cors`)
  - `helmet` → para adicionar headers de segurança HTTP (instalar o pacote `helmet`)
- Criar uma rota de health check: `GET /health` que retorna `{ status: "ok", timestamp: "..." }`
- Separar a criação do app Express da chamada do `server.listen()` — isso facilita os testes futuros

---

### 1.5 Padronização de Código

- Configurar o ESLint com regras básicas para Node.js
- Configurar o Prettier para formatação automática
- Criar o arquivo `.editorconfig` para padronizar indentação entre editores
- Criar um `README.md` inicial com: descrição do projeto, como rodar localmente, estrutura de pastas

---

### 1.6 Controle de Versão

- Inicializar o repositório Git: `git init`
- Criar o `.gitignore` incluindo: `node_modules/`, `.env`, `dist/`, logs
- Fazer o primeiro commit com a estrutura base
- Criar as branches: `main` (produção) e `develop` (desenvolvimento)
- Adotar o padrão de commits **Conventional Commits**: `feat:`, `fix:`, `chore:`, `refactor:`

---

## 🗄️ Fase 2 — Banco de Dados e Modelagem

> **Objetivo:** Conectar o sistema a um banco de dados relacional e modelar corretamente as entidades financeiras.

---

### 2.1 Escolha e Instalação do Banco

- Utilizar **PostgreSQL** como banco principal
- Instalar localmente ou via Docker (`docker run` com imagem do postgres)
- Escolher entre **Prisma** (recomendado para aprendizado) ou **Knex.js** (mais próximo do SQL puro)
- Instalar o cliente escolhido e configurar a conexão usando a `DATABASE_URL` do `.env`
- Criar o arquivo `src/config/database.js` que exporta a instância de conexão
- Testar a conexão ao iniciar o servidor (logar sucesso ou erro de conexão)

---

### 2.2 Modelagem das Entidades

Pensar nas entidades e seus campos antes de criar qualquer tabela:

**Tabela `users`**

- `id` (UUID, chave primária)
- `name` (string, obrigatório)
- `email` (string, único, obrigatório)
- `password_hash` (string, obrigatório)
- `created_at` / `updated_at`

**Tabela `accounts`** (carteira, conta corrente, poupança, etc.)

- `id` (UUID)
- `user_id` (FK → users)
- `name` (ex: "Nubank", "Carteira")
- `type` (enum: `checking`, `savings`, `cash`, `investment`)
- `balance` (decimal, saldo atual)
- `currency` (string, padrão "BRL")
- `created_at` / `updated_at`

**Tabela `categories`**

- `id` (UUID)
- `user_id` (FK → users, nullable para categorias padrão do sistema)
- `name` (ex: "Alimentação", "Salário")
- `type` (enum: `income`, `expense`)
- `color` (hex, para uso no frontend)
- `icon` (string, nome do ícone)
- `created_at`

**Tabela `transactions`**

- `id` (UUID)
- `user_id` (FK → users)
- `account_id` (FK → accounts)
- `category_id` (FK → categories)
- `title` (descrição da transação)
- `amount` (decimal, sempre positivo)
- `type` (enum: `income`, `expense`, `transfer`)
- `date` (data da transação, não necessariamente hoje)
- `notes` (texto livre, opcional)
- `is_recurring` (boolean)
- `created_at` / `updated_at`

---

### 2.3 Migrations

- Criar uma migration para cada tabela na ordem correta (respeitar as FKs)
- Ordem: `users` → `accounts` → `categories` → `transactions`
- Cada migration deve ter o método `up` (aplicar) e `down` (reverter)
- Entender o conceito de versionamento de schema: nunca editar uma migration já aplicada, sempre criar uma nova

---

### 2.4 Seeds

- Criar seeds para popular o banco em desenvolvimento:
  - 1 usuário de teste com senha conhecida
  - Categorias padrão do sistema (Alimentação, Transporte, Saúde, Lazer, Salário, etc.)
  - 1 conta para o usuário
  - 20 a 30 transações variadas nos últimos 3 meses
- Seeds devem ser idempotentes (rodar mais de uma vez sem duplicar dados)

---

### 2.5 Relacionamentos a Compreender

- **Um para muitos (1:N):** Um user tem muitas accounts; uma account tem muitas transactions
- **Muitos para um (N:1):** Muitas transactions pertencem a uma category
- **Deleção em cascata:** Ao deletar um usuário, o que acontece com suas transações? Definir a política de FK (CASCADE, RESTRICT, SET NULL)

---

## 🔧 Fase 3 — CRUD Completo e Arquitetura em Camadas

> **Objetivo:** Implementar todas as operações básicas do sistema com arquitetura limpa e bem separada.

---

### 3.1 Entender e Aplicar a Arquitetura em 3 Camadas

Antes de codar, internalizar o fluxo:

```
Requisição HTTP
    ↓
[ Route ] → apenas mapeia URL + método HTTP para um controller
    ↓
[ Controller ] → extrai dados da req, chama o service, formata e retorna a res
    ↓
[ Service ] → contém a regra de negócio, chama o repository
    ↓
[ Repository ] → faz a query no banco e retorna os dados
    ↑
(dados voltam pela mesma cadeia)
```

**Regra de ouro:** o controller nunca acessa o banco diretamente. O repository nunca conhece o Express. O service nunca sabe o que é `req` ou `res`.

---

### 3.2 Padrão de Resposta da API

Definir e usar um padrão consistente em **todos** os endpoints:

**Sucesso:**

```json
{
  "success": true,
  "data": { ... },
  "message": "Transação criada com sucesso",
  "meta": { "page": 1, "total": 50 }
}
```

**Erro:**

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "O campo amount é obrigatório"
  }
}
```

Criar uma função utilitária `sendResponse(res, statusCode, data, message)` para usar nos controllers.

---

### 3.3 CRUD de Categorias

Endpoints:

- `GET /categories` → listar todas as categorias do usuário + as padrão do sistema
- `GET /categories/:id` → buscar uma categoria específica
- `POST /categories` → criar uma nova categoria
- `PUT /categories/:id` → editar uma categoria
- `DELETE /categories/:id` → deletar (validar se não há transações vinculadas)

Regras de negócio:

- Categorias padrão do sistema não podem ser editadas nem deletadas
- O `type` (income/expense) não pode ser alterado após criação se houver transações vinculadas

---

### 3.4 CRUD de Contas (Accounts)

Endpoints:

- `GET /accounts` → listar todas as contas do usuário com saldo atual
- `GET /accounts/:id` → buscar uma conta com seu saldo calculado
- `POST /accounts` → criar uma nova conta com saldo inicial
- `PUT /accounts/:id` → editar nome, tipo ou saldo manualmente
- `DELETE /accounts/:id` → deletar (validar se não há transações)

Regras de negócio:

- Ao criar uma conta com saldo inicial > 0, registrar automaticamente uma transação de entrada do tipo "saldo inicial"
- O saldo da conta deve sempre ser calculado a partir das transações, nunca atualizado manualmente de forma direta (integridade dos dados)

---

### 3.5 CRUD de Transações

Endpoints:

- `GET /transactions` → listar com filtros (veja detalhes abaixo)
- `GET /transactions/:id` → buscar uma transação específica
- `POST /transactions` → criar uma nova transação
- `PUT /transactions/:id` → editar uma transação
- `DELETE /transactions/:id` → deletar uma transação

Filtros disponíveis no `GET /transactions`:

- `?type=income` ou `?type=expense`
- `?account_id=uuid`
- `?category_id=uuid`
- `?start_date=2024-01-01&end_date=2024-01-31`
- `?page=1&limit=20`
- `?search=mercado` (busca no campo title)

Regras de negócio:

- Ao criar/editar/deletar uma transação, o saldo da conta vinculada deve ser recalculado
- Uma transação do tipo `transfer` sempre envolve duas contas: origem e destino
- Não permitir deletar transações de outros usuários

---

### 3.6 Rota de Sumário (Dashboard)

- `GET /summary` → retornar um resumo financeiro do período

Dados retornados:

- Saldo total (soma de todas as contas)
- Total de receitas no período
- Total de despesas no período
- Saldo do período (receitas - despesas)
- Gastos agrupados por categoria (com percentual)
- Evolução mensal dos últimos 6 meses

Parâmetros:

- `?start_date=` e `?end_date=` para filtrar o período

---

## 🔐 Fase 4 — Autenticação e Segurança

> **Objetivo:** Implementar um sistema de autenticação seguro e garantir que cada usuário acesse apenas seus próprios dados.

---

### 4.1 Cadastro de Usuário

Endpoint: `POST /auth/register`

Passos:

- Receber `name`, `email`, `password`
- Validar se o email já está cadastrado
- Fazer o hash da senha com `bcrypt` (nunca salvar senha em texto puro)
- Definir o `saltRounds` do bcrypt (recomendado: 12)
- Salvar o usuário no banco
- Retornar os dados do usuário **sem** o `password_hash`
- Já gerar e retornar o access token para o usuário entrar direto após o cadastro

---

### 4.2 Login

Endpoint: `POST /auth/login`

Passos:

- Receber `email` e `password`
- Buscar o usuário pelo email
- Comparar a senha recebida com o hash usando `bcrypt.compare()`
- Se inválido, retornar erro genérico: **nunca dizer se o email existe ou a senha está errada separadamente** (evita enumeração de usuários)
- Gerar o **access token** (JWT com expiração curta: 15 minutos)
- Gerar o **refresh token** (JWT com expiração longa: 7 dias)
- Salvar o refresh token no banco (tabela `refresh_tokens`)
- Retornar ambos os tokens

---

### 4.3 Refresh Token

Endpoint: `POST /auth/refresh`

Passos:

- Receber o refresh token
- Validar se o token é válido e não expirou
- Buscar no banco se o refresh token existe e não foi revogado
- Gerar um novo access token
- Retornar o novo access token

---

### 4.4 Logout

Endpoint: `POST /auth/logout`

Passos:

- Receber o refresh token
- Marcar o refresh token como revogado no banco
- Retornar sucesso

---

### 4.5 Middleware de Autenticação

Criar `src/middlewares/auth.middleware.js`:

- Extrair o token do header `Authorization: Bearer <token>`
- Verificar e decodificar o JWT com a `JWT_SECRET`
- Buscar o usuário no banco pelo `id` presente no payload do token
- Anexar o usuário à requisição: `req.user = usuario`
- Lançar erro 401 se o token for inválido, expirado ou o usuário não existir
- Aplicar este middleware em todas as rotas protegidas

---

### 4.6 Autorização por Recurso

Garantir que um usuário só acesse seus próprios dados:

- Em **toda** query ao banco, sempre filtrar por `user_id = req.user.id`
- Ao buscar por ID (`/transactions/:id`), verificar se o registro pertence ao usuário antes de retornar
- Retornar 404 (não encontrado) em vez de 403 (proibido) quando o recurso existe mas pertence a outro usuário — isso evita vazamento de informação

---

### 4.7 Rate Limiting

- Instalar `express-rate-limit`
- Criar um limiter geral para toda a API (ex: 100 requisições por 15 minutos por IP)
- Criar um limiter mais restrito especificamente para as rotas de auth (ex: 10 requisições por hora)
- Retornar o header `Retry-After` quando o limite for atingido

---

### 4.8 Rota de Perfil

- `GET /auth/me` → retornar os dados do usuário logado
- `PUT /auth/me` → atualizar nome e email
- `PUT /auth/me/password` → alterar senha (exige informar a senha atual)

---

## ✅ Fase 5 — Validação, Erros e Qualidade

> **Objetivo:** Tornar a API robusta, previsível e fácil de debugar em produção.

---

### 5.1 Validação de Entrada com Zod

- Instalar o `zod`
- Criar schemas de validação para cada endpoint em `src/validations/`
- Criar um middleware genérico `validate(schema)` que:
  - Recebe um schema Zod
  - Valida `req.body`, `req.params` e `req.query`
  - Retorna os erros de forma padronizada se a validação falhar
  - Passa para o próximo middleware se tudo estiver ok
- Usar o middleware nas rotas: `router.post('/transactions', validate(createTransactionSchema), controller.create)`

Exemplos do que validar:

- `amount` deve ser número positivo
- `type` deve ser um dos valores do enum
- `date` deve ser uma data válida
- `email` deve ter formato válido
- Campos obrigatórios vs opcionais

---

### 5.2 Classes de Erro Customizadas

Criar em `src/errors/`:

- `AppError` → classe base com `message`, `statusCode` e `code`
- `NotFoundError` → extends AppError, status 404
- `ValidationError` → extends AppError, status 422
- `UnauthorizedError` → extends AppError, status 401
- `ForbiddenError` → extends AppError, status 403
- `ConflictError` → extends AppError, status 409 (ex: email já cadastrado)

Usar essas classes nos services em vez de retornar strings de erro.

---

### 5.3 Middleware Global de Tratamento de Erros

Criar `src/middlewares/error.middleware.js`:

- Deve ser o **último middleware** registrado no Express
- Recebe `(err, req, res, next)` — 4 parâmetros
- Verificar se o erro é uma instância de `AppError` (erro esperado) ou um erro genérico (erro inesperado)
- Para erros esperados: retornar o `statusCode` e `message` do erro
- Para erros inesperados: logar o erro completo e retornar 500 com mensagem genérica (nunca expor detalhes internos)
- Tratar também erros específicos do Prisma/Sequelize (ex: violação de constraint única)

---

### 5.4 Sistema de Logs com Winston

- Instalar o `winston`
- Configurar dois transports:
  - **Console** (colorido) em desenvolvimento
  - **Arquivo** (`logs/error.log` e `logs/combined.log`) em produção
- Logar em momentos-chave:
  - Início do servidor
  - Conexão com banco de dados
  - Toda requisição recebida (método, path, status, tempo de resposta)
  - Todos os erros inesperados (com stack trace)
- Criar um middleware de log de requisições que registra automaticamente todas as chamadas
- **Nunca logar dados sensíveis:** senhas, tokens, dados de cartão

---

### 5.5 Paginação

Implementar paginação em todas as listagens:

- Aceitar `?page=1&limit=20` nas queries
- Criar uma função utilitária `paginate(page, limit)` que calcula `offset`
- Retornar no `meta` da resposta:
  - `total` → total de registros
  - `page` → página atual
  - `limit` → itens por página
  - `total_pages` → total de páginas
  - `has_next` → boolean
  - `has_prev` → boolean
- Definir um limite máximo por página (ex: 100) para evitar sobrecarga

---

### 5.6 Ordenação

- Aceitar `?sort_by=date&order=desc` nas queries
- Validar os campos permitidos para ordenação (whitelist) — nunca passar diretamente para a query
- Definir ordenação padrão sensata para cada endpoint (ex: transações ordenadas por `date desc`)

---

## 🚀 Fase 6 — Features Avançadas e Produção

> **Objetivo:** Elevar o sistema ao nível profissional com features reais, performance e preparação para deploy.

---

### 6.1 Transações Recorrentes

Adicionar campos na tabela `transactions`:

- `is_recurring` (boolean)
- `recurrence_interval` (enum: `daily`, `weekly`, `monthly`, `yearly`)
- `recurrence_end_date` (data limite, nullable)
- `parent_transaction_id` (FK para a transação original, nullable)

Lógica:

- Ao criar uma transação recorrente, gerar automaticamente as próximas ocorrências para os próximos N meses
- Criar um job agendado com `node-cron` que roda toda madrugada e gera as ocorrências do dia seguinte
- Permitir editar "apenas esta" ou "esta e as futuras" ou "todas" — como no Google Calendar

---

### 6.2 Metas Financeiras

Nova tabela `goals`:

- `id`, `user_id`, `name`, `target_amount`, `current_amount`, `deadline`, `category_id` (opcional)

Endpoints:

- `GET /goals` → listar metas com percentual de progresso
- `POST /goals` → criar meta
- `PUT /goals/:id` → atualizar
- `DELETE /goals/:id`
- `POST /goals/:id/deposit` → adicionar valor à meta (registra também como transação)

Lógica:

- Calcular o percentual de conclusão: `(current_amount / target_amount) * 100`
- Calcular o valor mensal necessário para atingir a meta no prazo
- Enviar notificação (e-mail) quando a meta for atingida

---

### 6.3 Relatórios e Exportação

Endpoints:

- `GET /reports/monthly` → receitas e despesas mês a mês dos últimos 12 meses
- `GET /reports/by-category` → gastos agrupados por categoria no período
- `GET /reports/cash-flow` → fluxo de caixa diário no período
- `GET /reports/export?format=csv` → exportar transações em CSV

Para o CSV:

- Usar a biblioteca `csv-writer` ou `papaparse`
- Definir os headers: Data, Descrição, Categoria, Conta, Tipo, Valor
- Retornar com os headers HTTP corretos para download: `Content-Disposition: attachment; filename="transactions.csv"`

---

### 6.4 Cache com Redis

- Instalar o Redis localmente ou via Docker
- Instalar o pacote `ioredis`
- Criar um serviço de cache em `src/config/redis.js`
- Criar um middleware `cache(ttl)` que:
  - Gera uma chave de cache baseada na URL + user_id
  - Verifica se existe no Redis antes de processar a requisição
  - Salva a resposta no Redis após processar
- Aplicar cache nas rotas custosas:
  - `GET /summary` → TTL de 5 minutos
  - `GET /reports/*` → TTL de 10 minutos
- Criar uma estratégia de invalidação: ao criar/editar/deletar uma transação, apagar as chaves de cache relacionadas

---

### 6.5 Filas com BullMQ

Instalar `bullmq` e criar filas para processar tarefas assíncronas:

**Fila de e-mails:**

- Enviar e-mail de boas-vindas após cadastro
- Enviar alerta quando uma meta é atingida
- Enviar relatório mensal por e-mail no primeiro dia do mês

**Fila de processamento:**

- Geração de relatórios pesados em background
- Criação de transações recorrentes

Configurar:

- Um producer (quem enfileira o job)
- Um worker (quem processa o job)
- Retry automático em caso de falha
- Dead letter queue para jobs que falharam múltiplas vezes

---

### 6.6 Upload de Comprovantes

- Instalar `multer` para receber arquivos na requisição
- Configurar upload para armazenar localmente em dev e no S3 (ou Cloudflare R2) em produção
- Adicionar o campo `attachment_url` na tabela `transactions`
- Endpoint: `POST /transactions/:id/attachment`
- Validar tipo de arquivo (apenas PDF, JPG, PNG) e tamanho máximo (ex: 5MB)
- Ao deletar uma transação, deletar também o arquivo vinculado

---

### 6.7 Documentação com Swagger

- Instalar `swagger-ui-express` e `swagger-jsdoc`
- Documentar todos os endpoints com anotações JSDoc
- Para cada endpoint documentar:
  - Descrição
  - Parâmetros (path, query, body)
  - Schema de request e response
  - Códigos de status possíveis
  - Exemplos de request e response
- Disponibilizar em `GET /docs`
- Proteger a rota `/docs` em produção (apenas para IPs permitidos ou com auth básica)

---

### 6.8 Testes Automatizados

**Testes Unitários (Jest):**

- Testar cada Service isoladamente
- Mockar o Repository para não depender do banco
- Cobrir: criação, edição, deleção, regras de negócio, casos de erro

**Testes de Integração (Jest + Supertest):**

- Testar as rotas de ponta a ponta
- Usar um banco de dados de teste separado
- Para cada endpoint testar:
  - O caminho feliz (requisição válida)
  - Validações (campos faltando, formato errado)
  - Autenticação (sem token, token expirado)
  - Autorização (acessar recurso de outro usuário)

**Script de CI:**

- Configurar para rodar os testes antes de qualquer merge
- Gerar relatório de cobertura de código

---

### 6.9 Docker e Containerização

Criar `Dockerfile`:

- Usar imagem base `node:20-alpine`
- Configurar em múltiplos estágios (builder e runner)
- Não incluir `node_modules` ou arquivos desnecessários (usar `.dockerignore`)
- Executar como usuário não-root (segurança)

Criar `docker-compose.yml` com:

- Serviço da API
- Serviço do PostgreSQL com volume para persistência
- Serviço do Redis
- Variáveis de ambiente via arquivo `.env`
- Healthchecks para cada serviço

---

### 6.10 Preparação Final para Produção

- Configurar `NODE_ENV=production` e garantir que logs, erros e configurações mudem de acordo
- Implementar graceful shutdown: ao receber `SIGTERM`, finalizar requisições em andamento antes de encerrar o processo
- Configurar limitação de tamanho do body (`express.json({ limit: '10kb' })`) para evitar ataques de payload gigante
- Adicionar `compression` middleware para compactar as respostas HTTP
- Revisar todos os headers de segurança do `helmet`
- Escrever o `README.md` final com: arquitetura, como rodar, como fazer deploy, variáveis de ambiente necessárias

---

## 📊 Resumo das Fases

| Fase | Tema                 | Tecnologias Principais         | Dificuldade |
| ---- | -------------------- | ------------------------------ | ----------- |
| 1    | Estrutura e Fundação | Express, dotenv, ESLint        | ⭐          |
| 2    | Banco de Dados       | PostgreSQL, Prisma, Migrations | ⭐⭐        |
| 3    | CRUD e Arquitetura   | Express Router, Camadas        | ⭐⭐        |
| 4    | Autenticação         | JWT, bcrypt, Middleware        | ⭐⭐⭐      |
| 5    | Qualidade e Robustez | Zod, Winston, Error Handling   | ⭐⭐⭐      |
| 6    | Avançado e Produção  | Redis, BullMQ, Docker, Jest    | ⭐⭐⭐⭐⭐  |

---

## 💡 Princípios para Carregar Durante Todo o Projeto

1. **Nunca avance de fase com débito técnico acumulado.** Se algo da fase anterior não ficou claro, revise antes de prosseguir.
2. **Commit a cada feature concluída.** Nunca deixe para commitar tudo de uma vez no final do dia.
3. **Leia os erros com calma.** O stack trace sempre aponta o arquivo e a linha do problema.
4. **Escreva código para o próximo dev.** Mesmo que seja só você, nomes de variáveis e funções devem ser autoexplicativos.
5. **Segurança não é opcional.** Nunca exponha dados sensíveis em logs, respostas ou no Git.
6. **Teste no Postman/Insomnia enquanto desenvolve.** Não espere a fase de testes para descobrir que um endpoint está quebrado.
