# 🏁 Street Racer 2D

Um jogo de corrida 2D desenvolvido com Next.js 14, TypeScript e Canvas HTML5.

## 🎮 Características

- **Design Pixel Art**: Interface estilo retrô com fonte "Press Start 2P"
- **Controles Simples**: Use as setas ← → para mover o carro
- **Sistema de Pontuação**: Ganhe pontos evitando obstáculos
- **Velocidade Progressiva**: A velocidade aumenta conforme você progride
- **Melhores Pontuações**: Sistema de ranking salvo no localStorage
- **Responsivo**: Interface adaptada para diferentes tamanhos de tela

## 🚀 Como Executar

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn

### Instalação

1. Clone o repositório ou baixe os arquivos
2. Instale as dependências:

```bash
npm install
# ou
yarn install
```

3. Execute o projeto em modo de desenvolvimento:

```bash
npm run dev
# ou
yarn dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador

## 🎯 Como Jogar

1. **Iniciar**: Clique em "Iniciar Corrida" na tela principal
2. **Mover**: Use as setas ← → do teclado para mover o carro
3. **Objetivo**: Evite os obstáculos que vêm de cima
4. **Pontuação**: Ganhe 10 pontos por obstáculo evitado
5. **Game Over**: O jogo termina se você colidir com um obstáculo

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Canvas HTML5** - Renderização do jogo
- **Google Fonts** - Fonte "Press Start 2P"

## 📁 Estrutura do Projeto

```
/
├── app/
│   ├── game/
│   │   └── page.tsx          # Página do jogo
│   ├── globals.css           # Estilos globais
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Tela inicial (menu)
├── components/
│   └── GameCanvas.tsx        # Componente principal do jogo
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 Recursos do Jogo

- **Carro do Jogador**: Vermelho com bordas brancas
- **Obstáculos**: Carros azuis e pretos
- **Pista**: Gradiente cinza com linhas amarelas
- **Efeitos**: Linhas de velocidade e animações
- **Sistema de Pontuação**: Armazenamento local das melhores pontuações

## 🔧 Scripts Disponíveis

- `npm run dev` - Executa em modo de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run start` - Executa build de produção
- `npm run lint` - Executa linter

## 📱 Compatibilidade

- ✅ Desktop (Chrome, Firefox, Safari, Edge)
- ✅ Mobile (com controles touch futuros)
- ✅ Responsivo

## 🎵 Recursos Futuros

- [ ] Efeitos sonoros
- [ ] Controles touch para mobile
- [ ] Power-ups e itens especiais
- [ ] Diferentes tipos de obstáculos
- [ ] Sistema de níveis
- [ ] Multiplayer local

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

