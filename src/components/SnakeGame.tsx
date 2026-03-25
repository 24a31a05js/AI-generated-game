import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Point, Direction } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Direction = 'UP';
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Direction>(INITIAL_DIRECTION);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setFood(generateFood(INITIAL_SNAKE));
    setDirection(INITIAL_DIRECTION);
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check collisions
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE ||
        prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)
      ) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (!gameOver && !isPaused) {
      gameLoopRef.current = setInterval(moveSnake, INITIAL_SPEED);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [moveSnake, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex justify-between w-full max-w-[400px] font-pixel text-[10px]">
        <div className="text-cyan glitch-text" data-text={`SCORE:${score}`}>SCORE:{score}</div>
        <div className={`text-magenta glitch-text`} data-text={gameOver ? 'SYSTEM_FAILURE' : isPaused ? 'HALTED' : 'EXECUTING'}>
          {gameOver ? 'SYSTEM_FAILURE' : isPaused ? 'HALTED' : 'EXECUTING'}
        </div>
      </div>

      <div 
        className="relative bg-black pixel-border overflow-hidden"
        style={{ 
          width: GRID_SIZE * 20, 
          height: GRID_SIZE * 20,
          display: 'grid',
          gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`
        }}
      >
        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className={`absolute w-[18px] h-[18px] ${i === 0 ? 'bg-cyan' : 'bg-cyan/40'}`}
            style={{
              left: segment.x * 20 + 1,
              top: segment.y * 20 + 1,
              boxShadow: i === 0 ? '0 0 10px var(--color-cyan)' : 'none'
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute w-[16px] h-[16px] bg-magenta animate-pulse"
          style={{
            left: food.x * 20 + 2,
            top: food.y * 20 + 2,
            boxShadow: '0 0 15px var(--color-magenta)'
          }}
        />

        {/* Overlay */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-6 z-10 p-4 text-center">
            {gameOver ? (
              <>
                <h2 className="text-2xl font-pixel text-magenta glitch-text" data-text="FATAL_ERROR">FATAL_ERROR</h2>
                <p className="font-mono text-xs text-cyan">CORE_CORRUPTION_DETECTED</p>
                <button 
                  onClick={resetGame}
                  className="pixel-button"
                >
                  REBOOT_SYSTEM
                </button>
              </>
            ) : (
              <>
                <h2 className="text-2xl font-pixel text-cyan glitch-text" data-text="SYSTEM_HALTED">SYSTEM_HALTED</h2>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="pixel-button"
                >
                  RESUME_PROCESS
                </button>
                <p className="text-[8px] text-magenta font-pixel mt-4">INPUT_REQUIRED: [SPACE]</p>
              </>
            )}
          </div>
        )}
      </div>

      <div className="text-magenta text-[8px] font-pixel tracking-tighter">
        [ARROWS]:DIR_CONTROL • [SPACE]:INTERRUPT
      </div>
    </div>
  );
}
