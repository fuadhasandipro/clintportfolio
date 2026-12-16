import React from 'react';
import { Play, Pause, Volume2, RotateCcw } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export default function FloatingAudioButton({
  isPlaying,
  waitingForGesture,
  togglePlay,
  handleReset,
  currentTime,
  duration
}) {
  const { content } = useContent();
  const voiceLabel = content?.siteConfig?.voiceoverLabel || "Clint's Voice";
  const isEnded = duration > 0 && currentTime >= duration;

  return (
    <aside
      aria-label="Audio voiceover controls"
      className="fixed bottom-20 right-4 sm:bottom-6 sm:right-6 z-40 transition-all duration-300"
    >
      <button
        onClick={isEnded ? handleReset : togglePlay}
        className={`flex items-center gap-2.5 px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full shadow-2xl backdrop-blur-md transition-all duration-200 hover:scale-105 active:scale-95 group cursor-pointer ${
          isPlaying
            ? 'bg-[#1c1917]/95 hover:bg-black text-white border border-[#cda24f]/60 ring-4 ring-[#cda24f]/25'
            : waitingForGesture
            ? 'bg-[#1c1917]/95 hover:bg-black text-white border border-[#cda24f] ring-4 ring-[#cda24f]/40 animate-pulse'
            : 'bg-[#1c1917]/90 hover:bg-black text-white border border-stone-700/80 hover:border-[#cda24f]/50'
        }`}
        aria-label={
          isEnded
            ? "Replay Clint's voiceover"
            : isPlaying
            ? "Pause Clint's voiceover"
            : "Play Clint's voiceover"
        }
        title={isPlaying ? "Click to pause Clint's voice" : "Click to play Clint's voice"}
      >
        {/* Animated Soundwave Indicator when playing, or Volume icon when paused */}
        {isPlaying ? (
          <div className="flex items-center gap-0.5 h-3.5 px-0.5">
            {[50, 100, 40, 85, 60].map((h, i) => (
              <span
                key={i}
                className="w-0.5 rounded-full bg-[#cda24f] animate-pulse"
                style={{
                  height: `${h}%`,
                  animationDuration: '0.8s',
                  animationDelay: `${i * 120}ms`
                }}
              />
            ))}
          </div>
        ) : isEnded ? (
          <RotateCcw className="w-3.5 h-3.5 text-[#cda24f]" />
        ) : (
          <Volume2 className="w-3.5 h-3.5 text-[#cda24f]" />
        )}

        {/* Text Details */}
        <div className="text-left hidden xs:block sm:block pr-1 select-none">
          <span className="text-[10px] uppercase font-bold tracking-wider text-[#cda24f] block leading-none">
            {voiceLabel}
          </span>
          <span className="text-xs font-semibold text-stone-200 leading-tight block mt-0.5">
            {isEnded
              ? 'Replay'
              : isPlaying
              ? 'Pause Audio'
              : waitingForGesture
              ? 'Tap to Listen'
              : 'Play Audio'}
          </span>
        </div>

        {/* Action Icon Circle */}
        <div
          className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold shadow-sm transition-all ${
            isPlaying
              ? 'bg-[#cda24f] text-stone-950 group-hover:scale-110'
              : waitingForGesture
              ? 'bg-[#cda24f] text-stone-950 group-hover:scale-110'
              : 'bg-stone-800 text-stone-200 group-hover:bg-[#cda24f] group-hover:text-stone-950'
          }`}
        >
          {isEnded ? (
            <RotateCcw className="w-3.5 h-3.5" />
          ) : isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </div>
      </button>
    </aside>
  );
}
