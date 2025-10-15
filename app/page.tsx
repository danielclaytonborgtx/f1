'use client'

import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-race-black to-race-gray">
      <div className="text-center space-y-8">
        {/* Título do jogo */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl text-white mb-4">
            🏁 Street Racer 2D
          </h1>
          <div className="w-full h-1 bg-race-red rounded-full"></div>
        </div>

        {/* Instruções */}
        <div className="text-white text-sm space-y-2 max-w-md mx-auto">
          <p>Use as setas ← → ↑ ↓ para mover o carro</p>
          <p>ESPAÇO = Turbo 🚀 | SHIFT = Slow Motion ⏰</p>
          <p className="text-xs text-gray-300">📱 Mobile: Use os botões touch na tela</p>
          <p>Evite os obstáculos e ganhe pontos!</p>
          <p>A velocidade aumenta conforme você progride</p>
        </div>

        {/* Botão de iniciar */}
        <div className="pt-8">
          <Link href="/game" className="game-button text-lg">
            Iniciar Corrida
          </Link>
        </div>

        {/* Melhores pontuações */}
        <div className="text-white text-xs space-y-2">
          <h2 className="text-base mb-4">🏆 Melhores Pontuações</h2>
          <div className="space-y-1">
            {typeof window !== 'undefined' && (
              <BestScores />
            )}
          </div>
        </div>
      </div>

      {/* Efeito de fundo com carros */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="car-animation"></div>
      </div>
    </main>
  )
}

// Componente para mostrar as melhores pontuações
function BestScores() {
  const scores = getBestScores()
  
  if (scores.length === 0) {
    return <p className="text-gray-400">Nenhuma pontuação ainda</p>
  }

  return (
    <>
      {scores.slice(0, 5).map((score, index) => (
        <div key={index} className="flex justify-between items-center bg-black bg-opacity-30 px-4 py-2 rounded">
          <span>#{index + 1}</span>
          <span>{score} pts</span>
        </div>
      ))}
    </>
  )
}

// Função para obter as melhores pontuações do localStorage
function getBestScores(): number[] {
  if (typeof window === 'undefined') return []
  
  try {
    const scores = localStorage.getItem('streetRacerBestScores')
    return scores ? JSON.parse(scores) : []
  } catch {
    return []
  }
}

