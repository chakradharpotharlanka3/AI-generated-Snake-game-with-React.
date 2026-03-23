import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Headphones } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden selection:bg-cyan-500/30">
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header */}
        <header className="w-full p-6 flex items-center justify-between border-b border-gray-800/50 bg-black/40 backdrop-blur-md">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-cyan-500 to-fuchsia-500 rounded-lg shadow-[0_0_15px_rgba(6,182,212,0.5)]">
              <Gamepad2 className="text-white" size={28} />
            </div>
            <h1 className="text-3xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-fuchsia-500 drop-shadow-[0_0_10px_rgba(217,70,239,0.3)]">
              NEON<span className="text-white font-light">SNAKE</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-4 px-6 py-2 bg-gray-900/80 border border-cyan-500/30 rounded-full shadow-[0_0_15px_rgba(6,182,212,0.2)] backdrop-blur-sm">
            <span className="text-gray-400 uppercase text-xs font-bold tracking-widest">Score</span>
            <span 
              className="text-4xl font-digital text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] glitch-text"
              data-text={score.toString().padStart(4, '0')}
            >
              {score.toString().padStart(4, '0')}
            </span>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-8 p-4 lg:p-8">
          
          {/* Game Section */}
          <div className="flex-1 w-full flex items-center justify-center order-1 lg:order-none">
            <SnakeGame onScoreUpdate={setScore} />
          </div>

          {/* Music Player Section */}
          <div className="w-full lg:w-[400px] flex-shrink-0 order-2 lg:order-none">
            <div className="flex items-center gap-2 mb-4 px-2">
              <Headphones className="text-fuchsia-400" size={20} />
              <h2 className="text-lg font-bold text-gray-200 tracking-wide uppercase">Soundtrack</h2>
            </div>
            <MusicPlayer />
          </div>

        </main>

        {/* Footer */}
        <footer className="p-4 text-center text-gray-600 text-sm border-t border-gray-900/50">
          <p>Use arrow keys to play. Turn up the volume for the full experience.</p>
        </footer>
      </div>
    </div>
  );
}
