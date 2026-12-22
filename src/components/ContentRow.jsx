import { useRef } from 'react'
import { Check, ChevronLeft, ChevronRight, Info, Play, Plus } from 'lucide-react'
import { ArtworkSurface } from './ArtworkSurface'

export function ContentRow({
  title,
  items,
  isTopTen = false,
  showProgress = false,
  continueMap = {},
  myList = [],
  onToggleMyList,
  onPlay,
  onMoreInfo,
}) {
  const scrollerRef = useRef(null)

  if (!items || !items.length) return null

  function scrollByDir(dir) {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.78), behavior: 'smooth' })
  }

  return (
    <section className="relative group/row space-y-2.5">
      <h2 className="px-4 sm:px-8 text-base sm:text-xl font-bold text-zinc-100 tracking-tight">
        {title}
      </h2>

      <div className="relative">
        <button
          onClick={() => scrollByDir(-1)}
          aria-label={`Scroll ${title} left`}
          className="hidden sm:flex items-center justify-center absolute left-0 top-0 bottom-0 z-20 w-12 bg-black/55 hover:bg-black/80 text-white opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronLeft className="w-7 h-7" />
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-3 sm:gap-3.5 overflow-x-auto no-scrollbar px-4 sm:px-8 py-3 scroll-smooth"
        >
          {items.map((item, idx) => {
            const saved = myList.includes(item.id)
            const watch = continueMap[item.id]
            return (
              <div
                key={item.id}
                onClick={() => onMoreInfo(item)}
                className={`group/card relative shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.06] hover:z-10 ${
                  isTopTen ? 'flex items-end w-[265px] sm:w-[300px]' : 'w-[220px] sm:w-[270px]'
                }`}
              >
                {isTopTen && (
                  <span className="top10-number text-[115px] sm:text-[138px] font-black select-none -mr-4 z-0 shrink-0">
                    {idx + 1}
                  </span>
                )}

                <div className="relative w-full aspect-video rounded-md overflow-hidden bg-zinc-900 border border-white/10 group-hover/card:border-white/30 shadow-lg transition-colors">
                  <ArtworkSurface item={item} showTitle size="card" className="w-full h-full" />

                  {/* Hover Action Bar */}
                  <div className="absolute inset-0 bg-black/45 opacity-0 group-hover/card:opacity-100 transition-opacity flex flex-col justify-between p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-black/70 text-emerald-400">
                        {item.match}% Match
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded border border-white/30 bg-black/60 text-zinc-200">
                        {item.rating}
                      </span>
                    </div>

                    <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                      <button
                        onClick={() => onPlay(item, watch?.episode)}
                        aria-label={`Play ${item.title}`}
                        className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:bg-zinc-200 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-black ml-0.5" />
                      </button>
                      <button
                        onClick={() => onToggleMyList(item.id)}
                        aria-label={saved ? `Remove ${item.title} from My List` : `Add ${item.title} to My List`}
                        className="w-8 h-8 rounded-full border border-white/50 bg-black/60 text-white flex items-center justify-center hover:border-white cursor-pointer"
                      >
                        {saved ? <Check className="w-4 h-4 text-emerald-400" /> : <Plus className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => onMoreInfo(item)}
                        aria-label={`More info about ${item.title}`}
                        className="w-8 h-8 rounded-full border border-white/50 bg-black/60 text-white flex items-center justify-center hover:border-white ml-auto cursor-pointer"
                      >
                        <Info className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Continue Watching Progress Bar */}
                  {showProgress && watch?.progress > 0 && (
                    <div className="absolute inset-x-0 bottom-0 h-1 bg-zinc-700/80">
                      <div
                        className="h-full bg-[#e50914]"
                        style={{ width: `${Math.min(100, watch.progress)}%` }}
                      />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <button
          onClick={() => scrollByDir(1)}
          aria-label={`Scroll ${title} right`}
          className="hidden sm:flex items-center justify-center absolute right-0 top-0 bottom-0 z-20 w-12 bg-black/55 hover:bg-black/80 text-white opacity-0 group-hover/row:opacity-100 transition-opacity cursor-pointer"
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </section>
  )
}
