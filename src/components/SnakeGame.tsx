import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

interface Point {
  x: number;
  y: number;
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Check if food is on snake
      const onSnake = currentSnake.some(p => p.x === newFood.x && p.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood({ x: 5, y: 5 });
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setGameStarted(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (!gameOver && gameStarted) setIsPaused(prev => !prev);
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, gameOver, gameStarted]);

  useEffect(() => {
    if (gameOver || isPaused || !gameStarted) return;

    const interval = setInterval(() => {
      moveSnake();
    }, Math.max(100, BASE_SPEED - Math.floor(score / 5) * 5));

    return () => clearInterval(interval);
  }, [snake, direction, gameOver, isPaused, gameStarted, score]);

  const moveSnake = () => {
    const newHead = {
      x: (snake[0].x + direction.x + GRID_SIZE) % GRID_SIZE,
      y: (snake[0].y + direction.y + GRID_SIZE) % GRID_SIZE,
    };

    // Check collision with self
    if (snake.some(p => p.x === newHead.x && p.y === newHead.y)) {
      setGameOver(true);
      return;
    }

    const newSnake = [newHead, ...snake];

    // Check if food eaten
    if (newHead.x === food.x && newHead.y === food.y) {
      setScore(s => s + 10);
      setFood(generateFood(newSnake));
    } else {
      newSnake.pop();
    }

    setSnake(newSnake);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#020617';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Subtle)
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * size, 0);
      ctx.lineTo(i * size, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * size);
      ctx.lineTo(canvas.width, i * size);
      ctx.stroke();
    }

    // Draw Snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = isHead ? '#22d3ee' : '#22d3ee88';
      ctx.shadowBlur = isHead ? 15 : 0;
      ctx.shadowColor = '#22d3ee';
      
      const padding = isHead ? 2 : 4;
      ctx.beginPath();
      ctx.roundRect(
        segment.x * size + padding,
        segment.y * size + padding,
        size - padding * 2,
        size - padding * 2,
        isHead ? 4 : 2
      );
      ctx.fill();
    });

    // Draw Food
    ctx.fillStyle = '#f43f5e';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#f43f5e';
    ctx.beginPath();
    ctx.arc(
      food.x * size + size / 2,
      food.y * size + size / 2,
      size / 2 - 4,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Reset shadow for next frame
    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-6 w-full">
      <div className="flex justify-between w-full max-w-[400px] items-center px-4">
        <div className="flex items-center gap-2">
          <Trophy className="text-accent-cyan w-5 h-5" />
          <span className="font-mono text-xl font-bold text-accent-cyan tracking-wider">{score}</span>
        </div>
        <div className="flex gap-3">
           {gameStarted && !gameOver && (
             <button 
                onClick={() => setIsPaused(!isPaused)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
             >
               {isPaused ? <Play className="w-4 h-4 text-accent-cyan" /> : <Pause className="w-4 h-4 text-accent-cyan" />}
             </button>
           )}
           <button 
             onClick={resetGame}
             className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
           >
             <RefreshCw className="w-4 h-4 text-accent-rose" />
           </button>
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -inset-4 bg-accent-cyan/10 rounded-2xl blur-2xl transition-opacity group-hover:opacity-100 opacity-50"></div>
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-slate-950 rounded-xl border border-slate-800 shadow-2xl"
          style={{ width: 'min(75vw, 380px)', height: 'min(75vw, 380px)' }}
        />

        <AnimatePresence>
          {!gameStarted && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 rounded-xl backdrop-blur-sm"
            >
              <h2 className="text-4xl font-black mb-6 tracking-tighter text-gradient-bento uppercase">SYNTH STRIKE</h2>
              <button 
                onClick={resetGame}
                className="px-8 py-3 bg-accent-cyan text-black font-black rounded-lg hover:scale-105 transition-transform shadow-[0_0_20px_rgba(34,211,238,0.4)] uppercase text-xs tracking-widest"
              >
                Engage Data Stream
              </button>
            </motion.div>
          )}

          {gameOver && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/95 rounded-xl backdrop-blur-lg border border-accent-rose/30"
            >
              <h2 className="text-4xl font-black text-accent-rose mb-2 tracking-tighter italic uppercase transform -skew-x-12">SYSTEM FAILURE</h2>
              <p className="font-mono text-white/50 text-xs mb-8 uppercase tracking-widest leading-loose">Sequence Terminated at {score} pts</p>
              <button 
                onClick={resetGame}
                className="px-8 py-3 bg-white text-black font-black rounded-lg hover:scale-105 transition-transform uppercase text-xs tracking-widest"
              >
                Re-Initialize
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="flex gap-8 text-[9px] font-mono uppercase tracking-[0.2em] text-slate-500">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-sm bg-accent-cyan"></div>
          <span>Vector</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-sm bg-accent-cyan opacity-40"></div>
          <span>Tail</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent-rose shadow-[0_0_8px_#f43f5e]"></div>
          <span>Node</span>
        </div>
      </div>
    </div>
  );
}
