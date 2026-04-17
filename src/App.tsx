/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import SnakeGame from './components/SnakeGame.tsx';
import MusicPlayer from './components/MusicPlayer.tsx';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-cyan-400 font-mono p-8 flex flex-col items-center gap-8">
      <h1 className="text-5xl font-bold tracking-tighter glitch text-cyan-400 uppercase">
        NEON RHYTHM SNAKE
      </h1>
      
      <div className="text-2xl font-mono text-fuchsia-500 border-2 border-fuchsia-500 p-2 shadow-[0_0_10px_fuchsia]">SCORE: [ {score} ]</div>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
        <SnakeGame setScore={setScore} />
        <MusicPlayer />
      </div>
    </div>
  );
}

