import { useEffect } from 'react'
import { Check, Play, Plus, ThumbsDown, ThumbsUp, X } from 'lucide-react'
import { ArtworkSurface } from './ArtworkSurface'

export function DetailModal({
  item,
  similarItems = [],
  inMyList,
  reaction,
  onClose,
  onPlay,
  onToggleMyList,
  onReact,
  onSelectSimilar,
}) {
  useEffect(() => {
    if (!item) return
    function onKey(e) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/75 backdrop-blur-sm overflow-y-auto p-3 sm:p-8"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-modal-title"
        className="w-full max-w-4xl rounded-xl overflow-hidden bg-[#181818] border border-white/10 shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hero Banner */}
        <div className="relative aspect-video max-h-[420px] w-full">
          <ArtworkSurface item={item} className="w-full h-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#181818] via-[#181818]/25 to-black/25 pointer-events-none" />

          <button
            onClick={onClose}
            aria-label="Close details modal"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#181818]/90 hover:bg-[#181818] border border-white/20 text-white flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 space-y-4">
            <h2
              id="detail-modal-title"
              className="font-display text-4xl sm:text-6xl tracking-wider text-white leading-none drop-shadow-lg"
            >
              {item.title}
            </h2>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => onPlay(item, item.episodes?.[0]?.num)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-white text-black font-bold text-sm hover:bg-zinc-200 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-black" /> Play
              </button>

              <button
                onClick={() => onToggleMyList(item.id)}
                aria-label={inMyList ? 'Remove from My List' : 'Add to My List'}
                className="w-10 h-10 rounded-full border-2 border-white/50 bg-black/40 hover:border-white text-white flex items-center justify-center cursor-pointer"
              >
                {inMyList ? <Check className="w-5 h-5 text-emerald-400" /> : <Plus className="w-5 h-5" />}
              </button>

              <button
                onClick={() => onReact(item.id, reaction === 'like' ? null : 'like')}
                aria-label="Like"
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${
                  reaction === 'like'
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                    : 'border-white/50 bg-black/40 text-white hover:border-white'
                }`}
              >
                <ThumbsUp className="w-4 h-4" />
              </button>

              <button
                onClick={() => onReact(item.id, reaction === 'dislike' ? null : 'dislike')}
                aria-label="Dislike"
                className={`w-10 h-10 rounded-full border-2 flex items-center justify-center cursor-pointer transition-colors ${
                  reaction === 'dislike'
                    ? 'border-rose-400 bg-rose-500/20 text-rose-300'
                    : 'border-white/50 bg-black/40 text-white hover:border-white'
                }`}
              >
                <ThumbsDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-8 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5 text-sm">
                <span className="text-emerald-400 font-bold">{item.match}% Match</span>
                <span className="text-zinc-300">{item.year}</span>
                <span className="px-1.5 py-0.5 border border-zinc-500 rounded text-xs text-zinc-200 leading-none">
                  {item.rating}
                </span>
                <span className="text-zinc-300">{item.duration}</span>
                <span className="px-1.5 py-0.5 border border-zinc-600 rounded text-[10px] text-zinc-300">
                  HD
                </span>
              </div>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed">{item.synopsis}</p>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-xs sm:text-sm">
              <p>
                <span className="text-zinc-500">Cast: </span>
                <span className="text-zinc-200">{item.cast.join(', ')}</span>
              </p>
              <p>
                <span className="text-zinc-500">Genres: </span>
                <span className="text-zinc-200">{item.genres.join(', ')}</span>
              </p>
              <p>
                <span className="text-zinc-500">Creator: </span>
                <span className="text-zinc-200">{item.creator}</span>
              </p>
            </div>
          </div>

          {/* Episodes for Series */}
          {item.episodes?.length > 0 && (
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">Episodes</h3>
                <span className="text-xs text-zinc-400">{item.duration}</span>
              </div>

              <div className="divide-y divide-white/10">
                {item.episodes.map((ep) => (
                  <button
                    key={ep.num}
                    onClick={() => onPlay(item, ep.num)}
                    className="w-full text-left flex items-center gap-4 py-4 px-3 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group"
                  >
                    <span className="text-xl font-bold text-zinc-400 w-7 shrink-0 text-center tabular-nums">
                      {ep.num}
                    </span>
                    <div className="w-28 aspect-video rounded overflow-hidden shrink-0 relative hidden sm:block">
                      <ArtworkSurface item={item} className="w-full h-full" />
                      <div className="absolute inset-0 bg-black/35 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-6 h-6 text-white fill-white" />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-white truncate">{ep.title}</p>
                        <span className="text-xs text-zinc-400 shrink-0 tabular-nums">{ep.duration}</span>
                      </div>
                      <p className="text-xs text-zinc-400 mt-1 line-clamp-2">{ep.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* More Like This */}
          {similarItems.length > 0 && (
            <div className="space-y-4 pt-2 border-t border-white/10">
              <h3 className="text-lg font-bold text-white">More Like This</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {similarItems.slice(0, 3).map((sim) => (
                  <div
                    key={sim.id}
                    onClick={() => onSelectSimilar(sim)}
                    className="rounded-lg overflow-hidden bg-[#222] border border-white/10 hover:border-white/30 cursor-pointer transition-all flex flex-col"
                  >
                    <div className="aspect-video w-full relative">
                      <ArtworkSurface item={sim} showTitle size="card" className="w-full h-full" />
                    </div>
                    <div className="p-3 space-y-1.5 flex-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-emerald-400 font-bold">{sim.match}% Match</span>
                        <span className="text-zinc-400">{sim.year}</span>
                      </div>
                      <p className="text-xs text-zinc-300 line-clamp-2">{sim.synopsis}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
