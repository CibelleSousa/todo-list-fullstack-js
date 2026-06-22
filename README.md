# 📝 Fullstack To-Do List com Autenticação OAuth

![Demonstração do Projeto](./demo.gif)

## 🚀 Sobre o Projeto

Este projeto foi desenvolvido com o objetivo principal de consolidar conhecimentos na construção de **APIs RESTful** utilizando **Node.js** e na integração prática entre os ambientes de Frontend e Backend. 

Além de implementar as operações clássicas de um CRUD, a aplicação se destaca pela implementação de um fluxo de segurança real, utilizando **Autenticação OAuth 2.0 com o GitHub**. O projeto foi construído sem o uso de frameworks pesados no frontend, priorizando a solidificação dos fundamentos em HTML, CSS e Vanilla JavaScript.

## ✨ Funcionalidades

* **Autenticação Segura:** Login utilizando credenciais do GitHub via OAuth.
* **Gestão de Tarefas:** Criação, leitura, atualização (marcar como concluída/pendente) e exclusão de tarefas.
* **Busca em Tempo Real:** Filtro dinâmico para encontrar tarefas específicas rapidamente.
* **Interface Responsiva:** Layout adaptável para dispositivos móveis e desktops.
* **Temas Personalizados:** Alternância instantânea entre *Light Mode* e *Dark Mode* gerenciada por variáveis CSS.

## 🛠️ Tecnologias Utilizadas

| Ambiente | Tecnologias |
| :--- | :--- |
| **Frontend** | HTML5, CSS3 puro (Variáveis e Flexbox), Vanilla JavaScript, Fetch API |
| **Backend** | Node.js, Express, File System (`fs`) |
| **Segurança** | Passport.js (GitHub Strategy), Express Session, CORS, Dotenv |

---

## ⚙️ Configurando o GitHub OAuth App

Para que o login funcione localmente na sua máquina, você precisará gerar suas próprias chaves de autenticação no GitHub. Siga os passos abaixo:

1. Acesse sua conta no [GitHub](https://github.com/).
2. Vá em **Settings** (Configurações) clicando na sua foto de perfil.
3. No menu lateral esquerdo, role até o final e clique em **Developer settings**.
4. Clique em **OAuth Apps** e depois no botão **New OAuth App**.
5. Preencha o formulário com os seguintes dados:
   - **Application name:** `Meu ToDo List Local` (ou o nome que preferir)
   - **Homepage URL:** `http://localhost:8080` (A URL onde seu frontend vai rodar)
   - **Authorization callback URL:** `http://localhost:3030/auth/github/callback` (A rota do seu backend)
6. Clique em **Register application**.
7. Na próxima tela, você verá o seu **Client ID**. Copie este valor.
8. Clique no botão **Generate a new client secret** para gerar a sua chave secreta. Copie este valor imediatamente (ele não será mostrado novamente).

---

## 🚀 Como Executar o Projeto

Siga as instruções abaixo para rodar a aplicação no seu ambiente de desenvolvimento.

### 1. Clonando o repositório

Abra o seu terminal e execute:

```bash
git clone https://github.com/CibelleSousa/todo-list-fullstack-js.git
cd NOME_DO_REPOSITORIO
```

### 2. Configurando o Backend

Navegue até a pasta do servidor, instale as dependências necessárias e configure as variáveis de ambiente:

```bash
cd JavaScript.TodoList.Backend
npm install
```

Crie um arquivo chamado `.env` na raiz da pasta `JavaScript.TodoList.Backend` e adicione as seguintes chaves (substitua com os dados que você gerou no painel do GitHub):

```env
PORT=3030
CORS_ORIGIN=http://localhost:8080
SESSION_SECRET=uma_senha_secreta_e_segura_aqui
CLIENT_ID=seu_client_id_do_github
CLIENT_SECRET=seu_client_secret_do_github
CALLBACK_URL=http://localhost:3030/auth/github/callback
AUTH_REDIRECT=http://localhost:8080
```

Agora, inicialize o servidor backend:

```bash
npm run dev
```

### 3. Configurando o Frontend

Para rodar o frontend de forma estática respeitando a porta configurada:

1. Abra a pasta `JavaScript.TodoList.Frontend` no seu VS Code.
2. Certifique-se de ter a extensão **Live Server** instalada.
3. Clique com o botão direito no arquivo `index.html` e selecione **Open with Live Server**.
4. Garanta que o Live Server esteja servindo o projeto na porta `8080` (conforme configurado no CORS do backend). 

---
*Desenvolvido com dedicação por [Cibelle Sousa Rodrigues](www.linkedin.com/in/cibellerods)*