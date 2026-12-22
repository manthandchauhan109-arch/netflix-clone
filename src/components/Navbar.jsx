import { useEffect, useRef, useState } from 'react'
import { Bell, ChevronDown, Search, X } from 'lucide-react'
import { PROFILES } from '../data/catalog'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'series', label: 'TV Shows' },
  { id: 'movies', label: 'Movies' },
  { id: 'new', label: 'New & Popular' },
  { id: 'mylist', label: 'My List' },
]

export function Navbar({
  activeTab,
  onSelectTab,
  search,
  onSearchChange,
  profile,
  onSelectProfile,
  myListCount,
}) {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [profileMenuOpen, setProfileMenuOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 36)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus()
  }, [searchOpen])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || searchOpen
          ? 'bg-[#141414]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-black/85 via-black/45 to-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 lg:gap-9 min-w-0">
          <button
            onClick={() => {
              onSelectTab('home')
              onSearchChange('')
            }}
            className="font-display text-2xl sm:text-3xl tracking-wider text-[#e50914] font-black cursor-pointer select-none shrink-0"
          >
            STREAMFLIX
          </button>

          <nav className="hidden lg:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`text-sm transition-colors cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    active ? 'text-white font-semibold' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'mylist' && myListCount > 0 && (
                    <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-full bg-[#e50914] text-white tabular-nums">
                      {myListCount}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          {/* Expandable Search */}
          <div className="flex items-center">
            {searchOpen || search ? (
              <div className="flex items-center gap-2 bg-black/80 border border-white/30 rounded-md px-2.5 py-1.5 w-40 sm:w-64">
                <Search className="w-4 h-4 text-zinc-300 shrink-0" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Titles, genres, cast..."
                  className="bg-transparent text-xs sm:text-sm text-white placeholder:text-zinc-400 focus:outline-none w-full"
                />
                <button
                  aria-label="Clear search"
                  onClick={() => {
                    onSearchChange('')
                    setSearchOpen(false)
                  }}
                  className="text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                aria-label="Open search"
                onClick={() => setSearchOpen(true)}
                className="p-1.5 text-zinc-200 hover:text-white transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Notifications */}
          <div className="relative hidden sm:block">
            <button
              aria-label="Notifications"
              onClick={() => {
                setNotifOpen((v) => !v)
                setProfileMenuOpen(false)
              }}
              className="p-1.5 text-zinc-200 hover:text-white transition-colors cursor-pointer relative"
            >
              <Bell className="w-5 h-5" />
              <span className="w-2 h-2 rounded-full bg-[#e50914] absolute top-1 right-1" />
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-lg bg-[#181818] border border-white/15 shadow-2xl p-3 space-y-2.5 text-xs">
                <p className="font-semibold text-zinc-200 px-1">New Arrivals</p>
                <div className="p-2 rounded bg-white/5 hover:bg-white/10">
                  <p className="font-semibold text-white">Orbit Zero — Season 2</p>
                  <p className="text-zinc-400 mt-0.5">4 new episodes streaming now</p>
                </div>
                <div className="p-2 rounded bg-white/5 hover:bg-white/10">
                  <p className="font-semibold text-white">Monsoon Noir</p>
                  <p className="text-zinc-400 mt-0.5">Top #2 thriller in India today</p>
                </div>
              </div>
            )}
          </div>

          {/* Profile Switcher */}
          <div className="relative">
            <button
              onClick={() => {
                setProfileMenuOpen((v) => !v)
                setNotifOpen(false)
              }}
              className="flex items-center gap-1.5 cursor-pointer group"
              aria-label="Switch profile"
            >
              <div
                className={`w-8 h-8 rounded-md bg-gradient-to-br ${profile.avatarBg} flex items-center justify-center text-xs font-extrabold text-white shadow`}
              >
                {profile.name[0]}
              </div>
              <ChevronDown
                className={`w-3.5 h-3.5 text-zinc-300 transition-transform hidden sm:block ${
                  profileMenuOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {profileMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg bg-[#181818] border border-white/15 shadow-2xl py-2 text-sm">
                <p className="px-3 pb-1.5 text-[10px] uppercase tracking-wider text-zinc-400">
                  Switch Profile
                </p>
                {PROFILES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectProfile(p)
                      setProfileMenuOpen(false)
                    }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 hover:bg-white/10 cursor-pointer ${
                      p.id === profile.id ? 'text-white font-semibold' : 'text-zinc-300'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded bg-gradient-to-br ${p.avatarBg} flex items-center justify-center text-[11px] font-bold text-white`}
                    >
                      {p.name[0]}
                    </div>
                    <span>{p.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Nav Strip */}
      <div className="lg:hidden flex items-center gap-3 overflow-x-auto no-scrollbar px-4 pb-2.5">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`text-xs whitespace-nowrap px-2.5 py-1 rounded-full transition-colors cursor-pointer ${
                active ? 'bg-white text-black font-semibold' : 'bg-white/10 text-zinc-200'
              }`}
            >
              {item.label}
              {item.id === 'mylist' && myListCount > 0 ? ` (${myListCount})` : ''}
            </button>
          )
        })}
      </div>
    </header>
  )
}
