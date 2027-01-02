<p align="center">
  <img src="./Icon barbearia.svg" alt="Ícone da Barbearia" width="160" />
</p>

<h1 align="center">Projeto Barbearia Online — Back-end</h1>

> **Status:** Em andamento

Sistema criado para ajudar barbeiros locais a organizarem seus agendamentos, clientes e faturamento.

---

## Pré-requisitos

* Node.js instalado
* Docker instalado e em execução

---

## Como rodar o projeto

### 1. Instale as dependências

Na raiz do projeto, execute:

```bash
npm install
```

### 2. Suba o banco de dados PostgreSQL via Docker

Execute o comando abaixo no seu terminal para criar e iniciar o container do banco:

```bash
docker run --name barbearia_data -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=barbearia_database -p 5432:5432 -v barbearia_data:/var/lib/postgresql/data -d postgres:17
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e preencha com os mesmos dados usados no container acima:

```env
DB_HOST=localhost
DB_PORT=5432
DB_DATABASE=barbearia_database
DB_USERNAME=postgres
DB_PASSWORD=postgres
```

### 4. Inicie a aplicação

Com o banco rodando e o `.env` configurado, inicie o servidor em modo de desenvolvimento:

```bash
npm run start:dev
```

# API Barbearia — Referência de Requisições

Base URL: `http://localhost:3000`

Rotas protegidas exigem o header:

```http
Authorization: Bearer <token>
```

---

## Resumo de Endpoints

| Método | Rota | Auth | Body JSON |
| :--- | :--- | :---: | :---: |
| `POST` | `/users` | Não | Sim |
| `POST` | `/auth/login` | Não | Sim |
| `GET` | `/users` | Sim | Não |
| `GET` | `/users/:userId/clientes` | Não* | Não |
| `POST` | `/cliente` | Sim | Sim |
| `GET` | `/cliente` | Sim | Não |
| `POST` | `/barbearia` | Sim | Sim |
| `POST` | `/agendamento` | Sim | Sim |
| `GET` | `/agendamento/getAgendamentoId/:id` | Sim | Não |

*\*Conforme o arquivo `.http` enviado.*

---

## Endpoints

### 1. Cadastrar usuário
`POST /users`

```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "phone": "string",
  "role": "BARBER"
}
```

### 2. Login
`POST /auth/login`

```json
{
  "email": "string",
  "password": "string"
}
```

### 3. Listar usuários
`GET /users`

- **Headers:** `Authorization: Bearer <token>`
- **Body:** nenhum

### 4. Listar clientes por usuário
`GET /users/:userId/clientes`

- **Params:** `userId` (UUID)
- **Body:** nenhum

### 5. Cadastrar cliente
`POST /cliente`

- **Headers:** `Authorization: Bearer <token>`

```json
{
  "barbeiroId": "uuid",
  "nome": "string",
  "documento": "string"
}
```

### 6. Listar clientes
`GET /cliente`

- **Headers:** `Authorization: Bearer <token>`
- **Body:** nenhum

### 7. Cadastrar barbearia
`POST /barbearia`

- **Headers:** `Authorization: Bearer <token>`

```json
{
  "admId": "uuid",
  "nomeBarbearia": "string"
}
```

### 8. Criar agendamento
`POST /agendamento`

- **Headers:** `Authorization: Bearer <token>`

```json
{
  "dataAgendada": "ISO-8601 UTC (ex: 2027-01-03T10:00:00Z)",
  "barbeiroId": "uuid",
  "clienteId": "uuid",
  "barbeariaId": "uuid"
}
```

### 9. Buscar agendamento por ID
`GET /agendamento/getAgendamentoId/:id`

- **Headers:** `Authorization: Bearer <token>`
- **Params:** `id` (UUID)
- **Body:** nenhum