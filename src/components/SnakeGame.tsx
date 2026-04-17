import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Trophy, RotateCcw, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, GameStatus } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    const saved = localStorage.getItem('snake-high-score');
    return saved ? parseInt(saved, 10) : 0;
  });
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const directionRef = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isColliding = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isColliding) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setStatus(GameStatus.PLAYING);
  };

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = {
        x: (head.x + directionRef.current.x + GRID_SIZE) % GRID_SIZE,
        y: (head.y + directionRef.current.y + GRID_SIZE) % GRID_SIZE,
      };

      // Collision check with self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setStatus(GameStatus.GAME_OVER);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Food check
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [food, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Update directionRef when state direction changes to avoid closure issues in moveSnake
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (status !== GameStatus.PLAYING) return;

    const gameLoop = (time: number) => {
      const deltaTime = time - lastTimeRef.current;
      const speed = Math.max(50, 150 - Math.floor(score / 50) * 10); // Speed up as score increases

      if (deltaTime > speed) {
        moveSnake();
        lastTimeRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [status, moveSnake, score]);

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('snake-high-score', score.toString());
    }
  }, [score, highScore]);

  return (
    <div className="flex flex-col items-center gap-6">
      {/* HUD */}
      <div className="flex justify-between w-full max-w-[400px] font-mono p-4 glass-panel rounded-2xl neon-border-cyan">
        <div className="flex flex-col">
          <span className="text-white/50 text-[10px] uppercase tracking-widest">Score</span>
          <span className="text-2xl font-bold neon-text-cyan">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-white/50 text-[10px] uppercase tracking-widest flex items-center gap-1">
            <Trophy size={10} /> High Score
          </span>
          <span className="text-2xl font-bold text-white/90">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      {/* Game Board */}
      <div className="relative glass-panel p-2 rounded-xl neon-glow-cyan overflow-hidden">
        <div 
          className="grid gap-[1px] bg-white/5"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 20px)` 
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(s => s.x === x && s.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-5 h-5 transition-all duration-200 ${
                  isHead ? 'bg-neon-cyan shadow-[0_0_15px_#00f3ff] rounded-sm z-10' : 
                  isSnake ? 'bg-neon-cyan/40 scale-[0.8]' : 
                  isFood ? 'bg-neon-pink shadow-[0_0_15px_#ff00ff] rounded-full animate-pulse' : 
                  ''
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {status === GameStatus.IDLE && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-black/80 flex flex-col items-center justify-center backdrop-blur-sm"
            >
              <h1 className="text-5xl font-black neon-text-cyan mb-8 tracking-tighter italic">NEON SNAKE</h1>
              <button 
                onClick={resetGame}
                className="group flex flex-col items-center gap-4 text-white hover:text-neon-cyan transition-colors"
              >
                <div className="w-16 h-16 rounded-full border-2 border-white/20 group-hover:border-neon-cyan flex items-center justify-center bg-white/5 group-hover:bg-neon-cyan/10 transition-all">
                  <Play fill="currentColor" size={32} className="ml-1" />
                </div>
                <span className="font-mono text-sm tracking-widest uppercase">Start Mission</span>
              </button>
            </motion.div>
          )}

          {status === GameStatus.GAME_OVER && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-20 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md px-8 text-center"
            >
              <h2 className="text-4xl font-bold text-red-500 mb-2 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">GAME OVER</h2>
              <p className="text-white/60 mb-8 font-mono">CRITICAL ENGINE FAILURE</p>
              
              <div className="mb-10 text-white/90">
                <p className="text-sm uppercase tracking-widest text-white/40 mb-1">Final Score</p>
                <p className="text-5xl font-mono font-bold neon-text-cyan">{score.toString().padStart(4, '0')}</p>
              </div>

              <button 
                onClick={resetGame}
                className="flex items-center gap-2 bg-neon-cyan text-black px-8 py-3 rounded-full font-bold uppercase tracking-tighter hover:scale-105 active:scale-95 transition-all shadow-[0_0_20px_#00f3ff]"
              >
                <RotateCcw size={18} /> Reboot System
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Controls Help */}
      <div className="flex gap-4 font-mono text-[10px] text-white/30 uppercase tracking-widest">
        <span className="flex items-center gap-1"><kbd className="bg-white/5 px-2 py-1 rounded">ARROWS</kbd> NAVIGATE</span>
        <span className="flex items-center gap-1"><kbd className="bg-white/5 px-2 py-1 rounded">ESC</kbd> PAUSE</span>
      </div>
    </div>
  );
}
