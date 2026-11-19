import { useState, useRef, useEffect, useCallback } from 'react';

export function useVoiceover() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);
  const hasAttemptedAutoplay = useRef(false);

  // Play audio safely with browser fallback
  const playAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return Promise.reject(new Error('Audio element not mounted'));

    return audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch((err) => {
        console.warn('Playback prevented:', err);
        // Fallback to speech synthesis if audio file playback is blocked or missing
        if ('speechSynthesis' in window && !isPlaying) {
          window.speechSynthesis.cancel();
          const utter = new SpeechSynthesisUtterance(
            "The Revolution in Black Haircare is here. One Treatment, and Black Women, Your Hair will never be the same again. Powered by Glyoxylic Carbocysteine Technology, Keratin Protein, Abaco Neem Oil, and multiple vitamins."
          );
          utter.rate = 0.95;
          utter.pitch = 0.95;
          utter.onstart = () => setIsPlaying(true);
          utter.onend = () => setIsPlaying(false);
          utter.onerror = () => setIsPlaying(false);
          window.speechSynthesis.speak(utter);
        }
      });
  }, [isPlaying]);

  const pauseAudio = useCallback(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, []);

  const togglePlay = useCallback(() => {
    if (isPlaying) {
      pauseAudio();
    } else {
      playAudio();
    }
  }, [isPlaying, pauseAudio, playAudio]);

  const handleReset = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      playAudio();
    }
  }, [playAudio]);

  const formatTime = useCallback((secs) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }, []);

  // Set up audio events & auto-play on load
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

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Automatic play when page loads
    if (!hasAttemptedAutoplay.current) {
      hasAttemptedAutoplay.current = true;

      const triggerAutoplay = () => {
        if (!audioRef.current) return;
        const promise = audioRef.current.play();
        if (promise !== undefined) {
          promise
            .then(() => {
              setIsPlaying(true);
            })
            .catch((err) => {
              console.log('Autoplay gated by browser policy; listening for first user interaction:', err);

              // If browser blocks unmuted audio on load without prior user gesture,
              // immediately start playing upon the user's very first interaction (scroll, click, touch, key)
              const playOnFirstInteraction = () => {
                if (audioRef.current && audioRef.current.paused) {
                  audioRef.current
                    .play()
                    .then(() => {
                      setIsPlaying(true);
                    })
                    .catch(() => {});
                }
                interactionEvents.forEach((evt) => {
                  window.removeEventListener(evt, playOnFirstInteraction);
                });
              };

              const interactionEvents = ['click', 'touchstart', 'scroll', 'pointerdown', 'keydown'];
              interactionEvents.forEach((evt) => {
                window.addEventListener(evt, playOnFirstInteraction, {
                  once: true,
                  passive: true
                });
              });
            });
        }
      };

      // Attempt autoplay immediately
      triggerAutoplay();

      // Also listen to canplay and loadeddata as secondary trigger
      audio.addEventListener('canplay', triggerAutoplay, { once: true });
      audio.addEventListener('loadeddata', triggerAutoplay, { once: true });
    }

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    };
  }, []);

  return {
    audioRef,
    isPlaying,
    audioProgress,
    duration,
    currentTime,
    togglePlay,
    handleReset,
    formatTime,
    playAudio,
    pauseAudio
  };
}
