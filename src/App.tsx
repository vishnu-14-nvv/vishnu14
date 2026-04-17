/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Music as MusicIcon, Gamepad2, Zap, Radio } from 'lucide-react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Cyber Drift',
    artist: 'AI Synth Project',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400'
  },
  {
    id: '2',
    title: 'Neon Horizon',
    artist: 'Digital Dreamer',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400'
  },
  {
    id: '3',
    title: 'Data Stream',
    artist: 'Vapor Core',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/vapor/400/400'
  }
];

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#050505] overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-cyan/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-pink/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-neon-purple/5 blur-[150px] rounded-full" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex flex-col md:flex-row h-screen p-4 md:p-8 gap-8 overflow-y-auto md:overflow-hidden items-center md:items-stretch">
        
        {/* Left Section: Info & Tech Style */}
        <div className="hidden lg:flex flex-col justify-between w-64 shrink-0 py-8">
          <div className="space-y-8">
            <div className="flex items-center gap-3 text-neon-cyan drop-shadow-[0_0_8px_#00f3ff]">
              <Zap size={32} strokeWidth={3} />
              <h1 className="text-2xl font-black italic tracking-tighter leading-none">SYS.REMIX</h1>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-white/40 font-mono text-xs uppercase tracking-[0.2em]">
                <Radio size={12} className="animate-pulse text-neon-pink" /> Live Feed
              </div>
              <p className="text-white/60 text-xs leading-relaxed font-mono">
                System online. Audio protocols stabilized. Neural interface active.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="p-4 glass-panel border-l-4 border-l-neon-cyan rounded-r-lg space-y-2">
              <span className="text-[10px] text-neon-cyan uppercase tracking-widest block">Connection</span>
              <span className="text-sm font-bold block">ENC-SECURE // 99.8%</span>
            </div>
            <div className="p-4 glass-panel border-l-4 border-l-neon-pink rounded-r-lg space-y-2">
              <span className="text-[10px] text-neon-pink uppercase tracking-widest block">Environment</span>
              <span className="text-sm font-bold block">VAPOR-DYNAMICS</span>
            </div>
          </div>
        </div>

        {/* Center Section: Game */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-[600px] w-full max-w-2xl mx-auto">
          <div className="flex items-center gap-2 mb-6 text-white/20 uppercase tracking-[0.4em] font-mono text-[10px] sm:text-xs">
            <Gamepad2 size={16} /> Central Game Matrix
          </div>
          <SnakeGame />
        </div>

        {/* Right Section: Music Player */}
        <div className="w-full md:w-auto md:min-w-[400px] flex flex-col items-center md:items-end justify-center md:justify-end pb-8">
          <div className="flex items-center gap-2 mb-6 text-white/20 uppercase tracking-[0.4em] font-mono text-[10px] sm:text-xs md:text-right w-full justify-center md:justify-end">
             Audio Processing Unit <MusicIcon size={16} />
          </div>
          <MusicPlayer tracks={DUMMY_TRACKS} />
          
          <div className="mt-8 hidden lg:block w-full max-w-md">
            <div className="flex justify-between items-center px-4 py-2 border-b border-white/5">
              <span className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Upcoming Signals</span>
              <div className="flex gap-1">
                <div className="w-1 h-1 bg-neon-cyan rounded-full animate-ping" />
                <div className="w-1 h-1 bg-neon-pink rounded-full animate-ping [animation-delay:0.2s]" />
              </div>
            </div>
            <div className="space-y-1 mt-2">
              {DUMMY_TRACKS.map((t, i) => (
                <div key={t.id} className="group flex items-center justify-between p-3 hover:bg-white/5 transition-colors cursor-pointer rounded-lg">
                  <span className="font-mono text-[10px] text-white/20">0{i+1}</span>
                  <span className="flex-1 px-4 text-xs font-medium text-white/60 group-hover:text-neon-pink transition-colors">{t.title}</span>
                  <span className="text-[10px] font-mono text-white/20 uppercase tracking-wider">{t.artist}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Overlays */}
      <div className="fixed inset-0 pointer-events-none border-[12px] border-black z-50 rounded-[40px] opacity-20" />
      <div className="fixed inset-0 pointer-events-none bg-radial-gradient(circle at 50% 50%, transparent 60%, rgba(0,0,0,0.4) 100%) z-40" />
      
      {/* Scanline Effect */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] animate-scanline z-50 bg-[linear-gradient(to_bottom,transparent_50%,#fff_50%)] bg-[length:100%_4px]" />
    </div>
  );
}

