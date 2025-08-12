'use client'

import { MenuIcon, SearchIcon, UserIcon } from 'lucide-react'
import { SearchBar } from './SearchBar'

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1f1f1f] bg-[#0a0a0a]/80 backdrop-blur-md">
      <div className="mx-auto px-4 h-14 flex items-center justify-between">
        {/* Left: Logo and mobile menu */}
        <div className="flex items-center gap-3">
          <button className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2a2a2a] hover:bg-[#141414]">
            <MenuIcon size={18} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-semibold text-lg text-white">Perplexity</span>
          </div>
        </div>

        {/* Center: Search (desktop) */}
        <div className="hidden md:flex flex-1 max-w-2xl mx-6">
          <SearchBar />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#2a2a2a] hover:bg-[#141414]" aria-label="Search">
            <SearchIcon size={18} />
          </button>
          <button className="inline-flex h-9 px-3 items-center gap-2 rounded-lg border border-[#2a2a2a] hover:bg-[#141414] text-sm text-gray-300">
            <UserIcon size={16} />
            <span className="hidden sm:inline">Sign in</span>
          </button>
        </div>
      </div>
    </header>
  )
}
