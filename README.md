<p align="center">
  <img src="./assets/icon-barbearia.svg" alt="Ícone da Barbearia" width="160" />
</p>

<h1 align="center">Projeto Barbearia Online — Back-end</h1>

> **Status:** Em andamento

Sistema criado para ajudar barbeiros locais a organizarem seus agendamentos, clientes e faturamento.

---

## Pré-requisitos

- Node.js instalado
- Docker instalado e em execução

---

## Como rodar o projeto

### 1. Instale as dependências

Na raiz do projeto, execute:

```bash
npm install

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
