# Catálogo de Livros

## Descrição

Projeto desenvolvido para a disciplina **Integração de Páginas Web com Banco de Dados**, com o objetivo de implementar uma aplicação web completa para gerenciamento de livros utilizando Angular no front-end, Node.js no back-end e MongoDB como banco de dados.

A aplicação permite realizar operações de cadastro, consulta, edição e exclusão de livros, além de disponibilizar funcionalidades de busca e organização dos registros.

---

## Tecnologias Utilizadas

### Front-end

- Angular
- TypeScript
- HTML5
- CSS3
- Bootstrap

### Back-end

- Node.js
- Express

### Banco de Dados

- MongoDB
- Mongoose

---

## Funcionalidades Implementadas

- Listagem de livros cadastrados
- Cadastro de novos livros
- Edição de informações dos livros
- Exclusão de livros
- Busca por título
- Busca por autor
- Busca por editora
- Integração entre Angular e API REST
- Persistência de dados em MongoDB
- Interface responsiva utilizando Bootstrap

---

## Estrutura do Projeto

```text
livros-servidor
│
├── clientes
│   └── livros-angular
│
├── models
│
├── routes
│
├── server.js
│
├── package.json
│
└── README.md
```

---

## Instalação do Projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/VictorAJonsson/livros-servidor.git
```

---

### 2. Instalar dependências do servidor

Na pasta raiz do projeto:

```bash
npm install
```

---

### 3. Instalar dependências do cliente Angular

```bash
cd clientes/livros-angular
npm install
```

---

## Execução do Projeto

### Iniciar o servidor Node.js

Na pasta raiz:

```bash
npm start
```

O servidor ficará disponível em:

```text
http://localhost:3030
```

---

### Iniciar a aplicação Angular

Na pasta do cliente:

```bash
cd clientes/livros-angular
ng serve
```

A aplicação ficará disponível em:

```text
http://localhost:4200
```

---

## API Disponível

### Listar livros

```http
GET /livros
```

### Cadastrar livro

```http
POST /livros
```

### Excluir livro

```http
DELETE /livros/:id
```

---

## Autor

Victor Jonsson

Projeto desenvolvido para fins acadêmicos na disciplina **Integração de Páginas Web com Banco de Dados**.
