import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Gamepad2, Music as MusicIcon } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-glitch-bg flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* CRT Effects */}
      <div className="crt-overlay" />
      <div className="scanline" />
      
      <motion.header 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="mb-12 text-center z-10"
      >
        <h1 className="text-4xl md:text-6xl font-pixel font-bold tracking-tighter mb-4 glitch-text" data-text="NEURAL_SNAKE_v2.0">
          NEURAL_SNAKE_v2.0
        </h1>
        <div className="flex items-center justify-center gap-4">
          <div className="h-[1px] w-12 bg-magenta" />
          <p className="text-cyan font-mono text-[10px] tracking-[0.5em] uppercase">
            ESTABLISHING_UPLINK...
          </p>
          <div className="h-[1px] w-12 bg-magenta" />
        </div>
      </motion.header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start z-10">
        {/* Left Sidebar - System Logs */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-3 hidden lg:flex flex-col gap-6"
        >
          <div className="p-4 bg-black border-2 border-cyan shadow-[4px_4px_0_var(--color-magenta)]">
            <div className="flex items-center gap-2 mb-4 text-magenta">
              <Gamepad2 size={14} />
              <h2 className="font-pixel text-[8px] tracking-widest uppercase">SYS_INPUTS</h2>
            </div>
            <div className="space-y-4 text-[10px] font-mono text-cyan/80">
              <p className="border-b border-cyan/20 pb-1 flex justify-between">
                <span>DIR_X:</span>
                <span className="text-magenta">ACTIVE</span>
              </p>
              <p className="border-b border-cyan/20 pb-1 flex justify-between">
                <span>DIR_Y:</span>
                <span className="text-magenta">ACTIVE</span>
              </p>
              <p className="border-b border-cyan/20 pb-1 flex justify-between">
                <span>INT_0:</span>
                <span className="text-magenta">READY</span>
              </p>
            </div>
          </div>

          <div className="p-4 bg-black border-2 border-magenta shadow-[4px_4px_0_var(--color-cyan)]">
            <div className="flex items-center gap-2 mb-4 text-cyan">
              <MusicIcon size={14} />
              <h2 className="font-pixel text-[8px] tracking-widest uppercase">AUDIO_FEED</h2>
            </div>
            <p className="text-[10px] font-mono text-magenta/80 leading-tight">
              DECODING_WAVEFORMS...
              <br />
              BITRATE::320KBPS
              <br />
              MODE::ENHANCED
            </p>
          </div>
        </motion.div>

        {/* Center - Core Process */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-6 flex justify-center"
        >
          <SnakeGame />
        </motion.div>

        {/* Right - Audio Interface */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-3 flex flex-col items-center lg:items-end gap-8"
        >
          <MusicPlayer />
          
          <div className="w-full max-w-[400px] p-2 border border-cyan/30 text-center">
            <p className="text-[8px] text-cyan font-mono animate-pulse">
              {`>> MEMORY_USAGE: ${Math.floor(Math.random() * 100)}%`}
            </p>
          </div>
        </motion.div>
      </main>

      <footer className="mt-16 text-magenta/40 text-[8px] font-pixel tracking-[0.2em] uppercase z-10">
        TERMINAL_ID: {Math.random().toString(36).substring(7).toUpperCase()} • SECURE_CONNECTION_ESTABLISHED
      </footer>
    </div>
  );
}
