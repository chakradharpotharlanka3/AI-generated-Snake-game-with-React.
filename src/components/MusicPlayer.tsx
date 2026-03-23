import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music } from 'lucide-react';

const TRACKS = [
  {
    id: 1,
    title: "Cybernetic Pulse",
    artist: "AI Generator Alpha",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    duration: "6:12"
  },
  {
    id: 2,
    title: "Neon Overdrive",
    artist: "Neural Network Beta",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    duration: "7:05"
  },
  {
    id: 3,
    title: "Synthwave Dreams",
    artist: "Deep Learning Gamma",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    duration: "5:44"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log("Audio play prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
      setProgress(percentage * 100);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-gray-900/90 border border-fuchsia-500/30 rounded-2xl p-6 shadow-[0_0_30px_rgba(217,70,239,0.15)] backdrop-blur-md">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-fuchsia-600 to-cyan-600 flex items-center justify-center shadow-[0_0_15px_rgba(217,70,239,0.4)]">
          <Music className="text-white" size={28} />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-fuchsia-300 font-bold text-lg truncate drop-shadow-[0_0_5px_rgba(217,70,239,0.5)]">
            {currentTrack.title}
          </h3>
          <p className="text-cyan-400/70 text-sm truncate">{currentTrack.artist}</p>
        </div>
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="text-gray-400 hover:text-cyan-400 transition-colors"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* Progress Bar */}
      <div 
        className="h-2 bg-gray-800 rounded-full mb-6 cursor-pointer overflow-hidden group"
        onClick={handleProgressClick}
      >
        <div 
          className="h-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 relative group-hover:shadow-[0_0_10px_rgba(6,182,212,0.8)] transition-all duration-100"
          style={{ width: `${progress}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow-[0_0_5px_white]" />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-6">
        <button 
          onClick={prevTrack}
          className="text-gray-400 hover:text-cyan-400 transition-colors hover:shadow-[0_0_10px_rgba(6,182,212,0.5)] rounded-full p-2"
        >
          <SkipBack size={24} fill="currentColor" />
        </button>
        
        <button 
          onClick={togglePlay}
          className="w-14 h-14 flex items-center justify-center bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 rounded-full hover:bg-cyan-500/40 hover:shadow-[0_0_20px_rgba(6,182,212,0.6)] transition-all"
        >
          {isPlaying ? (
            <Pause size={28} fill="currentColor" />
          ) : (
            <Play size={28} fill="currentColor" className="ml-1" />
          )}
        </button>
        
        <button 
          onClick={nextTrack}
          className="text-gray-400 hover:text-cyan-400 transition-colors hover:shadow-[0_0_10px_rgba(6,182,212,0.5)] rounded-full p-2"
        >
          <SkipForward size={24} fill="currentColor" />
        </button>
      </div>
      
      {/* Track List Mini */}
      <div className="mt-6 pt-4 border-t border-gray-800">
        <p className="text-xs text-gray-500 uppercase tracking-wider mb-2 font-semibold">Up Next</p>
        <div className="space-y-2">
          {TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              onClick={() => {
                setCurrentTrackIndex(idx);
                setIsPlaying(true);
              }}
              className={`flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                idx === currentTrackIndex 
                  ? 'bg-fuchsia-500/10 border border-fuchsia-500/20' 
                  : 'hover:bg-gray-800/50'
              }`}
            >
              <div className="flex items-center gap-3 truncate">
                <span className={`text-xs ${idx === currentTrackIndex ? 'text-fuchsia-400' : 'text-gray-600'}`}>
                  0{idx + 1}
                </span>
                <span className={`text-sm truncate ${idx === currentTrackIndex ? 'text-gray-200' : 'text-gray-400'}`}>
                  {track.title}
                </span>
              </div>
              {idx === currentTrackIndex && isPlaying && (
                <div className="flex gap-1 h-3 items-end">
                  <div className="w-1 bg-cyan-400 animate-[bounce_1s_infinite] h-full" />
                  <div className="w-1 bg-cyan-400 animate-[bounce_1.2s_infinite] h-2/3" />
                  <div className="w-1 bg-cyan-400 animate-[bounce_0.8s_infinite] h-full" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
