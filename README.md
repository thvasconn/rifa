# Sistema de Rifas

Sistema completo de gerenciamento de rifas desenvolvido com React + Vite e Firebase.

## Funcionalidades

### Para Usuários
- Visualizar rifa ativa com todas as informações
- Ver números disponíveis e vendidos em tempo real
- Selecionar e comprar números
- Acompanhar progresso de vendas
- Ver resultado do sorteio

### Para Administradores
- Criar novas rifas com configurações personalizadas
- Visualizar todas as rifas cadastradas
- Realizar sorteios automáticos
- Ver informações de vencedores

## Tecnologias Utilizadas

- React 18
- Vite
- React Router DOM
- Firebase (Firestore + Authentication)
- Lucide React (ícones)

## Configuração do Projeto

### 1. Instalação de Dependências

```bash
npm install
```

### 2. Configuração do Firebase

1. Acesse o [Console do Firebase](https://console.firebase.google.com/)
2. Crie um novo projeto
3. Ative o Firestore Database
4. Ative o Authentication (Email/Password)
5. Copie as credenciais do projeto

### 3. Configurar Credenciais do Firebase

Edite o arquivo `src/firebase/config.js` e substitua as credenciais:

```javascript
const firebaseConfig = {
  apiKey: "SUA_API_KEY",
  authDomain: "SEU_AUTH_DOMAIN",
  projectId: "SEU_PROJECT_ID",
  storageBucket: "SEU_STORAGE_BUCKET",
  messagingSenderId: "SEU_MESSAGING_SENDER_ID",
  appId: "SEU_APP_ID"
};
```

### 4. Configurar Firestore

No console do Firebase, crie as seguintes coleções:

- **rifas**: armazena as rifas criadas
- **compras**: armazena as compras de números

### 5. Criar Usuário Administrador

No Firebase Authentication, crie um usuário com email `admin@rifa.com` (ou o email que preferir).

**Importante**: Atualize o arquivo `src/context/AuthContext.jsx` na linha que verifica se é admin:

```javascript
if (currentUser && currentUser.email === 'admin@rifa.com') {
  setIsAdmin(true);
}
```

### 6. Regras de Segurança do Firestore

Configure as regras de segurança no Firestore:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /rifas/{rifaId} {
      allow read: if true;
      allow write: if request.auth != null;
    }

    match /compras/{compraId} {
      allow read: if true;
      allow create: if true;
      allow update, delete: if request.auth != null;
    }
  }
}
```

## Executar o Projeto

### Modo de Desenvolvimento

```bash
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## Estrutura do Projeto

```
src/
├── components/
│   ├── ModalCompra.jsx      # Modal de compra de números
│   └── Navbar.jsx           # Barra de navegação
├── context/
│   └── AuthContext.jsx      # Contexto de autenticação
├── firebase/
│   └── config.js            # Configuração do Firebase
├── pages/
│   ├── Admin.jsx            # Página administrativa
│   ├── Home.jsx             # Página inicial (usuários)
│   └── Login.jsx            # Página de login
├── services/
│   └── rifaService.js       # Serviços do Firebase
├── App.jsx                  # Componente principal
└── main.jsx                 # Entry point
```

## Estrutura de Dados

### Rifa
```javascript
{
  titulo: string,
  quantidadeNumeros: number,
  precoNumero: number,
  descricao: string,
  dataCriacao: string,
  ativa: boolean,
  sorteada: boolean,
  numeroVencedor?: number,
  vencedor?: {
    nome: string,
    email: string,
    celular: string
  },
  dataSorteio?: string
}
```

### Compra
```javascript
{
  rifaId: string,
  numero: number,
  nome: string,
  email: string,
  celular: string,
  dataCompra: string
}
```

## Como Usar

### Criar uma Rifa (Admin)

1. Faça login com o email de administrador
2. Acesse o painel admin
3. Preencha o formulário com:
   - Título da rifa
   - Quantidade de números
   - Preço por número
   - Descrição (opcional)
4. Clique em "Criar Rifa"

### Comprar um Número (Usuário)

1. Acesse a página inicial
2. Veja os números disponíveis (verde) e vendidos (vermelho)
3. Clique em um número disponível
4. Preencha o formulário com seus dados
5. Confirme a compra

### Realizar Sorteio (Admin)

1. No painel admin, encontre a rifa ativa
2. Clique em "Realizar Sorteio"
3. O sistema escolherá aleatoriamente um dos números comprados
4. O vencedor será exibido na tela

## Próximas Funcionalidades

- Integração com gateway de pagamento
- Envio de e-mails automáticos
- Notificações via WhatsApp
- Área do usuário para ver histórico de compras
- Múltiplas rifas ativas simultaneamente
- Upload de imagens para as rifas
- Compartilhamento em redes sociais

## Licença

MIT
