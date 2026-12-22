import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Subtitles,
  Volume2,
  VolumeX,
} from 'lucide-react'
import { ArtworkSurface } from './ArtworkSurface'
import { formatTime } from '../data/catalog'

export function VideoPlayer({ session, initialProgressPct = 0, onSaveProgress, onClose }) {
  const containerRef = useRef(null)
  const item = session?.item
  const episodeNum = session?.episode
  const episodeObj = item?.episodes?.find((e) => e.num === episodeNum)

  const totalSec = item?.durationSec || 3600
  const [playing, setPlaying] = useState(true)
  const [currentSec, setCurrentSec] = useState(() => Math.floor((initialProgressPct / 100) * totalSec))
  const [muted, setMuted] = useState(false)
  const [volume, setVolume] = useState(80)
  const [captions, setCaptions] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  useEffect(() => {
    setPlaying(true)
    setCurrentSec(Math.floor((initialProgressPct / 100) * totalSec))
  }, [item?.id, episodeNum, initialProgressPct, totalSec])

  useEffect(() => {
    if (!playing || !item) return
    const timer = window.setInterval(() => {
      setCurrentSec((prev) => {
        if (prev >= totalSec) {
          setPlaying(false)
          return totalSec
        }
        return prev + 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [playing, item, totalSec])

  useEffect(() => {
    function onKey(e) {
      if (e.key === 'Escape') handleClose()
      if (e.key === ' ') {
        e.preventDefault()
        setPlaying((p) => !p)
      }
      if (e.key === 'ArrowRight') setCurrentSec((s) => Math.min(totalSec, s + 10))
      if (e.key === 'ArrowLeft') setCurrentSec((s) => Math.max(0, s - 10))
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  })

  if (!item) return null

  const pct = Math.min(100, Math.round((currentSec / Math.max(1, totalSec)) * 100))

  function handleClose() {
    const progress = Math.max(5, Math.min(99, Math.round((currentSec / Math.max(1, totalSec)) * 100)))
    onSaveProgress?.(item.id, progress, episodeNum)
    onClose()
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen?.().catch(() => {})
      setIsFullscreen(true)
    } else {
      document.exitFullscreen?.().catch(() => {})
      setIsFullscreen(false)
    }
  }

  return (
    <div ref={containerRef} className="fixed inset-0 z-[70] bg-black flex flex-col justify-between overflow-hidden select-none">
      {/* Animated cinematic backdrop preview */}
      <div className={`absolute inset-0 ${playing ? 'animate-cinema-pan' : 'animate-cinema-pan paused-animation'}`}>
        <ArtworkSurface item={item} className="w-full h-full" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/15 to-black/85 pointer-events-none" />

      {/* Top Overlay */}
      <div className="relative z-10 flex items-center justify-between px-4 sm:px-8 py-5">
        <button
          onClick={handleClose}
          className="inline-flex items-center gap-2 text-white hover:text-zinc-300 font-semibold text-sm sm:text-base cursor-pointer"
        >
          <ArrowLeft className="w-6 h-6" /> Back to Browse
        </button>

        <div className="text-right">
          <p className="text-[11px] uppercase tracking-widest text-zinc-400">Simulated Stream Preview</p>
          <p className="text-xs font-semibold text-white">4K Ultra HD • Dolby Atmos</p>
        </div>
      </div>

      {/* Center Status & Optional Subtitles */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        {!playing && (
          <div className="space-y-2 max-w-xl bg-black/50 backdrop-blur-md px-7 py-5 rounded-2xl border border-white/10">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e50914]">Paused</p>
            <h2 className="font-display text-4xl sm:text-5xl tracking-wider text-white">{item.title}</h2>
            {episodeObj && (
              <p className="text-sm font-semibold text-zinc-200">
                Episode {episodeObj.num}: {episodeObj.title}
              </p>
            )}
            <p className="text-xs text-zinc-300 pt-1">{item.synopsis}</p>
          </div>
        )}

        {captions && playing && (
          <div className="mt-auto mb-6 max-w-2xl px-4 py-2 rounded bg-black/65 text-sm sm:text-base text-amber-100 font-medium tracking-wide">
            {episodeObj
              ? `[E${episodeObj.num} — ${episodeObj.title}] ${episodeObj.desc}`
              : `[Now Playing] ${item.synopsis.slice(0, 110)}...`}
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 px-4 sm:px-8 pb-6 space-y-3">
        {/* Timeline Scrubber */}
        <div className="flex items-center gap-3">
          <input
            type="range"
            min="0"
            max={totalSec}
            value={currentSec}
            onChange={(e) => setCurrentSec(Number(e.target.value))}
            aria-label="Playback timeline"
            className="flex-1 accent-[#e50914] h-1.5 cursor-pointer"
          />
          <span className="text-xs font-mono text-zinc-300 tabular-nums shrink-0">
            {formatTime(currentSec)} / {formatTime(totalSec)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pause' : 'Play'}
              className="w-11 h-11 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 cursor-pointer"
            >
              {playing ? <Pause className="w-5 h-5 fill-black" /> : <Play className="w-5 h-5 fill-black ml-0.5" />}
            </button>

            <button
              onClick={() => setCurrentSec((s) => Math.max(0, s - 10))}
              aria-label="Rewind 10 seconds"
              className="text-white hover:text-zinc-300 cursor-pointer"
            >
              <RotateCcw className="w-6 h-6" />
            </button>

            <button
              onClick={() => setCurrentSec((s) => Math.min(totalSec, s + 10))}
              aria-label="Forward 10 seconds"
              className="text-white hover:text-zinc-300 cursor-pointer"
            >
              <RotateCw className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute' : 'Mute'}
                className="text-white hover:text-zinc-300 cursor-pointer"
              >
                {muted || volume === 0 ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={muted ? 0 : volume}
                onChange={(e) => {
                  const v = Number(e.target.value)
                  setVolume(v)
                  if (v > 0) setMuted(false)
                }}
                aria-label="Volume"
                className="w-20 accent-white h-1 hidden sm:block cursor-pointer"
              />
            </div>

            <div className="hidden md:block pl-2">
              <p className="text-sm font-bold text-white leading-tight">{item.title}</p>
              <p className="text-xs text-zinc-400">
                {episodeObj ? `Ep ${episodeObj.num}: ${episodeObj.title}` : `${item.year} • ${item.rating}`} • {pct}% watched
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCaptions((c) => !c)}
              aria-label="Toggle captions"
              className={`p-2 rounded-lg cursor-pointer ${
                captions ? 'text-[#e50914] bg-white/10' : 'text-zinc-300 hover:text-white'
              }`}
            >
              <Subtitles className="w-5 h-5" />
            </button>
            <button
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 text-white hover:text-zinc-300 cursor-pointer"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
