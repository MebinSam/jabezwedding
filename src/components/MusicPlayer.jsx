import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import bgmAudio from '../assets/remo_love_bgm.mp3'

const MusicPlayer = forwardRef(function MusicPlayer({ className = '' }, ref) {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef(null)
  const userPausedRef = useRef(false)
  const toggleBtnRef = useRef(null)

  const playAudio = () => {
    if (!audioRef.current) return
    audioRef.current.volume = 0.75
    const playPromise = audioRef.current.play()
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true)
        })
        .catch(err => {
          console.log('Audio autoplay blocked, awaiting interaction:', err)
          setIsPlaying(false)
        })
    }
  }

  const pauseAudio = () => {
    if (!audioRef.current) return
    audioRef.current.pause()
    setIsPlaying(false)
  }

  useImperativeHandle(ref, () => ({
    startMusic: () => {
      if (!userPausedRef.current) {
        playAudio()
      }
    },
    pauseMusic: () => {
      pauseAudio()
    },
    toggleMusic: () => {
      toggle()
    }
  }))

  const toggle = (e) => {
    if (e) e.stopPropagation()
    if (isPlaying) {
      userPausedRef.current = true
      pauseAudio()
    } else {
      userPausedRef.current = false
      playAudio()
    }
  }

  useEffect(() => {
    // Attempt playback on mount if browser policy allows
    if (audioRef.current) {
      audioRef.current.volume = 0.75
      audioRef.current.play().then(() => {
        setIsPlaying(true)
      }).catch(() => {
        // Blocked until user interaction, which will trigger on envelope tap or button click
      })
    }

    const handleFirstClick = (e) => {
      if (toggleBtnRef.current && toggleBtnRef.current.contains(e.target)) {
        return
      }
      if (!userPausedRef.current && audioRef.current && audioRef.current.paused) {
        playAudio()
      }
    }

    document.addEventListener('click', handleFirstClick, { once: true })
    document.addEventListener('touchstart', handleFirstClick, { once: true })

    return () => {
      document.removeEventListener('click', handleFirstClick)
      document.removeEventListener('touchstart', handleFirstClick)
      if (audioRef.current) {
        audioRef.current.pause()
      }
    }
  }, [])

  return (
    <>
      <audio
        ref={audioRef}
        src={bgmAudio}
        loop
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />

      <button
        ref={toggleBtnRef}
        type="button"
        onClick={toggle}
        className={`music-toggle ${isPlaying ? 'playing' : 'paused'} ${className}`}
        aria-label={isPlaying ? 'Turn off background music' : 'Turn on background music'}
        title={isPlaying ? 'Turn off background music' : 'Turn on background music'}
      >
        <span className="music-icon-wrap">
          {isPlaying ? (
            <svg
              className="music-icon-spin"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill="currentColor" />
              <circle cx="18" cy="16" r="3" fill="currentColor" />
            </svg>
          ) : (
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" fill="currentColor" />
              <circle cx="18" cy="16" r="3" fill="currentColor" />
              <line x1="2" y1="2" x2="22" y2="22" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          )}
        </span>

        <span className="music-text">
          {isPlaying ? 'Music ON' : 'Music OFF'}
        </span>

        <div className="music-bars" aria-hidden="true">
          <span className="music-bar" />
          <span className="music-bar" />
          <span className="music-bar" />
        </div>
      </button>
    </>
  )
})

export default MusicPlayer
