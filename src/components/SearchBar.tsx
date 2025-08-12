'use client'

import { SearchIcon, SendIcon } from 'lucide-react'
import { useState } from 'react'

interface SearchBarProps {
  onSearch?: (query: string) => void
  placeholder?: string
  className?: string
}

export function SearchBar({ onSearch, placeholder = 'Ask anything...', className = '' }: SearchBarProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim() && onSearch) onSearch(query.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && query.trim() && onSearch) onSearch(query.trim())
  }

  return (
    <form onSubmit={handleSubmit} className={`w-full ${className}`}>
      <div className="relative flex items-center">
        <span className="absolute left-3 text-gray-400">
          <SearchIcon size={18} />
        </span>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full h-12 pl-10 pr-12 rounded-2xl bg-[#0f0f0f] border border-[#2a2a2a] text-sm placeholder-gray-500 text-white focus:outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          disabled={!query.trim()}
          className="absolute right-1 h-10 w-10 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          aria-label="Submit search"
        >
          <SendIcon size={16} />
        </button>
      </div>
    </form>
  )
}
