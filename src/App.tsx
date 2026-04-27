import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Music, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen h-screen w-full flex flex-col p-6 font-sans relative overflow-hidden bg-bento-bg text-slate-100">
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-fuchsia/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-cyan/20 blur-[120px] rounded-full" />
      </div>

      <header className="flex justify-between items-center mb-6 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent-fuchsia rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.5)]">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-accent-fuchsia to-accent-cyan translate-y-px">
            SYNTH-STRIKE <span className="opacity-50">V1.0</span>
          </h1>
        </div>
        <div className="flex gap-6 items-center">
          <div className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-mono">System: <span className="text-emerald-400">Optimal</span></div>
          <div className="h-4 w-px bg-slate-800"></div>
          <div className="text-[10px] tracking-[0.2em] text-slate-500 uppercase font-mono">Link: Active</div>
        </div>
      </header>

      <main className="grid grid-cols-12 grid-rows-6 gap-4 flex-grow relative z-10 overflow-hidden">
        {/* Music Player & Stats (Left) */}
        <div className="col-span-12 lg:col-span-3 row-span-6 flex flex-col gap-4 overflow-y-auto">
          <div className="bento-card bento-glow-fuchsia flex flex-col h-full lg:h-auto">
             <MusicPlayer />
          </div>
          
          <div className="bento-card flex flex-col justify-between flex-grow lg:flex-grow-0 lg:h-48">
            <div className="flex justify-between items-start">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Input Mapping</span>
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <div className="w-2 h-2 rounded-full bg-slate-700"></div>
              </div>
            </div>
            <div className="flex flex-col gap-2 mt-4 font-mono">
              <div className="text-[10px] text-white/90">WASD <span className="text-slate-500">— SLITHER</span></div>
              <div className="text-[10px] text-white/90">SPACE <span className="text-slate-500">— FREEZE</span></div>
              <div className="text-[10px] text-white/90">ESC <span className="text-slate-500">— SYSTEM</span></div>
            </div>
          </div>
        </div>

        {/* Game Area (Center) */}
        <div className="col-span-12 lg:col-span-6 row-span-6 bento-card bento-glow-cyan flex flex-col items-center justify-center relative overflow-hidden bg-slate-950/50">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03] select-none bg-[radial-gradient(#fff_1px,transparent_1px)] bg-[size:20px_20px]" />
          <SnakeGame />
        </div>

        {/* Sidebar Diagnostics (Right) */}
        <div className="col-span-12 lg:col-span-3 row-span-6 flex flex-col gap-4">
          <div className="bento-card row-span-2 flex flex-col justify-end h-40">
             <div className="flex items-end justify-between h-20 gap-1">
                <motion.div animate={{ height: ['20%', '60%', '40%'] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-full bg-accent-cyan/20 h-1/2" />
                <motion.div animate={{ height: ['40%', '80%', '50%'] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-full bg-accent-cyan/40 h-3/4" />
                <motion.div animate={{ height: ['60%', '100%', '70%'] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-full bg-accent-cyan/60 h-full" />
                <motion.div animate={{ height: ['30%', '70%', '40%'] }} transition={{ repeat: Infinity, duration: 2 }} className="w-full bg-accent-fuchsia/40 h-2/3" />
                <motion.div animate={{ height: ['50%', '90%', '60%'] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-full bg-accent-fuchsia h-5/6" />
             </div>
             <div className="mt-4 text-[10px] text-slate-500 uppercase tracking-[0.2em] font-mono">Spectrum Analyzer</div>
          </div>

          <div className="bento-card flex-grow flex flex-col">
            <h3 className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mb-4">Core Directives</h3>
            <ul className="space-y-4 text-[11px] font-mono">
              <li className="flex gap-3">
                <span className="text-accent-cyan shrink-0">01</span>
                <span className="text-slate-400">Expand the neural sequence.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-cyan shrink-0">02</span>
                <span className="text-slate-400">Avoid systemic collapses.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent-cyan shrink-0">03</span>
                <span className="text-slate-400">Sync with the audio stream.</span>
              </li>
            </ul>
          </div>

          <div className="p-2 flex items-center justify-between">
            <div className="text-[9px] text-slate-600 font-mono tracking-tighter uppercase">Buffer: 0x9f2a</div>
            <div className="text-[9px] text-slate-600 font-mono tracking-tighter uppercase">Proto: Active</div>
          </div>
        </div>
      </main>
      
      {/* CRT Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.02] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
    </div>
  );
}
