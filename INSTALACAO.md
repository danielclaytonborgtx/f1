# 🚀 Guia de Instalação - Street Racer 2D

## Passos para executar o jogo:

### 1. Instalar Node.js
- Baixe e instale o Node.js 18+ de [nodejs.org](https://nodejs.org/)

### 2. Instalar dependências
Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

### 3. Executar o projeto
```bash
npm run dev
```

### 4. Abrir no navegador
Acesse: [http://localhost:3000](http://localhost:3000)

## 🎮 Como jogar:

1. **Menu Principal**: Clique em "Iniciar Corrida"
2. **Controles**: Use as setas ← → do teclado
3. **Objetivo**: Evite os obstáculos e ganhe pontos!
4. **Game Over**: Tela de fim de jogo com opção de jogar novamente

## 🛠️ Comandos úteis:

```bash
npm run dev      # Executar em desenvolvimento
npm run build    # Criar build de produção
npm run start    # Executar build de produção
npm run lint     # Verificar erros de código
```

## 📁 Estrutura criada:

```
/
├── app/                    # Páginas do Next.js 14
│   ├── game/page.tsx      # Página do jogo
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Tela inicial
├── components/
│   └── GameCanvas.tsx     # Lógica principal do jogo
├── package.json           # Dependências do projeto
├── tailwind.config.js     # Configuração do Tailwind
├── tsconfig.json          # Configuração do TypeScript
└── README.md              # Documentação completa
```

## ✅ Funcionalidades implementadas:

- ✅ Next.js 14 com App Router
- ✅ TypeScript
- ✅ Tailwind CSS
- ✅ Canvas HTML5 para o jogo
- ✅ Sistema de movimentação com setas
- ✅ Obstáculos que se movem
- ✅ Sistema de colisões
- ✅ Pontuação (10 pontos por obstáculo)
- ✅ Velocidade progressiva
- ✅ Tela de Game Over
- ✅ Melhores pontuações (localStorage)
- ✅ Design pixel art com fonte "Press Start 2P"
- ✅ Responsivo

## 🎨 Características visuais:

- **Fundo**: Gradiente cinza escuro
- **Carro**: Vermelho com bordas brancas
- **Obstáculos**: Azuis e pretos
- **Pista**: Linhas amarelas centrais
- **Efeitos**: Linhas de velocidade brancas

Divirta-se jogando! 🏁

