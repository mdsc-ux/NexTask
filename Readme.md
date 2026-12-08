# NexTask

**NexTask** é uma aplicação web desenvolvida para facilitar o gerenciamento de tarefas pessoais, permitindo organizar atividades, acompanhar seu andamento e dividir tarefas maiores em subtarefas.

O projeto foi desenvolvido com React, Node.js, Express, PostgreSQL e MongoDB, utilizando bancos de dados relacionais e não relacionais.

## Funcionalidades

- Cadastro e autenticação de usuários.
- Login com autenticação JWT.
- Criação, edição e exclusão de tarefas.
- Definição de prioridade das tarefas.
- Organização por categorias.
- Definição de prazos opcionais.
- Gerenciamento de subtarefas.
- Atualização do status das tarefas e subtarefas.
- Indicadores de tarefas pendentes, em andamento, concluídas e atrasadas.
- Pesquisa e filtros para facilitar a organização.
- Cálculo do progresso das tarefas com base nas subtarefas concluídas.

## Tecnologias utilizadas

### Frontend
- React
- Vite
- JavaScript
- Axios
- React Router DOM
- CSS

### Backend
- Node.js
- Express
- JavaScript
- JSON Web Token (JWT)
- bcrypt

### Bancos de dados
- PostgreSQL
- MongoDB Atlas

## Estrutura do projeto

```text
NexTask/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── .gitignore
└── README.md
```

*Observação: a estrutura acima apresenta uma visão geral do projeto. A organização interna pode variar conforme a evolução do desenvolvimento.*

## Bancos de dados

O NexTask utiliza dois bancos de dados:

- **PostgreSQL:** responsável pelo armazenamento dos dados dos usuários e informações relacionadas à autenticação.
- **MongoDB:** responsável pelo armazenamento das tarefas e suas respectivas subtarefas.

## Como executar o projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- Uma conta no [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Configurar o backend

```bash
cd backend
npm install
```

Configure as variáveis de ambiente em um arquivo `.env`, utilizando as informações dos bancos de dados e a chave JWT necessárias para executar a aplicação.

### 3. Iniciar o backend

```bash
npm run dev
```

### 4. Configurar o frontend

Em outro terminal:

```bash
cd frontend
npm install
```

### 5. Iniciar o frontend

```bash
npm run dev
```

Após iniciar os dois serviços, acesse o endereço local apresentado pelo Vite no terminal.

## Objetivo do projeto

O NexTask tem como objetivo oferecer uma solução simples e prática para o gerenciamento de atividades pessoais, auxiliando na organização da rotina, definição de prioridades e acompanhamento do progresso das tarefas.

O projeto também representa uma oportunidade de aplicar conhecimentos de desenvolvimento web, integração entre frontend e backend, autenticação e utilização de bancos de dados relacionais e não relacionais.

---

**NexTask** — Organize suas tarefas. Acompanhe seu progresso.