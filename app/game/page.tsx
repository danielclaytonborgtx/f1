'use client'

import { useState, useCallback } from 'react'
import GameCanvas from '@/components/GameCanvas'

export default function GamePage() {
  const [gameState, setGameState] = useState<'playing' | 'gameOver'>('playing')
  const [score, setScore] = useState(0)
  const [finalScore, setFinalScore] = useState(0)

  const handleGameOver = useCallback((finalScore: number) => {
    setFinalScore(finalScore)
    setGameState('gameOver')
    
    // Salvar pontuação no localStorage
    if (typeof window !== 'undefined') {
      try {
        const existingScores = localStorage.getItem('streetRacerBestScores')
        const scores = existingScores ? JSON.parse(existingScores) : []
        scores.push(finalScore)
        scores.sort((a: number, b: number) => b - a)
        scores.splice(10) // Manter apenas os 10 melhores
        localStorage.setItem('streetRacerBestScores', JSON.stringify(scores))
      } catch (error) {
        console.error('Erro ao salvar pontuação:', error)
      }
    }
  }, [])

  const handleScoreUpdate = useCallback((newScore: number) => {
    setScore(newScore)
  }, [])

  const restartGame = useCallback(() => {
    setGameState('playing')
    setScore(0)
    setFinalScore(0)
  }, [])

  if (gameState === 'gameOver') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-race-black to-race-gray">
        <div className="text-center space-y-8 bg-black bg-opacity-50 p-12 rounded-lg border-2 border-white">
          <h1 className="text-4xl text-white mb-4">
            💥 Game Over
          </h1>
          
          <div className="text-white space-y-4">
            <p className="text-2xl">Sua Pontuação:</p>
            <p className="text-4xl text-race-red font-bold">{finalScore}</p>
          </div>

          <div className="space-y-4">
            <button 
              onClick={restartGame}
              className="game-button text-lg mr-4"
            >
              Jogar Novamente
            </button>
            <a 
              href="/"
              className="game-button text-lg bg-gray-600 hover:bg-gray-700"
            >
              Menu Principal
            </a>
          </div>

          {/* Melhores pontuações */}
          <div className="text-white text-xs space-y-2 mt-8">
            <h2 className="text-base mb-4">🏆 Melhores Pontuações</h2>
            <BestScores />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-race-black to-race-gray p-4">
      {/* Pontuação atual */}
      <div className="absolute top-4 left-4 text-white text-lg bg-black bg-opacity-50 px-4 py-2 rounded border border-white">
        Score: {score}
      </div>

      {/* Instruções durante o jogo */}
      <div className="absolute top-4 right-4 text-white text-xs bg-black bg-opacity-50 px-3 py-2 rounded border border-white">
        <div className="hidden md:block">
          ← → ↑ ↓ para mover<br/>
          ESPAÇO = turbo 🚀<br/>
          SHIFT = slow motion ⏰
        </div>
        <div className="block md:hidden">
          📱 Use botões touch
        </div>
      </div>

      {/* Canvas do jogo */}
      <GameCanvas 
        onGameOver={handleGameOver}
        onScoreUpdate={handleScoreUpdate}
      />
    </div>
  )
}

// Componente para mostrar as melhores pontuações
function BestScores() {
  const scores = getBestScores()
  
  if (scores.length === 0) {
    return <p className="text-gray-400">Nenhuma pontuação ainda</p>
  }

  return (
    <div className="space-y-1">
      {scores.slice(0, 5).map((score, index) => (
        <div key={index} className="flex justify-between items-center bg-black bg-opacity-30 px-4 py-2 rounded">
          <span>#{index + 1}</span>
          <span>{score} pts</span>
        </div>
      ))}
    </div>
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

