'use client'

import { useState } from 'react'
import { Search as SearchIcon, X, Link2, Lightbulb, Globe, Shield, Paperclip, Mic } from 'lucide-react'

interface SearchAreaProps {
  onSearch: (query: string) => void
}

export function SearchArea({ onSearch }: SearchAreaProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      onSearch(query.trim())
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (query.trim()) onSearch(query.trim())
    }
  }

  const quickActions = [
    { name: 'Compare', icon: () => (<SearchIcon size={30} />) },
    { name: 'Learn', icon: () => (<Lightbulb size={30} />) },
    { name: 'Summarize', icon: () => (<Link2 size={30} />) },
    { name: 'Analyze', icon: () => (<Globe size={30} />) },
    { name: 'Plan', icon: () => (<Paperclip size={30} />) },
  ]

  return (
    
    <div className="w-full grid place-items-center min-h-[70vh] animate-fade-in text-center">
      {/* Logo */}
      <div className='min-h-[30vh]'></div>
      <div className="">
        <h1 className="text-5xl md:text-5xl font-semibold tracking-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          perplexity
        </h1>
        <p className="mt-1 text-sm md:text-base text-gray-400">Ask complex questions and get concise, sourced answers.</p>
      </div>

      {/* Search Input */}
      
      <div className="w-full max-w-4xl mx-auto mb-4">
        <form onSubmit={handleSubmit}>
          <div className="relative w-full">
            <div className="bg-[#0f0f0f] border border-[#262626] rounded-2xl px-6 md:px-7 pt-4 pb-12 w-full shadow-lg ">
              <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask anything..."
                className="px-4 py-2 w-full h-24 resize-none bg-transparent text-white placeholder-gray-500 text-[16px] leading-7 outline-none"
              />
            </div>
            {/* Bottom toolbar */}
            <div className="absolute left-0 right-0 bottom-0 px-6 md:px-7 py-2.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button type="submit" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#083636] text-teal-300 border border-[#145a5a]" aria-label="Search">
                  <SearchIcon size={25} />
                </button>
                <button type="button" onClick={() => setQuery('')} className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2a2a2a] text-gray-300 hover:bg-[#161616]" aria-label="Clear">
                  <X size={25} />
                </button>
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2a2a2a] text-gray-300 hover:bg-[#161616]" aria-label="Link">
                  <Link2 size={25} />
                </button>
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#2a2a2a] text-gray-300 hover:bg-[#161616]" aria-label="Inspiration">
                  <Lightbulb size={25} />
                </button>
              </div>
              <div className="flex items-center gap-2.5">
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-400 hover:text-white" aria-label="Globe">
                  <Globe size={25} />
                </button>
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-400 hover:text-white" aria-label="Safety">
                  <Shield size={25} />
                </button>
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md text-gray-400 hover:text-white" aria-label="Attach">
                  <Paperclip size={25} />
                </button>
                <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#11b5c3] text-black font-medium" aria-label="Voice">
                  <Mic size={25} />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* Quick Action Chips */}
      <div className="flex flex-wrap gap-2 justify-center">
        {quickActions.map((action) => (
          <button key={action.name} className="bg-[#101010] hover:bg-[#171717] border border-[#222] rounded-xl px-3 py-1.5 text-xs text-gray-300 hover:text-white transition-colors flex items-center gap-2">
            <span className="opacity-90">{action.icon()}</span>
            {action.name}
          </button>
        ))}
      </div>
    </div>
  )
}
