import { Check, Info, Play, Plus } from 'lucide-react'
import { ArtworkSurface } from './ArtworkSurface'

export function HeroBillboard({
  items,
  activeIndex,
  onSelectIndex,
  inMyList,
  onToggleMyList,
  onPlay,
  onMoreInfo,
}) {
  const item = items[activeIndex] || items[0]
  if (!item) return null

  return (
    <section className="relative w-full h-[76vh] min-h-[500px] max-h-[780px] overflow-hidden">
      <ArtworkSurface item={item} className="w-full h-full" />

      {/* Strong left & bottom fades matching Netflix billboard */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-[#141414]/65 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/30 pointer-events-none" />

      <div className="absolute inset-0 max-w-[1600px] mx-auto px-4 sm:px-8 flex flex-col justify-end pb-24 sm:pb-28">
        <div className="max-w-xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-extrabold tracking-[0.22em] uppercase text-zinc-200">
            <span className="text-[#e50914] text-lg font-black leading-none">S</span>
            <span>{item.subtitle || (item.type === 'series' ? 'Series' : 'Film')}</span>
            {item.trendingRank && (
              <span className="ml-2 px-2 py-0.5 rounded bg-[#e50914] text-white tracking-wider text-[10px]">
                #{item.trendingRank} Today
              </span>
            )}
          </div>

          <h1 className="font-display text-5xl sm:text-7xl tracking-wider text-white drop-shadow-lg leading-[0.92]">
            {item.title}
          </h1>

          <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-zinc-200">
            <span className="text-emerald-400 font-bold">{item.match}% Match</span>
            <span>{item.year}</span>
            <span className="px-1.5 py-0.5 border border-zinc-400/70 rounded text-[11px] leading-none">
              {item.rating}
            </span>
            <span>{item.duration}</span>
            <span className="px-1.5 py-0.5 border border-zinc-500/60 rounded text-[10px] tracking-wider leading-none">
              HD 4K
            </span>
          </div>

          <p className="text-sm sm:text-base text-zinc-200/95 leading-relaxed line-clamp-3 drop-shadow">
            {item.synopsis}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => onPlay(item)}
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 rounded-md bg-white text-black font-bold text-sm sm:text-base hover:bg-zinc-200 transition-colors shadow-lg cursor-pointer"
            >
              <Play className="w-5 h-5 fill-black" /> Play
            </button>

            <button
              onClick={() => onMoreInfo(item)}
              className="inline-flex items-center gap-2 px-5 py-2.5 sm:py-3 rounded-md bg-zinc-600/75 hover:bg-zinc-500/80 backdrop-blur-sm text-white font-semibold text-sm sm:text-base transition-colors cursor-pointer"
            >
              <Info className="w-5 h-5" /> More Info
            </button>

            <button
              onClick={() => onToggleMyList(item.id)}
              aria-label={inMyList(item.id) ? 'Remove from My List' : 'Add to My List'}
              className="inline-flex items-center gap-2 px-4 py-2.5 sm:py-3 rounded-md border border-white/30 bg-black/35 hover:bg-white/15 backdrop-blur-sm text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              {inMyList(item.id) ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" /> In My List
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" /> My List
                </>
              )}
            </button>
          </div>
        </div>

        {/* Spotlight Carousel Indicators */}
        {items.length > 1 && (
          <div className="flex items-center gap-2 mt-6">
            {items.map((spotlight, idx) => (
              <button
                key={spotlight.id}
                onClick={() => onSelectIndex(idx)}
                aria-label={`Show featured title ${spotlight.title}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  idx === activeIndex ? 'w-10 bg-[#e50914]' : 'w-4 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
