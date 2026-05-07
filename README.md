# 💰 FinanceAPI

> Sistema de controle financeiro pessoal desenvolvido com Node.js e Express.js.  
> Projeto de aprendizado prático cobrindo fundamentos até técnicas avançadas de back-end.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Tecnologias](#-tecnologias)
- [Arquitetura](#-arquitetura)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Modelagem do Banco de Dados](#-modelagem-do-banco-de-dados)
- [Endpoints da API](#-endpoints-da-api)
- [Como Rodar Localmente](#-como-rodar-localmente)
- [Variáveis de Ambiente](#-variáveis-de-ambiente)
- [Scripts Disponíveis](#-scripts-disponíveis)
- [Roadmap](#-roadmap)
- [Decisões de Arquitetura](#-decisões-de-arquitetura)
- [Boas Práticas Adotadas](#-boas-práticas-adotadas)

---

## 📌 Sobre o Projeto

O **FinanceAPI** é uma API REST completa para gerenciamento de finanças pessoais. O projeto foi concebido como uma plataforma de aprendizado progressivo, cobrindo desde a estruturação de um servidor Express até técnicas avançadas como cache com Redis, filas de processamento assíncrono e containerização com Docker.

### Funcionalidades

- ✅ Cadastro e autenticação de usuários com JWT
- ✅ Gerenciamento de contas bancárias e carteiras
- ✅ Registro de receitas e despesas por categoria
- ✅ Transferências entre contas
- ✅ Transações recorrentes (diária, semanal, mensal, anual)
- ✅ Metas financeiras com acompanhamento de progresso
- ✅ Relatórios e sumários por período
- ✅ Exportação de transações em CSV
- ✅ Upload de comprovantes por transação
- ✅ Documentação interativa via Swagger

---

## 🛠 Tecnologias

### Core

| Tecnologia | Versão | Uso                       |
| ---------- | ------ | ------------------------- |
| Node.js    | 20.x   | Runtime                   |
| Express.js | 5.x    | Framework HTTP            |
| PostgreSQL | 16.x   | Banco de dados relacional |
| Prisma     | 5.x    | ORM e migrations          |

### Segurança e Autenticação

| Tecnologia           | Uso                            |
| -------------------- | ------------------------------ |
| `jsonwebtoken`       | Geração e validação de JWT     |
| `bcrypt`             | Hash de senhas                 |
| `helmet`             | Headers de segurança HTTP      |
| `express-rate-limit` | Rate limiting por IP           |
| `cors`               | Controle de origens permitidas |

### Validação e Qualidade

| Tecnologia  | Uso                              |
| ----------- | -------------------------------- |
| `zod`       | Validação de schemas de entrada  |
| `winston`   | Logs estruturados                |
| `jest`      | Testes unitários e de integração |
| `supertest` | Testes de rotas HTTP             |

### Infraestrutura e Performance

| Tecnologia    | Uso                               |
| ------------- | --------------------------------- |
| Redis         | Cache de respostas                |
| BullMQ        | Filas de processamento assíncrono |
| `node-cron`   | Jobs agendados                    |
| `multer`      | Upload de arquivos                |
| `compression` | Compressão de respostas HTTP      |
| Docker        | Containerização                   |

### Documentação

| Tecnologia           | Uso                                   |
| -------------------- | ------------------------------------- |
| `swagger-ui-express` | Interface interativa da documentação  |
| `swagger-jsdoc`      | Geração de spec a partir de anotações |

---

## 🏛 Arquitetura

A API segue uma **arquitetura em camadas** com separação estrita de responsabilidades:

```
Requisição HTTP
    │
    ▼
┌─────────────┐
│   Route     │  → Mapeia URL + método HTTP para um controller
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Middleware  │  → Autenticação, validação, rate limit, logs
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Controller  │  → Extrai dados da req, chama o service, formata a res
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Service   │  → Contém toda a regra de negócio
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Repository  │  → Faz queries no banco de dados
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ PostgreSQL  │
└─────────────┘
```

**Regras da arquitetura:**

- O controller nunca acessa o banco diretamente
- O repository nunca conhece o Express (`req`, `res`)
- O service nunca depende do protocolo HTTP
- Toda regra de negócio vive exclusivamente no service

---

## 📁 Estrutura de Pastas

```
financeapi/
├── src/
│   ├── config/
│   │   ├── database.js       → Conexão com o PostgreSQL via Prisma
│   │   ├── redis.js          → Conexão com o Redis
│   │   └── env.js            → Validação das variáveis de ambiente
│   │
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── accounts.controller.js
│   │   ├── categories.controller.js
│   │   ├── transactions.controller.js
│   │   ├── goals.controller.js
│   │   └── reports.controller.js
│   │
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── accounts.service.js
│   │   ├── categories.service.js
│   │   ├── transactions.service.js
│   │   ├── goals.service.js
│   │   └── reports.service.js
│   │
│   ├── repositories/
│   │   ├── users.repository.js
│   │   ├── accounts.repository.js
│   │   ├── categories.repository.js
│   │   ├── transactions.repository.js
│   │   └── goals.repository.js
│   │
│   ├── routes/
│   │   ├── index.js           → Agrega todas as rotas
│   │   ├── auth.routes.js
│   │   ├── accounts.routes.js
│   │   ├── categories.routes.js
│   │   ├── transactions.routes.js
│   │   ├── goals.routes.js
│   │   └── reports.routes.js
│   │
│   ├── middlewares/
│   │   ├── auth.middleware.js    → Validação do JWT
│   │   ├── cache.middleware.js   → Cache via Redis
│   │   ├── error.middleware.js   → Tratamento global de erros
│   │   └── logger.middleware.js  → Log de requisições
│   │
│   ├── validations/
│   │   ├── auth.validation.js
│   │   ├── accounts.validation.js
│   │   ├── categories.validation.js
│   │   ├── transactions.validation.js
│   │   └── goals.validation.js
│   │
│   ├── errors/
│   │   ├── AppError.js
│   │   ├── NotFoundError.js
│   │   ├── ValidationError.js
│   │   ├── UnauthorizedError.js
│   │   ├── ForbiddenError.js
│   │   └── ConflictError.js
│   │
│   ├── utils/
│   │   ├── sendResponse.js    → Padronização das respostas
│   │   ├── paginate.js        → Cálculo de paginação
│   │   └── csvExporter.js     → Geração de CSV
│   │
│   ├── jobs/
│   │   ├── queues/            → Definição das filas BullMQ
│   │   ├── workers/           → Processadores de cada fila
│   │   └── schedulers/        → Jobs agendados com node-cron
│   │
│   └── server.js              → Ponto de entrada da aplicação
│
├── prisma/
│   ├── schema.prisma          → Modelagem do banco de dados
│   ├── migrations/            → Histórico de migrations
│   └── seeds/                 → Seeds de dados para desenvolvimento
│
├── tests/
│   ├── unit/                  → Testes unitários dos services
│   └── integration/           → Testes de integração das rotas
│
├── logs/                      → Arquivos de log gerados pelo Winston
├── uploads/                   → Comprovantes enviados (ambiente local)
│
├── .env                       → Variáveis de ambiente (não versionado)
├── .env.example               → Template das variáveis de ambiente
├── .gitignore
├── .eslintrc.js
├── .prettierrc
├── docker-compose.yml
├── Dockerfile
└── package.json
```

---

## 🗄 Modelagem do Banco de Dados

```
┌──────────────────┐       ┌──────────────────┐
│      users       │       │  refresh_tokens  │
├──────────────────┤       ├──────────────────┤
│ id (UUID) PK     │──┐    │ id (UUID) PK     │
│ name             │  │    │ user_id (FK)     │
│ email (unique)   │  │    │ token            │
│ password_hash    │  │    │ revoked_at       │
│ created_at       │  │    │ expires_at       │
│ updated_at       │  │    └──────────────────┘
└──────────────────┘  │
                       │
          ┌────────────┼─────────────┐
          │            │             │
          ▼            ▼             ▼
┌──────────────┐ ┌───────────┐ ┌────────────┐
│   accounts   │ │categories │ │   goals    │
├──────────────┤ ├───────────┤ ├────────────┤
│ id (UUID) PK │ │ id PK     │ │ id PK      │
│ user_id (FK) │ │ user_id   │ │ user_id FK │
│ name         │ │ name      │ │ name       │
│ type         │ │ type      │ │ target_amt │
│ balance      │ │ color     │ │ current_amt│
│ currency     │ │ icon      │ │ deadline   │
│ created_at   │ │ created_at│ │ created_at │
└──────┬───────┘ └─────┬─────┘ └────────────┘
       │               │
       └───────┬────────┘
               ▼
     ┌──────────────────────┐
     │     transactions     │
     ├──────────────────────┤
     │ id (UUID) PK         │
     │ user_id (FK)         │
     │ account_id (FK)      │
     │ category_id (FK)     │
     │ title                │
     │ amount (decimal)     │
     │ type (income/expense)│
     │ date                 │
     │ notes                │
     │ attachment_url       │
     │ is_recurring         │
     │ recurrence_interval  │
     │ recurrence_end_date  │
     │ parent_tx_id (FK)    │
     │ created_at           │
     │ updated_at           │
     └──────────────────────┘
```

---

## 🔌 Endpoints da API

### Autenticação — `/auth`

| Método | Rota                | Descrição               | Auth |
| ------ | ------------------- | ----------------------- | ---- |
| POST   | `/auth/register`    | Cadastrar novo usuário  | ❌   |
| POST   | `/auth/login`       | Realizar login          | ❌   |
| POST   | `/auth/refresh`     | Renovar access token    | ❌   |
| POST   | `/auth/logout`      | Encerrar sessão         | ✅   |
| GET    | `/auth/me`          | Dados do usuário logado | ✅   |
| PUT    | `/auth/me`          | Atualizar perfil        | ✅   |
| PUT    | `/auth/me/password` | Alterar senha           | ✅   |

### Contas — `/accounts`

| Método | Rota            | Descrição               | Auth |
| ------ | --------------- | ----------------------- | ---- |
| GET    | `/accounts`     | Listar contas com saldo | ✅   |
| GET    | `/accounts/:id` | Buscar uma conta        | ✅   |
| POST   | `/accounts`     | Criar conta             | ✅   |
| PUT    | `/accounts/:id` | Editar conta            | ✅   |
| DELETE | `/accounts/:id` | Deletar conta           | ✅   |

### Categorias — `/categories`

| Método | Rota              | Descrição            | Auth |
| ------ | ----------------- | -------------------- | ---- |
| GET    | `/categories`     | Listar categorias    | ✅   |
| GET    | `/categories/:id` | Buscar uma categoria | ✅   |
| POST   | `/categories`     | Criar categoria      | ✅   |
| PUT    | `/categories/:id` | Editar categoria     | ✅   |
| DELETE | `/categories/:id` | Deletar categoria    | ✅   |

### Transações — `/transactions`

| Método | Rota                           | Descrição                      | Auth |
| ------ | ------------------------------ | ------------------------------ | ---- |
| GET    | `/transactions`                | Listar com filtros e paginação | ✅   |
| GET    | `/transactions/:id`            | Buscar uma transação           | ✅   |
| POST   | `/transactions`                | Criar transação                | ✅   |
| PUT    | `/transactions/:id`            | Editar transação               | ✅   |
| DELETE | `/transactions/:id`            | Deletar transação              | ✅   |
| POST   | `/transactions/:id/attachment` | Upload de comprovante          | ✅   |

**Query params disponíveis em `GET /transactions`:**

| Param         | Tipo   | Exemplo                  |
| ------------- | ------ | ------------------------ |
| `type`        | string | `income` ou `expense`    |
| `account_id`  | UUID   | `?account_id=abc-123`    |
| `category_id` | UUID   | `?category_id=abc-123`   |
| `start_date`  | date   | `?start_date=2024-01-01` |
| `end_date`    | date   | `?end_date=2024-01-31`   |
| `search`      | string | `?search=mercado`        |
| `sort_by`     | string | `?sort_by=date`          |
| `order`       | string | `?order=desc`            |
| `page`        | number | `?page=1`                |
| `limit`       | number | `?limit=20`              |

### Metas — `/goals`

| Método | Rota                 | Descrição                  | Auth |
| ------ | -------------------- | -------------------------- | ---- |
| GET    | `/goals`             | Listar metas com progresso | ✅   |
| GET    | `/goals/:id`         | Buscar uma meta            | ✅   |
| POST   | `/goals`             | Criar meta                 | ✅   |
| PUT    | `/goals/:id`         | Editar meta                | ✅   |
| DELETE | `/goals/:id`         | Deletar meta               | ✅   |
| POST   | `/goals/:id/deposit` | Depositar valor na meta    | ✅   |

### Relatórios e Sumário — `/reports` e `/summary`

| Método | Rota                   | Descrição                     | Auth |
| ------ | ---------------------- | ----------------------------- | ---- |
| GET    | `/summary`             | Sumário financeiro do período | ✅   |
| GET    | `/reports/monthly`     | Receitas x despesas mensais   | ✅   |
| GET    | `/reports/by-category` | Gastos por categoria          | ✅   |
| GET    | `/reports/cash-flow`   | Fluxo de caixa diário         | ✅   |
| GET    | `/reports/export`      | Exportar transações em CSV    | ✅   |

### Utilitários

| Método | Rota      | Descrição                | Auth |
| ------ | --------- | ------------------------ | ---- |
| GET    | `/health` | Health check do servidor | ❌   |
| GET    | `/docs`   | Documentação Swagger     | ❌   |

---

### Padrão de Resposta

Todas as respostas seguem o mesmo formato:

**Sucesso:**

```json
{
  "success": true,
  "message": "Transação criada com sucesso",
  "data": {},
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "total_pages": 8,
    "has_next": true,
    "has_prev": false
  }
}
```

**Erro:**

```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "O campo amount deve ser um número positivo"
  }
}
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 20+
- [Docker](https://www.docker.com/) e Docker Compose
- [Git](https://git-scm.com/)

### 1. Clonar o repositório

```bash
git clone https://github.com/seu-usuario/financeapi.git
cd financeapi
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar as variáveis de ambiente

```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

### 4. Subir os serviços com Docker

```bash
docker-compose up -d
```

Isso irá inicializar o **PostgreSQL** e o **Redis** em containers.

### 5. Rodar as migrations

```bash
npx prisma migrate dev
```

### 6. Popular o banco com dados de exemplo

```bash
npm run seed
```

### 7. Iniciar o servidor

```bash
npm run dev
```

A API estará disponível em `http://localhost:3000`.  
A documentação estará em `http://localhost:3000/docs`.

---

## ⚙️ Variáveis de Ambiente

Copie o `.env.example` e preencha com seus valores:

```env
# Servidor
PORT=3000
NODE_ENV=development

# Banco de Dados
DATABASE_URL=postgresql://user:password@localhost:5432/financeapi

# JWT
JWT_SECRET=seu_segredo_super_secreto_aqui
JWT_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d

# Redis
REDIS_URL=redis://localhost:6379

# Upload (S3 — opcional em produção)
AWS_BUCKET_NAME=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=

# E-mail (para notificações)
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
```

---

## 📜 Scripts Disponíveis

```bash
# Iniciar em modo desenvolvimento (com hot reload)
npm run dev

# Iniciar em modo produção
npm start

# Rodar todos os testes
npm test

# Rodar testes com relatório de cobertura
npm run test:coverage

# Rodar testes de integração apenas
npm run test:integration

# Rodar migrations do banco
npm run migrate

# Reverter última migration
npm run migrate:rollback

# Popular banco com seeds
npm run seed

# Verificar erros de lint
npm run lint

# Corrigir erros de lint automaticamente
npm run lint:fix

# Formatar código com Prettier
npm run format

# Abrir Prisma Studio (UI do banco de dados)
npm run studio
```

---

## 🗺 Roadmap

### ✅ Fase 1 — Fundação

- [x] Estrutura de pastas e configuração inicial
- [x] Servidor Express com middlewares globais
- [x] Variáveis de ambiente e configurações
- [x] Padronização com ESLint e Prettier

### ✅ Fase 2 — Banco de Dados

- [x] Configuração do PostgreSQL com Prisma
- [x] Modelagem e criação das entidades
- [x] Migrations e seeds

### ✅ Fase 3 — CRUD e Arquitetura

- [x] Arquitetura em camadas (Route → Controller → Service → Repository)
- [x] CRUD de categorias
- [x] CRUD de contas
- [x] CRUD de transações com filtros e paginação
- [x] Rota de sumário financeiro

### ✅ Fase 4 — Autenticação

- [x] Registro e login com JWT
- [x] Refresh token
- [x] Middleware de autenticação
- [x] Rate limiting nas rotas de auth

### ✅ Fase 5 — Qualidade

- [x] Validação de schemas com Zod
- [x] Classes de erro customizadas
- [x] Middleware global de tratamento de erros
- [x] Logs estruturados com Winston
- [x] Paginação e ordenação

### 🔄 Fase 6 — Avançado (Em progresso)

- [ ] Transações recorrentes com node-cron
- [ ] Metas financeiras
- [ ] Relatórios e exportação CSV
- [ ] Cache com Redis
- [ ] Filas com BullMQ
- [ ] Upload de comprovantes
- [ ] Documentação Swagger completa
- [ ] Testes unitários e de integração
- [ ] Containerização com Docker

---

## 🏗 Decisões de Arquitetura

**Por que PostgreSQL?**  
Sistema financeiro exige integridade transacional (ACID). O PostgreSQL garante que operações como "debitar de uma conta e creditar em outra" nunca fiquem pela metade.

**Por que Prisma?**  
Oferece tipagem forte, migrations versionadas e uma DX (Developer Experience) excelente para aprendizado, mantendo o código legível e próximo do SQL.

**Por que JWT com Refresh Token?**  
Access tokens de curta duração (15 min) minimizam o impacto de um token vazado. O refresh token de longa duração (7 dias), armazenado e revogável no banco, mantém a sessão sem sacrificar a segurança.

**Por que Redis para cache?**  
Relatórios e sumários são operações custosas que agregam muitos dados. Cachear por alguns minutos reduz drasticamente a carga no banco sem comprometer a experiência do usuário.

**Por que BullMQ para filas?**  
Operações como envio de e-mail e geração de relatórios pesados não devem bloquear a resposta HTTP. Filas garantem que essas tarefas sejam executadas de forma confiável e assíncrona, com suporte a retry em caso de falha.

---

## ✅ Boas Práticas Adotadas

- **Senhas** nunca são armazenadas em texto puro — apenas o hash bcrypt com `saltRounds: 12`
- **Tokens** nunca são expostos em logs ou respostas de erro
- **Queries** sempre filtram por `user_id` do usuário autenticado — nenhum dado "vaza" entre usuários
- **Erros inesperados** retornam mensagem genérica ao cliente, mas são logados completos internamente
- **Variáveis de ambiente** são validadas na inicialização — o servidor não sobe com configuração incompleta
- **Commits** seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/)
- **Branches** seguem o fluxo `main` (produção) → `develop` → `feat/nome-da-feature`

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<p align="center">
  Desenvolvido para fins de aprendizado — Node.js + Express.js na prática 🚀
</p>
