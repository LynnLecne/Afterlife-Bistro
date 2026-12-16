# 🪲 Afterlife Bistro

> *"Food so good, it's to die for"*

Aplicação web full-stack (React + Node.js/Express) de gestão de restaurante inspirada no universo do filme **Beetlejuice** (Tim Burton). O sistema permite gerir ementas, encomendas, cozinha e permissões de utilizadores através de rotas protegidas por *roles*.

---

## 🚀 Funcionalidades Principais

* **Autenticação e Registo (`Login` / `Signup`):**
  * Criação de contas com validação de confirmação de password, mínimo de 6 caracteres e bloqueio de emails duplicados.
  * Encriptação de passwords no servidor utilizando **SHA-256** (`node:crypto`).
  * Persistência de sessão no `localStorage` e redirecionamento automático consoante o perfil do utilizador.
* **Controlo de Acessos e Rotas Protegidas:**
  * **Gestor (`gestor`):** Acesso total à aplicação (Gestão de Pratos, Gestão de Utilizadores, Menu e Cozinha).
  * **Consumidor (`consumidor`):** Visualização da ementa por categorias, carrinho de compras interativo e acompanhamento do pedido na Sala de Espera.
  * **Cozinha (`cozinha`):** Painel de pedidos ativos com atualização de estados (`pendente` ➡️ `em confecção` ➡️ `entregue`).
  * Página de erro **404 personalizada** (*Perdido no Limbo*) para rotas inexistentes.
* **Gestão de Ementa e Upload de Imagens:**
  * Adição de pratos divididos por **Entradas**, **Prato Principal** e **Sobremesas** com upload real de fotografias via **Multer** (`multipart/form-data`).
  * Eliminação de pratos com modal de confirmação.
* **Gestão de Utilizadores:**
  * Listagem de contas registadas, alteração dinâmica de *roles* (`consumidor`, `cozinha`, `gestor`) e remoção de utilizadores.
* **Easter Eggs & Criatividade:**
  * Letreiro luminoso interativo **★ BETELGEUSE ★** (*"Don't say it 3 times"*): ao 3.º clique desbloqueia o prato secreto do chefe (*Banquete de Baratas Crocantes*).
  * Bilhetes sequenciais da Sala de Espera iniciados no número icónico do filme (`9,998,383,750,001+`) que persistem na conta do cliente até a cozinha concluir a entrega.

---

## 🛠️ Tecnologias Utilizadas

* **Frontend:** React, Vite, React Router DOM (`createBrowserRouter`), Context API, CSS3 (variáveis, Grid, Flexbox e animações).
* **Backend:** Node.js, Express, Multer (upload de ficheiros), `node:crypto` (hashing SHA-256) e persistência em ficheiros JSON.

---

## 💻 Como Executar o Projeto Localmente

### 1. Clonar o repositório
```bash
git clone https://github.com
cd Afterlife-Bistro
```

### 2. Iniciar o Servidor Backend (Porta 3000)
Abre um terminal na pasta `backend`, instala as dependências e inicia o servidor:
```bash
cd backend
npm install
node app.js
```
*(O servidor ficará ativo em `http://localhost:3000`)*.

### 3. Iniciar a Aplicação Frontend (React + Vite)
Num segundo terminal, na raiz do projeto, instala as dependências e arranca o Vite:
```bash
npm run dev
```
*(A aplicação abrirá em `http://localhost:5173`)*.

---

## 🔑 Utilizadores de Teste

Podes utilizar as seguintes contas pré-configuradas para testar os diferentes perfis (password para todas: **`123`**):

| Perfil (Role) | Nome | Email | Password |
| :--- | :--- | :--- | :--- |
| **Gestor** | Beetlejuice | `beetlejuice@afterlife.com` | `123` |
| **Cozinha** | Bob Shrunken Head | `bob.shrunkenhead@afterlife.com` | `123` |
| **Consumidor** | Lydia Deetz | `lydia.deetz@afterlife.com` | `123` |
| **Consumidor** | Adam Maitland | `adam.maitland@afterlife.com` | `123` |

---

## 📁 Estrutura do Projeto

```text
Afterlife-Bistro/
├── backend/
│   ├── data/               # Base de dados em JSON (users, pratos, encomendas)
│   ├── images/             # Imagens dos pratos e uploads via Multer
│   └── app.js              # Servidor Express e rotas da API REST
└── src/
    ├── auth/               # AuthContext (gestão de sessão e roles)
    ├── components/         # Header, PratoCard, ShowtimeModal
    ├── layouts/            # FrontOffice (Layout Master) e ProtectedRoute
    └── pages/              # Login, Signup, Consumidor, Cozinha, GestaoPratos, GestaoUsers, NotFound
```
