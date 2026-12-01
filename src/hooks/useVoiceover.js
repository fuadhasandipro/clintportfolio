import { useState, useRef, useEffect, useCallback } from 'react';

export function useVoiceover() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [waitingForGesture, setWaitingForGesture] = useState(false);
  const [audioProgress, setAudioProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  // Play audio safely
  const playAudio = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return Promise.reject(new Error('Audio element not mounted'));

    audio.muted = false;
    audio.volume = 1;

    return audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setWaitingForGesture(false);
      })
      .catch((err) => {
        console.warn('Play prevented by browser:', err);
        setWaitingForGesture(true);

        // Fallback to speech synthesis if audio file fails to load or play
        if ('speechSynthesis' in window && !isPlaying) {
          try {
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
          } catch (e) {
            console.warn('Speech synthesis error:', e);
          }
        }
      });
  }, [isPlaying]);

  const pauseAudio = useCallback(() => {
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        console.warn('Cancel speech synthesis error:', e);
      }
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

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = false;
    audio.volume = 1;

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

    const handlePlay = () => {
      setIsPlaying(true);
      setWaitingForGesture(false);
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    // Pause background voiceover automatically if user unmutes/plays any video with sound
    const handleOtherMediaPlay = (e) => {
      if (e.target && e.target.tagName === 'VIDEO' && !e.target.muted) {
        audio.pause();
      }
    };
    document.addEventListener('volumechange', handleOtherMediaPlay, true);
    document.addEventListener('play', handleOtherMediaPlay, true);

    const gestureEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown', 'scroll', 'wheel'];

    const removeGestureListeners = () => {
      gestureEvents.forEach((evt) => {
        document.removeEventListener(evt, handleFirstInteraction, true);
        window.removeEventListener(evt, handleFirstInteraction, true);
      });
    };

    const handleFirstInteraction = () => {
      const el = audioRef.current;
      if (!el) return;
      el.muted = false;
      el.volume = 1;
      if (el.paused) {
        const p = el.play();
        if (p !== undefined) {
          p.then(() => {
            setIsPlaying(true);
            setWaitingForGesture(false);
            removeGestureListeners();
          }).catch(() => {});
        }
      } else {
        setIsPlaying(true);
        setWaitingForGesture(false);
        removeGestureListeners();
      }
    };

    gestureEvents.forEach((evt) => {
      document.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
      window.addEventListener(evt, handleFirstInteraction, { capture: true, passive: true });
    });

    const tryAutoplay = () => {
      const el = audioRef.current;
      if (!el) return;
      el.muted = false;
      el.volume = 1;
      const p = el.play();
      if (p !== undefined) {
        p.then(() => {
          setIsPlaying(true);
          setWaitingForGesture(false);
          removeGestureListeners();
        }).catch(() => {
          setWaitingForGesture(true);
        });
      }
    };

    tryAutoplay();
    audio.addEventListener('canplay', tryAutoplay, { once: true });

    return () => {
      removeGestureListeners();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('canplay', tryAutoplay);
      document.removeEventListener('volumechange', handleOtherMediaPlay, true);
      document.removeEventListener('play', handleOtherMediaPlay, true);
    };
  }, []);

  return {
    audioRef,
    isPlaying,
    waitingForGesture,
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
