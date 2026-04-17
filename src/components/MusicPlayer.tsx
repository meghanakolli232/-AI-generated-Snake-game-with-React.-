import {useState} from 'react';
import {Play, Pause, SkipForward, SkipBack, Music} from 'lucide-react';

const tracks = [
  {id: 1, title: 'Neon Pulse', artist: 'AI Synthwave'},
  {id: 2, title: 'Cyber Drift', artist: 'Digital Echo'},
  {id: 3, title: 'Midnight City', artist: 'Neon Nights'},
];

export default function MusicPlayer() {
  const [currentTrack, setCurrentTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="border border-fuchsia-500 shadow-[0_0_10px_fuchsia] bg-black p-6 rounded-none w-full max-w-sm text-cyan-400 font-mono">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-16 h-16 bg-black flex items-center justify-center border-2 border-cyan-500 shadow-[0_0_10px_cyan]">
          <Music className="text-cyan-500" />
        </div>
        <div>
          <h3 className="glitch text-lg font-bold text-white uppercase">{tracks[currentTrack].title}</h3>
          <p className="text-sm text-fuchsia-400 uppercase">{tracks[currentTrack].artist}</p>
        </div>
      </div>
      
      <div className="flex justify-between items-center bg-black border-t border-fuchsia-500 pt-4">
        <button onClick={() => setCurrentTrack(prev => (prev - 1 + tracks.length) % tracks.length)} className="text-fuchsia-500 hover:text-white"><SkipBack /></button>
        <button onClick={() => setIsPlaying(!isPlaying)} className="w-12 h-12 flex items-center justify-center border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black transition">
          {isPlaying ? <Pause /> : <Play className="ml-1" />}
        </button>
        <button onClick={() => setCurrentTrack(prev => (prev + 1) % tracks.length)} className="text-fuchsia-500 hover:text-white"><SkipForward /></button>
      </div>
    </div>
  );
}
