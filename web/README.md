Plaintext

# 🗳️ Sistema de Votação Realtime (Fullstack)

Aplicação desenvolvida como Desafio Técnico. Trata-se de um sistema completo de enquetes onde os votos são atualizados em tempo real para todos os usuários conectados via WebSocket.

## 🚀 Tecnologias Utilizadas

**Frontend:**

- React.js (Vite)
- Socket.io Client
- Axios

**Backend:**

- Node.js & Express
- MySQL (Banco de Dados Relacional)
- Socket.io (Comunicação Realtime)

---

## ✨ Funcionalidades

- [x] **Criação de Enquetes:** Validação de datas (Início/Fim) e mínimo de 3 opções obrigatórias.

- [x] **Listagem:** Visualização de enquetes com status dinâmico (Não Iniciada, Em Andamento, Finalizada).

- [x] **Votação Realtime:** O contador de votos é atualizado instantaneamente em todas as telas abertas sem necessidade de refresh (F5).

- [x] **Arquitetura Limpa:** Separação clara entre Backend (`api`) e Frontend (`web`).

---

## 📦 Pré-requisitos

Antes de começar, você precisa ter instalado em sua máquina:

- [Node.js](https://nodejs.org/) (v16 ou superior)
- [MySQL](https://www.mysql.com/)

---

## 🛠️ Como Rodar o Projeto

Siga os passos abaixo para executar a aplicação em ambiente local.

### 1. Configuração do Banco de Dados 🗄️

1. Abra seu cliente MySQL (Workbench, DBeaver, ou Terminal).
2. Localize o arquivo `database.sql` dentro da pasta `api/`.
3. Execute o script contido nele.
   - Isso criará o banco `votacao_sys_signo`.
   - Criará as tabelas `enquetes` e `opcoes_enquete`.
   - Inserirá dados de exemplo para teste.

### 2. Rodando o Backend (API) 🔙

1. Abra o terminal na pasta `api`:
cd api

2. Instale as dependências:
npm install

3. Configure as variáveis de ambiente:
- Crie um arquivo `.env` na pasta `api` (baseado no exemplo abaixo):
  ```
  DB_HOST=localhost
  DB_USER=root
  DB_PASS=sua_senha_do_mysql
  DB_NAME=votacao_sys_signo
  ```
4. Inicie o servidor:
npm start

*O servidor rodará na porta 3000.*

### 3. Rodando o Frontend (Web) 🖥️

1. Abra um **novo terminal** na pasta `web`:
cd web

2. Instale as dependências:
npm install

3. Inicie o projeto React:
npm run dev

4. Acesse o link mostrado no terminal (geralmente `http://localhost:5173`).

---

## 🧪 Como Testar o Realtime

1. Abra a aplicação em duas abas diferentes do navegador (ou uma aba normal e uma anônima).

2. Entre na mesma enquete em ambas as abas.

3. Vote em uma aba e observe o contador mudar na outra instantaneamente.

---

## 🎨 Layout

O projeto conta com um tema escuro (Dark Mode) focado em ergonomia visual e legibilidade, utilizando a fonte **Inter**.

---

