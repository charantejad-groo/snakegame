import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: 'Neon Nights',
    artist: 'AI Generation Alpha',
    duration: '02:45',
    color: 'accent-fuchsia',
    url: 'https://cdn.pixabay.com/audio/2022/01/21/audio_31718350dc.mp3'
  },
  {
    id: 2,
    title: 'Cyber Slither',
    artist: 'Digital Echo',
    duration: '03:12',
    color: 'accent-cyan',
    url: 'https://cdn.pixabay.com/audio/2023/06/13/audio_8b8ef426e9.mp3'
  },
  {
    id: 3,
    title: 'Synth Dreams',
    artist: 'Retro Future',
    duration: '02:58',
    color: 'accent-fuchsia',
    url: 'https://cdn.pixabay.com/audio/2022/01/18/audio_24a4a58402.mp3'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateProgress = () => {
      const p = (audio.currentTime / audio.duration) * 100;
      setProgress(isNaN(p) ? 0 : p);
    };

    const handleEnded = () => {
      skipForward();
    };

    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', handleEnded);
    return () => {
      audio.removeEventListener('timeupdate', updateProgress);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const selectTrack = (index: number) => {
    setCurrentTrackIndex(index);
    setIsPlaying(true);
    setShowPlaylist(false);
  };

  return (
    <div className="w-full flex flex-col gap-5">
      <audio ref={audioRef} src={currentTrack.url} />
      
      {/* Player Display */}
      <div className="relative w-full aspect-square rounded-xl overflow-hidden border border-slate-800 bg-slate-950">
        <div className={`absolute inset-0 bg-gradient-to-br ${currentTrack.id === 1 ? 'from-fuchsia-900' : currentTrack.id === 2 ? 'from-cyan-900' : 'from-indigo-900'} to-slate-950 opacity-40`}></div>
        <div className="absolute inset-0 flex items-center justify-center">
           <motion.div 
              animate={{ scale: isPlaying ? [1, 1.1, 1] : 1 }}
              transition={{ repeat: Infinity, duration: 2 }}
              className={`w-32 h-32 border-2 ${currentTrack.id === 2 ? 'border-accent-cyan/20' : 'border-accent-fuchsia/20'} rounded-full`} 
           />
           <div className={`absolute w-20 h-20 border ${currentTrack.id === 2 ? 'border-accent-cyan/40' : 'border-accent-fuchsia/40'} rounded-full flex items-center justify-center bg-slate-900/50 backdrop-blur-sm`}>
             <Music className={`w-8 h-8 ${currentTrack.id === 2 ? 'text-accent-cyan' : 'text-accent-fuchsia'}`} />
           </div>
        </div>
        <div className="absolute bottom-4 left-4 flex flex-col">
          <span className="px-2 py-0.5 bg-black/60 text-[8px] rounded uppercase tracking-[0.2em] border border-white/5 w-fit mb-2">Live Flux</span>
          <h2 className="text-xl font-black text-white leading-tight tracking-tight uppercase tracking-tighter transform -skew-x-6">{currentTrack.title}</h2>
          <p className={`${currentTrack.id === 2 ? 'text-accent-cyan' : 'text-accent-fuchsia'} text-[10px] font-mono uppercase tracking-widest mt-1`}>{currentTrack.artist}</p>
        </div>
      </div>

      {/* Controls Container */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
           <button onClick={skipBack} className="p-2 text-slate-500 hover:text-white transition-colors">
              <SkipBack className="w-5 h-5 fill-current" />
           </button>
           <button 
              onClick={togglePlay}
              className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:scale-110 transition-transform"
           >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current translate-x-0.5" />}
           </button>
           <button onClick={skipForward} className="p-2 text-slate-500 hover:text-white transition-colors">
              <SkipForward className="w-5 h-5 fill-current" />
           </button>
        </div>

        {/* Progress */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[9px] text-slate-500 uppercase tracking-widest font-mono">
            <span>Progress</span>
            <span>{currentTrack.duration}</span>
          </div>
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
            <motion.div 
               animate={{ width: `${progress}%` }}
               className={`h-full ${currentTrack.id === 2 ? 'bg-accent-cyan shadow-[0_0_8px_#22d3ee]' : 'bg-accent-fuchsia shadow-[0_0_8px_#d946ef]'}`} 
            />
          </div>
        </div>
      </div>

      {/* Playlist List (Bento Style) */}
      <div className="space-y-2 mt-2">
        <h3 className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Next Sequence</h3>
        {TRACKS.map((track, idx) => (
          <button
            key={track.id}
            onClick={() => selectTrack(idx)}
            className={`w-full flex items-center gap-3 p-2 rounded-lg border transition-all ${
              currentTrackIndex === idx 
                ? 'bg-slate-800/50 border-slate-700 shadow-inner' 
                : 'bg-white/0 border-transparent hover:bg-white/5'
            }`}
          >
            <div className={`w-8 h-8 rounded flex items-center justify-center text-[10px] font-bold ${
              currentTrackIndex === idx ? 'bg-accent-cyan/10 text-accent-cyan' : 'bg-slate-800 text-slate-500'
            }`}>
              0{track.id}
            </div>
            <div className="flex-grow text-left overflow-hidden">
              <div className={`text-xs font-bold leading-none truncate ${currentTrackIndex === idx ? 'text-white' : 'text-slate-400'}`}>
                {track.title}
              </div>
              <div className="text-[9px] text-slate-500 truncate uppercase mt-1 font-mono tracking-tighter">
                {track.artist}
              </div>
            </div>
            <div className="text-[9px] text-slate-600 font-mono">{track.duration}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
