'use client'

import { useEffect, useRef, useCallback, useState } from 'react'

interface GameCanvasProps {
  onGameOver: (score: number) => void
  onScoreUpdate: (score: number) => void
}

interface Car {
  x: number
  y: number
  width: number
  height: number
  color: string
  speed: number
}

interface Obstacle {
  x: number
  y: number
  width: number
  height: number
  speed: number
  color: string
}

interface SpeedLine {
  x: number
  y: number
  opacity: number
}

const GameCanvas: React.FC<GameCanvasProps> = ({ onGameOver, onScoreUpdate }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const gameLoopRef = useRef<number>()
  const lastTimeRef = useRef<number>(0)
  const playerCarImageRef = useRef<HTMLImageElement | null>(null)
  
  // Estado do jogo
  const gameStateRef = useRef({
    playerCar: {
      x: 0,
      y: 0,
      width: 60,
      height: 90,
      speed: 5,
      color: '#ff4444'
    } as Car,
    obstacles: [] as Obstacle[],
    speedLines: [] as SpeedLine[],
    score: 0,
    speed: 2,
    gameRunning: true,
    keys: {
      left: false,
      right: false,
      up: false,
      down: false,
      turbo: false,
      slowMotion: false
    },
    turboActive: false,
    turboDuration: 0,
    turboMaxDuration: 120, // 2 segundos a 60fps
    turboCooldown: 0,
    turboMaxCooldown: 300, // 5 segundos a 60fps
    slowMotionActive: false,
    slowMotionDuration: 0,
    slowMotionMaxDuration: 300, // 5 segundos a 60fps
    slowMotionCooldown: 0,
    slowMotionMaxCooldown: 240 // 4 segundos a 60fps
  })

  // Configurações do canvas responsivo
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 })
  const ROAD_WIDTH = canvasSize.width * 0.75
  const ROAD_LEFT = (canvasSize.width - ROAD_WIDTH) / 2

  // Ajustar tamanho do canvas responsivo
  useEffect(() => {
    const updateCanvasSize = () => {
      const isMobile = window.innerWidth < 768
      const isTablet = window.innerWidth < 1024 && window.innerWidth >= 768
      
      let width, height
      if (isMobile) {
        width = Math.min(window.innerWidth - 20, 350)
        height = Math.min(window.innerHeight * 0.6, 500)
      } else if (isTablet) {
        width = Math.min(window.innerWidth - 40, 600)
        height = Math.min(window.innerHeight * 0.7, 550)
      } else {
        width = 800
        height = 600
      }
      
      setCanvasSize({ width, height })
    }

    updateCanvasSize()
    window.addEventListener('resize', updateCanvasSize)
    
    return () => window.removeEventListener('resize', updateCanvasSize)
  }, [])

  // Carregar imagem do carrinho
  useEffect(() => {
    const img = new Image()
    img.onload = () => {
      playerCarImageRef.current = img
      console.log('Imagem do carrinho carregada com sucesso!')
    }
    img.onerror = () => {
      console.warn('Erro ao carregar imagem do carrinho, usando fallback')
    }
    img.src = '/assets/f2.png'
  }, [])

  // Inicializar posição do carro
  useEffect(() => {
    const gameState = gameStateRef.current
    gameState.playerCar.x = ROAD_LEFT + ROAD_WIDTH / 2 - gameState.playerCar.width / 2
    gameState.playerCar.y = canvasSize.height - gameState.playerCar.height - 20
  }, [canvasSize.height, ROAD_LEFT, ROAD_WIDTH])

  // Função para criar obstáculos
  const createObstacle = useCallback(() => {
    const gameState = gameStateRef.current
    const obstacleWidth = 50
    const obstacleHeight = 75
    const randomX = ROAD_LEFT + Math.random() * (ROAD_WIDTH - obstacleWidth)
    
    // Cores variadas para os carros rivais
    const colors = ['#4444ff', '#22aa22', '#ffaa00', '#aa44aa', '#00aaaa', '#ff6666']
    const randomColor = colors[Math.floor(Math.random() * colors.length)]
    
    gameState.obstacles.push({
      x: randomX,
      y: -obstacleHeight,
      width: obstacleWidth,
      height: obstacleHeight,
      speed: gameState.speed,
      color: randomColor
    })
  }, [])

  // Função para criar linhas de velocidade
  const createSpeedLines = useCallback(() => {
    const gameState = gameStateRef.current
    for (let i = 0; i < 3; i++) {
      gameState.speedLines.push({
        x: ROAD_LEFT + ROAD_WIDTH / 2,
        y: Math.random() * canvasSize.height,
        opacity: 0.8
      })
    }
  }, [canvasSize.height, ROAD_LEFT, ROAD_WIDTH])

  // Função de colisão com hitbox reduzida para o jogador
  const checkCollision = useCallback((car1: Car, car2: Car | Obstacle) => {
    // Reduzir hitbox do carro do jogador em 20% (mais justo)
    const playerHitboxReduction = 0.2
    const playerWidth = car1.width * (1 - playerHitboxReduction)
    const playerHeight = car1.height * (1 - playerHitboxReduction)
    const playerX = car1.x + (car1.width - playerWidth) / 2
    const playerY = car1.y + (car1.height - playerHeight) / 2
    
    return (
      playerX < car2.x + car2.width &&
      playerX + playerWidth > car2.x &&
      playerY < car2.y + car2.height &&
      playerY + playerHeight > car2.y
    )
  }, [])

  // Função para desenhar o carro
  const drawCar = useCallback((ctx: CanvasRenderingContext2D, car: Car, turboActive: boolean = false) => {
    // Efeito de turbo (brilho amarelo)
    if (turboActive) {
      ctx.shadowColor = '#ffff00'
      ctx.shadowBlur = 15
    }
    
    // Se a imagem do carrinho estiver carregada, usar ela
    if (playerCarImageRef.current) {
      ctx.drawImage(playerCarImageRef.current, car.x, car.y, car.width, car.height)
    } else {
      // Fallback: desenhar carro simples se a imagem não estiver carregada
      // Corpo principal
      ctx.fillStyle = car.color
      ctx.fillRect(car.x, car.y, car.width, car.height)
      
      // Bordas brancas
      ctx.strokeStyle = '#ffffff'
      ctx.lineWidth = 2
      ctx.strokeRect(car.x, car.y, car.width, car.height)
      
      // Detalhes do carro
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(car.x + 5, car.y + 10, car.width - 10, 8) // Para-brisa
      ctx.fillRect(car.x + 5, car.y + car.height - 18, car.width - 10, 8) // Traseira
      
      // Rodas
      ctx.fillStyle = '#000000'
      ctx.fillRect(car.x - 3, car.y + 15, 6, 12)
      ctx.fillRect(car.x + car.width - 3, car.y + 15, 6, 12)
      ctx.fillRect(car.x - 3, car.y + car.height - 27, 6, 12)
      ctx.fillRect(car.x + car.width - 3, car.y + car.height - 27, 6, 12)
    }
    
    // Efeito de turbo - chamas na traseira
    if (turboActive) {
      ctx.shadowBlur = 0
      // Chamas laranja/vermelhas
      const flameColors = ['#ff4500', '#ff6347', '#ffa500']
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = flameColors[i]
        ctx.fillRect(
          car.x + 8 + i * 8, 
          car.y + car.height + i * 2, 
          car.width - 16 - i * 16, 
          8 - i * 2
        )
      }
    } else {
      ctx.shadowBlur = 0
    }
    
    // Opcional: Mostrar hitbox reduzida (descomente para debug)
    // ctx.strokeStyle = 'rgba(255, 0, 0, 0.5)'
    // ctx.lineWidth = 2
    // const hitboxReduction = 0.2
    // const hitboxWidth = car.width * (1 - hitboxReduction)
    // const hitboxHeight = car.height * (1 - hitboxReduction)
    // const hitboxX = car.x + (car.width - hitboxWidth) / 2
    // const hitboxY = car.y + (car.height - hitboxHeight) / 2
    // ctx.strokeRect(hitboxX, hitboxY, hitboxWidth, hitboxHeight)
  }, [])

  // Função para desenhar obstáculo
  const drawObstacle = useCallback((ctx: CanvasRenderingContext2D, obstacle: Obstacle, turboActive: boolean = false) => {
    // Efeito de turbo nos obstáculos (brilho azul)
    if (turboActive) {
      ctx.shadowColor = '#00ffff'
      ctx.shadowBlur = 8
    }
    
    // Corpo principal
    ctx.fillStyle = obstacle.color
    ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
    
    // Bordas brancas
    ctx.strokeStyle = '#ffffff'
    ctx.lineWidth = 2
    ctx.strokeRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height)
    
    // Detalhes do carro (iguais ao carro do jogador)
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(obstacle.x + 5, obstacle.y + 10, obstacle.width - 10, 8) // Para-brisa
    ctx.fillRect(obstacle.x + 5, obstacle.y + obstacle.height - 18, obstacle.width - 10, 8) // Traseira
    
    // Rodas
    ctx.fillStyle = '#000000'
    ctx.fillRect(obstacle.x - 3, obstacle.y + 15, 6, 12)
    ctx.fillRect(obstacle.x + obstacle.width - 3, obstacle.y + 15, 6, 12)
    ctx.fillRect(obstacle.x - 3, obstacle.y + obstacle.height - 27, 6, 12)
    ctx.fillRect(obstacle.x + obstacle.width - 3, obstacle.y + obstacle.height - 27, 6, 12)
    
    // Resetar efeito de sombra
    ctx.shadowBlur = 0
  }, [])

  // Função para desenhar a pista
  const drawRoad = useCallback((ctx: CanvasRenderingContext2D, slowMotionActive: boolean = false) => {
    // Efeito de slow motion (overlay azul)
    if (slowMotionActive) {
      ctx.fillStyle = 'rgba(0, 100, 255, 0.1)'
      ctx.fillRect(0, 0, canvasSize.width, canvasSize.height)
    }
    
    // Fundo da pista
    const gradient = ctx.createLinearGradient(0, 0, 0, canvasSize.height)
    gradient.addColorStop(0, '#1f1f1f')
    gradient.addColorStop(1, '#3a3a3a')
    
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, canvasSize.width, canvasSize.height)
    
    // Bordas da pista
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(ROAD_LEFT - 10, 0, 10, canvasSize.height)
    ctx.fillRect(ROAD_LEFT + ROAD_WIDTH, 0, 10, canvasSize.height)
    
    // Linha central
    ctx.setLineDash([20, 20])
    ctx.strokeStyle = slowMotionActive ? '#00ffff' : '#ffff00'
    ctx.lineWidth = 4
    ctx.beginPath()
    ctx.moveTo(ROAD_LEFT + ROAD_WIDTH / 2, 0)
    ctx.lineTo(ROAD_LEFT + ROAD_WIDTH / 2, canvasSize.height)
    ctx.stroke()
    ctx.setLineDash([])
  }, [canvasSize.width, canvasSize.height, ROAD_LEFT, ROAD_WIDTH])

  // Função para desenhar linhas de velocidade
  const drawSpeedLines = useCallback((ctx: CanvasRenderingContext2D) => {
    const gameState = gameStateRef.current
    
    gameState.speedLines.forEach((line, index) => {
      ctx.strokeStyle = `rgba(255, 255, 255, ${line.opacity})`
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(line.x - 2, line.y)
      ctx.lineTo(line.x + 2, line.y)
      ctx.stroke()
      
      // Atualizar posição e opacidade
      line.y += gameState.speed * 2
      line.opacity -= 0.02
      
      // Remover linhas que saíram da tela ou ficaram transparentes
      if (line.y > canvasSize.height || line.opacity <= 0) {
        gameState.speedLines.splice(index, 1)
      }
    })
  }, [])

  // Função principal do jogo
  const gameLoop = useCallback((currentTime: number) => {
    const gameState = gameStateRef.current
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const deltaTime = currentTime - lastTimeRef.current
    lastTimeRef.current = currentTime

    if (!gameState.gameRunning) return

    // Limpar canvas
    ctx.clearRect(0, 0, canvasSize.width, canvasSize.height)

    // Desenhar pista
    drawRoad(ctx, gameState.slowMotionActive)

    // Sistema de turbo
    if (gameState.keys.turbo && gameState.turboCooldown <= 0 && !gameState.turboActive) {
      gameState.turboActive = true
      gameState.turboDuration = gameState.turboMaxDuration
    }

    // Sistema de slow motion
    if (gameState.keys.slowMotion && gameState.slowMotionCooldown <= 0 && !gameState.slowMotionActive) {
      gameState.slowMotionActive = true
      gameState.slowMotionDuration = gameState.slowMotionMaxDuration
    }

    // Atualizar duração do turbo
    if (gameState.turboActive) {
      gameState.turboDuration--
      if (gameState.turboDuration <= 0) {
        gameState.turboActive = false
        gameState.turboCooldown = gameState.turboMaxCooldown
      }
    }

    // Atualizar duração do slow motion
    if (gameState.slowMotionActive) {
      gameState.slowMotionDuration--
      if (gameState.slowMotionDuration <= 0) {
        gameState.slowMotionActive = false
        gameState.slowMotionCooldown = gameState.slowMotionMaxCooldown
      }
    }

    // Atualizar cooldowns
    if (gameState.turboCooldown > 0) {
      gameState.turboCooldown--
    }
    if (gameState.slowMotionCooldown > 0) {
      gameState.slowMotionCooldown--
    }

    // Calcular velocidade do carro (com turbo)
    const currentSpeed = gameState.turboActive ? gameState.playerCar.speed * 2.5 : gameState.playerCar.speed

    // Mover carro do jogador
    if (gameState.keys.left && gameState.playerCar.x > ROAD_LEFT) {
      gameState.playerCar.x -= currentSpeed
    }
    if (gameState.keys.right && gameState.playerCar.x < ROAD_LEFT + ROAD_WIDTH - gameState.playerCar.width) {
      gameState.playerCar.x += currentSpeed
    }
    if (gameState.keys.up && gameState.playerCar.y > 0) {
      gameState.playerCar.y -= currentSpeed
    }
    if (gameState.keys.down && gameState.playerCar.y < canvasSize.height - gameState.playerCar.height - 20) {
      gameState.playerCar.y += currentSpeed
    }

    // Calcular multiplicador de velocidade (slow motion)
    const timeMultiplier = gameState.slowMotionActive ? 0.3 : 1.0
    
    // Calcular multiplicador de velocidade para obstáculos (turbo acelera todos)
    const obstacleSpeedMultiplier = gameState.turboActive ? 1.5 : 1.0

    // Atualizar obstáculos
    gameState.obstacles.forEach((obstacle, index) => {
      obstacle.y += obstacle.speed * timeMultiplier * obstacleSpeedMultiplier
      
      // Verificar colisão
      if (checkCollision(gameState.playerCar, obstacle)) {
        gameState.gameRunning = false
        onGameOver(gameState.score)
        return
      }
      
      // Remover obstáculos que saíram da tela
      if (obstacle.y > canvasSize.height) {
        gameState.obstacles.splice(index, 1)
        gameState.score += 10
        onScoreUpdate(gameState.score)
        
        // Aumentar velocidade gradualmente
        if (gameState.score % 50 === 0) {
          gameState.speed += 0.5
        }
      }
    })

    // Criar novos obstáculos
    if (Math.random() < (0.02 + gameState.speed * 0.005) * timeMultiplier * obstacleSpeedMultiplier) {
      createObstacle()
    }

    // Criar linhas de velocidade
    if (Math.random() < 0.3 * timeMultiplier * obstacleSpeedMultiplier) {
      createSpeedLines()
    }

    // Desenhar linhas de velocidade
    drawSpeedLines(ctx)

    // Desenhar obstáculos
    gameState.obstacles.forEach(obstacle => drawObstacle(ctx, obstacle, gameState.turboActive))

    // Desenhar carro do jogador
    drawCar(ctx, gameState.playerCar, gameState.turboActive)

    // Continuar o loop
    gameLoopRef.current = requestAnimationFrame(gameLoop)
  }, [checkCollision, drawCar, drawObstacle, drawRoad, drawSpeedLines, createObstacle, createSpeedLines, onGameOver, onScoreUpdate])

  // Controles do teclado
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const gameState = gameStateRef.current
      switch (event.code) {
        case 'ArrowLeft':
          gameState.keys.left = true
          break
        case 'ArrowRight':
          gameState.keys.right = true
          break
        case 'ArrowUp':
          gameState.keys.up = true
          break
        case 'ArrowDown':
          gameState.keys.down = true
          break
        case 'Space':
          event.preventDefault()
          gameState.keys.turbo = true
          break
        case 'ShiftLeft':
        case 'ShiftRight':
          event.preventDefault()
          gameState.keys.slowMotion = true
          break
      }
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      const gameState = gameStateRef.current
      switch (event.code) {
        case 'ArrowLeft':
          gameState.keys.left = false
          break
        case 'ArrowRight':
          gameState.keys.right = false
          break
        case 'ArrowUp':
          gameState.keys.up = false
          break
        case 'ArrowDown':
          gameState.keys.down = false
          break
        case 'Space':
          gameState.keys.turbo = false
          break
        case 'ShiftLeft':
        case 'ShiftRight':
          gameState.keys.slowMotion = false
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])

  // Iniciar o jogo
  useEffect(() => {
    gameLoopRef.current = requestAnimationFrame(gameLoop)
    
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current)
      }
    }
  }, [gameLoop])

  // Detectar se é mobile (apenas no cliente)
  const [isMobile, setIsMobile] = useState(false)
  
  useEffect(() => {
    setIsMobile(window.innerWidth < 768)
  }, [])

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        width={canvasSize.width}
        height={canvasSize.height}
        className="bg-gray-800 max-w-full h-auto"
        style={{ imageRendering: 'pixelated' }}
      />
      
      {/* Controles touch para mobile */}
      {isMobile && (
        <div className="mt-4 grid grid-cols-3 gap-2 max-w-xs">
          {/* Botão turbo */}
          <button
            className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.turbo = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.turbo = false
            }}
            onMouseDown={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.turbo = true
            }}
            onMouseUp={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.turbo = false
            }}
          >
            🚀 Turbo
          </button>
          
          {/* Botão up */}
          <button
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.up = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.up = false
            }}
          >
            ↑
          </button>
          
          {/* Botão slow motion */}
          <button
            className="bg-purple-500 hover:bg-purple-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.slowMotion = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.slowMotion = false
            }}
          >
            ⏰ Slow
          </button>
          
          {/* Botão left */}
          <button
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.left = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.left = false
            }}
          >
            ←
          </button>
          
          {/* Botão down */}
          <button
            className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.down = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.down = false
            }}
          >
            ↓
          </button>
          
          {/* Botão right */}
          <button
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-4 rounded-lg text-sm"
            onTouchStart={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.right = true
            }}
            onTouchEnd={(e) => {
              e.preventDefault()
              const gameState = gameStateRef.current
              gameState.keys.right = false
            }}
          >
            →
          </button>
        </div>
      )}
    </div>
  )
}

export default GameCanvas

