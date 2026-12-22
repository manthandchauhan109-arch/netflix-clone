import { useEffect, useMemo, useState } from 'react'
import { Navbar } from './components/Navbar'
import { HeroBillboard } from './components/HeroBillboard'
import { ContentRow } from './components/ContentRow'
import { DetailModal } from './components/DetailModal'
import { VideoPlayer } from './components/VideoPlayer'
import { ArtworkSurface } from './components/ArtworkSurface'
import {
  CATALOG,
  DEFAULT_CONTINUE_WATCHING,
  GENRES,
  PROFILES,
} from './data/catalog'

const STORAGE_KEYS = {
  myList: 'streamflix_mylist_v1',
  continueWatching: 'streamflix_continue_v1',
  reactions: 'streamflix_reactions_v1',
}

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [genreFilter, setGenreFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [profile, setProfile] = useState(PROFILES[0])
  const [heroIndex, setHeroIndex] = useState(0)

  const [myList, setMyList] = useState(() => readJSON(STORAGE_KEYS.myList, ['orbit-zero', 'sky-citadel']))
  const [continueMap, setContinueMap] = useState(() => readJSON(STORAGE_KEYS.continueWatching, DEFAULT_CONTINUE_WATCHING))
  const [reactions, setReactions] = useState(() => readJSON(STORAGE_KEYS.reactions, {}))

  const [detailItem, setDetailItem] = useState(null)
  const [playerSession, setPlayerSession] = useState(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.myList, JSON.stringify(myList))
    } catch {
      // ignore storage errors
    }
  }, [myList])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.continueWatching, JSON.stringify(continueMap))
    } catch {
      // ignore storage errors
    }
  }, [continueMap])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reactions, JSON.stringify(reactions))
    } catch {
      // ignore storage errors
    }
  }, [reactions])

  const visibleCatalog = useMemo(() => {
    return profile.kids ? CATALOG.filter((item) => item.kidsSafe) : CATALOG
  }, [profile])

  const featuredItems = useMemo(() => {
    const list = visibleCatalog.filter((item) => item.featured)
    return list.length ? list : visibleCatalog.slice(0, 3)
  }, [visibleCatalog])

  useEffect(() => {
    if (heroIndex >= featuredItems.length) setHeroIndex(0)
  }, [featuredItems.length, heroIndex])

  // Auto-cycle hero spotlight gently when browsing Home with no overlay open
  useEffect(() => {
    if (activeTab !== 'home' || search || detailItem || playerSession || featuredItems.length <= 1) return
    const timer = window.setInterval(() => {
      setHeroIndex((idx) => (idx + 1) % featuredItems.length)
    }, 9000)
    return () => window.clearInterval(timer)
  }, [activeTab, search, detailItem, playerSession, featuredItems.length])

  function toggleMyList(id) {
    setMyList((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]))
  }

  function handleReact(id, value) {
    setReactions((prev) => {
      const next = { ...prev }
      if (!value) delete next[id]
      else next[id] = value
      return next
    })
  }

  function handleSaveProgress(id, progress, episode) {
    setContinueMap((prev) => ({
      ...prev,
      [id]: { progress, episode: episode || prev[id]?.episode },
    }))
  }

  function handlePlay(item, episode) {
    setDetailItem(null)
    setPlayerSession({ item, episode: episode || item.episodes?.[0]?.num })
  }

  const trendingItems = useMemo(
    () =>
      [...visibleCatalog]
        .filter((i) => i.trendingRank)
        .sort((a, b) => a.trendingRank - b.trendingRank)
        .slice(0, 10),
    [visibleCatalog]
  )

  const continueItems = useMemo(
    () => visibleCatalog.filter((i) => continueMap[i.id]?.progress > 0),
    [visibleCatalog, continueMap]
  )

  const myListItems = useMemo(
    () => visibleCatalog.filter((i) => myList.includes(i.id)),
    [visibleCatalog, myList]
  )

  const scifiAction = useMemo(
    () => visibleCatalog.filter((i) => i.genres.includes('Sci-Fi') || i.genres.includes('Action')),
    [visibleCatalog]
  )

  const seriesItems = useMemo(
    () => visibleCatalog.filter((i) => i.type === 'series'),
    [visibleCatalog]
  )

  const familyDocs = useMemo(
    () =>
      visibleCatalog.filter(
        (i) => i.genres.includes('Family') || i.genres.includes('Documentary') || i.genres.includes('Comedy')
      ),
    [visibleCatalog]
  )

  const gridItems = useMemo(() => {
    const q = search.trim().toLowerCase()
    return visibleCatalog.filter((item) => {
      if (q) {
        return (
          item.title.toLowerCase().includes(q) ||
          item.synopsis.toLowerCase().includes(q) ||
          item.genres.some((g) => g.toLowerCase().includes(q)) ||
          item.cast.some((c) => c.toLowerCase().includes(q))
        )
      }
      if (activeTab === 'mylist' && !myList.includes(item.id)) return false
      if (activeTab === 'series' && item.type !== 'series') return false
      if (activeTab === 'movies' && item.type !== 'movie') return false
      if (activeTab === 'new' && !item.isNew) return false
      if (genreFilter !== 'All' && !item.genres.includes(genreFilter)) return false
      return true
    })
  }, [visibleCatalog, search, activeTab, myList, genreFilter])

  const similarItems = useMemo(() => {
    if (!detailItem) return []
    return visibleCatalog
      .filter((i) => i.id !== detailItem.id && i.genres.some((g) => detailItem.genres.includes(g)))
      .slice(0, 3)
  }, [detailItem, visibleCatalog])

  const showBrowseHome = activeTab === 'home' && !search.trim()

  const TAB_TITLES = {
    series: 'TV Shows',
    movies: 'Movies',
    new: 'New & Popular',
    mylist: 'My List',
  }

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab)
          setSearch('')
          setGenreFilter('All')
          window.scrollTo({ top: 0, behavior: 'smooth' })
        }}
        search={search}
        onSearchChange={setSearch}
        profile={profile}
        onSelectProfile={(p) => {
          setProfile(p)
          setHeroIndex(0)
        }}
        myListCount={myListItems.length}
      />

      {showBrowseHome ? (
        <main className="pb-20">
          <HeroBillboard
            items={featuredItems}
            activeIndex={heroIndex}
            onSelectIndex={setHeroIndex}
            inMyList={(id) => myList.includes(id)}
            onToggleMyList={toggleMyList}
            onPlay={handlePlay}
            onMoreInfo={setDetailItem}
          />

          <div className="-mt-16 sm:-mt-20 relative z-10 space-y-10">
            <ContentRow
              title="Trending Now in India"
              items={trendingItems}
              isTopTen
              continueMap={continueMap}
              myList={myList}
              onToggleMyList={toggleMyList}
              onPlay={handlePlay}
              onMoreInfo={setDetailItem}
            />

            {continueItems.length > 0 && (
              <ContentRow
                title={`Continue Watching for ${profile.name}`}
                items={continueItems}
                showProgress
                continueMap={continueMap}
                myList={myList}
                onToggleMyList={toggleMyList}
                onPlay={handlePlay}
                onMoreInfo={setDetailItem}
              />
            )}

            {myListItems.length > 0 && (
              <ContentRow
                title="My List"
                items={myListItems}
                continueMap={continueMap}
                myList={myList}
                onToggleMyList={toggleMyList}
                onPlay={handlePlay}
                onMoreInfo={setDetailItem}
              />
            )}

            <ContentRow
              title="Sci-Fi & Action Thrillers"
              items={scifiAction}
              continueMap={continueMap}
              myList={myList}
              onToggleMyList={toggleMyList}
              onPlay={handlePlay}
              onMoreInfo={setDetailItem}
            />

            <ContentRow
              title="Binge-Worthy Originals"
              items={seriesItems}
              continueMap={continueMap}
              myList={myList}
              onToggleMyList={toggleMyList}
              onPlay={handlePlay}
              onMoreInfo={setDetailItem}
            />

            <ContentRow
              title="Comedy, Family & Documentaries"
              items={familyDocs}
              continueMap={continueMap}
              myList={myList}
              onToggleMyList={toggleMyList}
              onPlay={handlePlay}
              onMoreInfo={setDetailItem}
            />
          </div>
        </main>
      ) : (
        <main className="max-w-[1600px] mx-auto px-4 sm:px-8 pt-28 lg:pt-24 pb-20 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {search.trim() ? `Search results for "${search.trim()}"` : TAB_TITLES[activeTab] || 'Browse'}
              </h1>
              <p className="text-sm text-zinc-400 mt-1">
                {gridItems.length} {gridItems.length === 1 ? 'title' : 'titles'} available
                {profile.kids ? ' · Kids Profile' : ''}
              </p>
            </div>
          </div>

          {!search.trim() && activeTab !== 'mylist' && (
            <div className="flex flex-wrap gap-2">
              {GENRES.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setGenreFilter(genre)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    genreFilter === genre
                      ? 'bg-white text-black border-white'
                      : 'bg-zinc-900 text-zinc-300 border-zinc-700 hover:border-zinc-400'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          )}

          {gridItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
              {gridItems.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setDetailItem(item)}
                  className="group rounded-md overflow-hidden bg-zinc-900 border border-white/10 hover:border-white/30 cursor-pointer transition-transform hover:scale-[1.03]"
                >
                  <div className="relative aspect-video">
                    <ArtworkSurface item={item} showTitle size="card" className="w-full h-full" />
                    {continueMap[item.id]?.progress > 0 && (
                      <div className="absolute inset-x-0 bottom-0 h-1 bg-zinc-700">
                        <div
                          className="h-full bg-[#e50914]"
                          style={{ width: `${Math.min(100, continueMap[item.id].progress)}%` }}
                        />
                      </div>
                    )}
                  </div>
                  <div className="p-3 space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-emerald-400 font-bold">{item.match}% Match</span>
                      <span className="text-zinc-400">{item.year} · {item.rating}</span>
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-1">{item.genres.join(' • ')}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-zinc-700 bg-zinc-900/50 py-16 text-center space-y-2">
              <p className="text-base font-semibold text-zinc-200">No titles found</p>
              <p className="text-sm text-zinc-400">
                {activeTab === 'mylist'
                  ? 'Click + My List on any movie or series to save it here.'
                  : 'Try a different search query or genre filter.'}
              </p>
            </div>
          )}
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#0d0d0d] py-10 px-4 sm:px-8 text-xs text-zinc-500">
        <div className="max-w-[1600px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-display text-2xl text-[#e50914] tracking-wider">STREAMFLIX</span>
            <span>Demo streaming UI built with React, Vite &amp; Tailwind CSS</span>
          </div>
          <p>Original fictional catalog · No copyrighted media · Persists in localStorage</p>
        </div>
      </footer>

      {/* Detail Modal */}
      <DetailModal
        item={detailItem}
        similarItems={similarItems}
        inMyList={detailItem ? myList.includes(detailItem.id) : false}
        reaction={detailItem ? reactions[detailItem.id] : null}
        onClose={() => setDetailItem(null)}
        onPlay={handlePlay}
        onToggleMyList={toggleMyList}
        onReact={handleReact}
        onSelectSimilar={setDetailItem}
      />

      {/* Simulated Video Player */}
      <VideoPlayer
        session={playerSession}
        initialProgressPct={playerSession ? continueMap[playerSession.item.id]?.progress || 0 : 0}
        onSaveProgress={handleSaveProgress}
        onClose={() => setPlayerSession(null)}
      />
    </div>
  )
}
