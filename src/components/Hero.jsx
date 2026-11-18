import React, { useState, useRef, useEffect } from 'react';
import { Volume2, Play, Pause, RotateCcw, Sparkles, ArrowDown } from 'lucide-react';
import { siteConfig } from '../data/content';

export default function Hero({ onOpenCard: _onOpenCard }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 18);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration) {
        setAudioProgress((audio.currentTime / audio.duration) * 100);
      }
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setAudioProgress(0);
      setCurrentTime(0);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((err) => {
        console.warn('Audio play prevented:', err);
        // Fallback to speech synthesis if audio file playback is blocked
        if ('speechSynthesis' in window) {
          const utter = new SpeechSynthesisUtterance(
            "The Revolution in Black Haircare is here. One Treatment, and Black Women, Your Hair will never be the same again. Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, Abaco Neem Oil, and multiple vitamins."
          );
          utter.rate = 0.95;
          utter.pitch = 0.95;
          window.speechSynthesis.speak(utter);
          setIsPlaying(true);
          utter.onend = () => setIsPlaying(false);
        }
      });
    }
  };

  const handleReset = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <section className="relative pt-36 pb-16 md:pt-44 md:pb-24 bg-[#faf9f6] text-[#1c1917] border-b border-stone-200 overflow-hidden">
      
      {/* Hidden Audio Element for Pre-Recorded Studio Voice */}
      <audio 
        ref={audioRef} 
        src="/media/tagline-voice.mp3" 
        preload="metadata"
      />

      {/* Decorative Subtle Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#c99738]/5 rounded-full blur-3xl pointer-events-none -z-0"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#991b1b]/5 rounded-full blur-3xl pointer-events-none -z-0"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Container */}
        <div className="max-w-4xl mx-auto text-center space-y-8">
          
          {/* Tagline Kicker from Handwritten Note */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-stone-100 border border-stone-300 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#c99738]" />
            <span className="font-serif italic text-sm md:text-base font-semibold tracking-wide text-stone-800">
              The Revolution in Black Haircare is here
            </span>
          </div>

          {/* Main Tagline: Handwritten & Changes.txt Exact Phrasing */}
          <div className="space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.15] text-[#1c1917]">
              <span className="font-black text-[#991b1b] underline decoration-[#991b1b]/20 underline-offset-4">
                "One Treatment"
              </span>{' '}
              <span className="text-[#c99738] font-bold">+</span>{' '}
              <br className="hidden sm:inline" />
              <span className="font-bold underline decoration-[#c99738] decoration-4 underline-offset-8">
                Black Women
              </span>
              ,{' '}
              <span className="font-bold text-stone-900">
                Your Hair
              </span>{' '}
              <span className="font-normal text-stone-700 italic">
                will never be the same again.
              </span>
            </h1>
          </div>

          {/* Voiceover / Audio Bar Component - Clint's Explicit Requirement */}
          <div className="max-w-2xl mx-auto bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-stone-200">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              
              {/* Play / Pause & Title */}
              <div className="flex items-center gap-3.5 w-full sm:w-auto">
                <button
                  onClick={togglePlay}
                  className={`w-12 h-12 rounded-full flex items-center justify-center transition-all shadow-md shrink-0 ${
                    isPlaying 
                      ? 'bg-[#991b1b] text-white ring-4 ring-[#991b1b]/20 scale-105' 
                      : 'bg-[#1c1917] hover:bg-[#991b1b] text-white hover:scale-105'
                  }`}
                  aria-label={isPlaying ? 'Pause Clint voiceover' : 'Play Clint voiceover'}
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                  ) : (
                    <Play className="w-5 h-5 fill-current ml-0.5" />
                  )}
                </button>

                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#991b1b] flex items-center gap-1">
                      <Volume2 className="w-3.5 h-3.5" />
                      Clint's Voiceover
                    </span>
                    {isPlaying && (
                      <span className="inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold bg-green-100 text-green-800 rounded">
                        Now Playing
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-stone-900">
                    Listen to Clint speak the Tagline & Vision
                  </p>
                </div>
              </div>

              {/* Sound Waves & Timer */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                {/* Visualizer bars */}
                <div className="flex items-center gap-1 h-6">
                  {[40, 75, 55, 95, 45, 80, 60, 90, 50, 70].map((h, i) => (
                    <span
                      key={i}
                      className={`w-1 rounded-full transition-all duration-300 ${
                        isPlaying 
                          ? 'bg-[#c99738] animate-pulse' 
                          : 'bg-stone-300'
                      }`}
                      style={{
                        height: isPlaying ? `${Math.max(20, (h * (isPlaying ? 1 : 0.4)))}%` : '30%',
                        animationDelay: `${i * 120}ms`
                      }}
                    />
                  ))}
                </div>

                <span className="text-xs font-mono text-stone-500 min-w-10 text-right">
                  {formatTime(currentTime)} / {formatTime(duration || 18)}
                </span>

                {currentTime > 0 && (
                  <button
                    onClick={handleReset}
                    className="p-1.5 text-stone-400 hover:text-stone-700 rounded-md transition-colors"
                    title="Replay from start"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Audio Timeline Progress Bar */}
            <div className="w-full bg-stone-100 h-1.5 rounded-full mt-3 overflow-hidden cursor-pointer">
              <div 
                className="bg-[#991b1b] h-full transition-all duration-150 rounded-full"
                style={{ width: `${audioProgress}%` }}
              />
            </div>
            
            <p className="text-[11px] text-stone-500 mt-2 text-center sm:text-left">
              Click play above to hear the spoken soul of Clint's message while reading along.
            </p>
          </div>

          {/* "Powered by" Section - Exact requirement from changes.txt lines 8-12 */}
          <div className="pt-2 pb-2">
            <div className="inline-block max-w-2xl bg-stone-100/80 border border-stone-200/80 rounded-xl px-5 py-3 text-stone-800 text-sm md:text-base font-medium">
              <span className="text-xs uppercase tracking-widest text-[#991b1b] font-bold block mb-1">
                The Formulation
              </span>
              <p className="font-serif italic font-semibold text-[#1c1917]">
                "{siteConfig.poweredBy}"
              </p>
            </div>
          </div>

          {/* Quick Action CTAs */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#struggles"
              className="w-full sm:w-auto px-6 py-3.5 bg-[#991b1b] hover:bg-[#7f1d1d] text-white font-bold text-sm sm:text-base rounded-xl shadow-md transition-all flex items-center justify-center gap-2 group"
            >
              <span>See If You Identify With These Struggles</span>
              <ArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <a
              href="#questionnaire"
              className="w-full sm:w-auto px-6 py-3.5 bg-white hover:bg-stone-50 text-stone-900 border border-stone-300 font-bold text-sm sm:text-base rounded-xl shadow-xs transition-all flex items-center justify-center gap-2"
            >
              <span>Take Free Hair Consultation</span>
            </a>
          </div>

          {/* Specialist Trust Credentials */}
          <div className="pt-6 border-t border-stone-200/70 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#1c1917]">30+ Years</p>
              <p className="text-xs text-stone-600">Master Artistry</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#991b1b]">0% Formaldehyde</p>
              <p className="text-xs text-stone-600">Pure Safe Keratin</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#c99738]">Zero Reversion</p>
              <p className="text-xs text-stone-600">Humidity & Sweat Proof</p>
            </div>
            <div>
              <p className="text-lg sm:text-2xl font-bold font-serif text-[#1c1917]">Washington, DC</p>
              <p className="text-xs text-stone-600">Clients Travel Nationwide</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
