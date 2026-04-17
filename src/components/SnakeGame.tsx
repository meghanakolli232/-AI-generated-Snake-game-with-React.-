import {useState, useEffect, useCallback, useRef, SetStateAction, Dispatch} from 'react';
import {motion} from 'motion/react';

const GRID_SIZE = 20;
const CELL_SIZE = 20;

export default function SnakeGame({setScore}: {setScore: Dispatch<SetStateAction<number>>}) {
  const [snake, setSnake] = useState([{x: 10, y: 10}]);
  const [food, setFood] = useState({x: 5, y: 5});
  const [direction, setDirection] = useState({x: 0, y: -1});
  const [gameOver, setGameOver] = useState(false);
  const gameLoopRef = useRef<number>();

  const resetGame = useCallback(() => {
    setSnake([{x: 10, y: 10}]);
    setFood({x: 5, y: 5});
    setDirection({x: 0, y: -1});
    setGameOver(false);
    setScore(0);
  }, [setScore]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch(e.key) {
        case 'ArrowUp': setDirection({x: 0, y: -1}); break;
        case 'ArrowDown': setDirection({x: 0, y: 1}); break;
        case 'ArrowLeft': setDirection({x: -1, y: 0}); break;
        case 'ArrowRight': setDirection({x: 1, y: 0}); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (gameOver) return;
    
    const gameLoop = setInterval(() => {
      setSnake(prev => {
        const newSnake = [...prev];
        const head = {...newSnake[0]};
        head.x += direction.x;
        head.y += direction.y;

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || newSnake.some(s => s.x === head.x && s.y === head.y)) {
          setGameOver(true);
          return prev;
        }

        newSnake.unshift(head);
        if (head.x === food.x && head.y === food.y) {
          setFood({x: Math.floor(Math.random() * GRID_SIZE), y: Math.floor(Math.random() * GRID_SIZE)});
          setScore(s => s + 10);
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    }, 150);

    return () => clearInterval(gameLoop);
  }, [direction, food, gameOver, setScore]);

  return (
          <div className="relative border-2 border-fuchsia-500 shadow-[0_0_15px_fuchsia] bg-black p-1" style={{width: GRID_SIZE * CELL_SIZE + 8, height: GRID_SIZE * CELL_SIZE + 8}}>
      {snake.map((s, i) => (
        <div key={i} className="absolute bg-cyan-400" style={{left: s.x * CELL_SIZE + 4, top: s.y * CELL_SIZE + 4, width: CELL_SIZE - 2, height: CELL_SIZE - 2}} />
      ))}
      <div className="absolute bg-fuchsia-500 shadow-[0_0_10px_fuchsia]" style={{left: food.x * CELL_SIZE + 4, top: food.y * CELL_SIZE + 4, width: CELL_SIZE - 2, height: CELL_SIZE - 2}} />
      
      {gameOver && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/80 flex-col gap-4">
          <h2 className="glitch text-fuchsia-500 text-3xl font-bold uppercase">ERR: GAME_OVER</h2>
          <button onClick={resetGame} className="px-4 py-2 border-2 border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-500 hover:text-black font-mono transition">TRY_AGAIN</button>
        </div>
      )}
    </div>
  );
}
