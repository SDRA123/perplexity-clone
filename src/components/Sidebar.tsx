'use client'

import { useState } from 'react'
import { Plus, Search, Globe, Boxes, UserRound, History, Settings, BarChart3, Plane, GraduationCap } from 'lucide-react'

interface RecentSearch {
  id: string
  query: string
  timestamp: string
}

interface SidebarProps {
  recentSearches: RecentSearch[]
  trendingTopics: any[] // Keeping this for type consistency, though not used in new menu structure
}

interface MenuItem {
  icon?: React.ReactNode;
  label: string;
  hint?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface MenuContent {
  [key: string]: MenuSection;
}

export function Sidebar({ recentSearches }: SidebarProps) {
  const [hoveredMenuId, setHoveredMenuId] = useState<string | null>(null)

  const navigationItems = [
    { id: 'home', name: 'Home', icon: Search },
    { id: 'discover', name: 'Discover', icon: Globe },
    { id: 'spaces', name: 'Spaces', icon: Boxes },
  ]

  const menuContent: MenuContent = {
    home: {
      title: 'Home',
      items: [
        { icon: <BarChart3 size={25} />, label: 'Finance' },
        { icon: <Plane size={25} />, label: 'Travel' },
        { icon: <GraduationCap size={25} />, label: 'Academic' },
        ...recentSearches.slice(0, 3).map((s) => ({ label: s.query, hint: s.timestamp })),
      ],
    },
    discover: {
      title: 'Discover',
      items: [
        { label: 'AI & Machine Learning' },
        { label: 'Web Development' },
        { label: 'Data Science' },
        { label: 'Cybersecurity' },
      ],
    },
    spaces: {
      title: 'Spaces',
      items: [
        { label: 'Work Projects' },
        { label: 'Personal Research' },
        { label: 'Study Notes' },
      ],
    },
  }

  return (
    <div className="hidden md:flex">
      {/* Fixed Sidebar Icon Rail */}
      <div
        className="fixed left-0 top-0 h-full w-20 bg-[#111111] border-r border-[#1f1f1f] flex flex-col items-center py-4 z-30"
        onMouseLeave={() => setHoveredMenuId(null)}
      >
        {/* Logo */}
        
        <div className="mb-6">
          <div className="w-9 h-9 rounded-md bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">P</span>
          </div>
        </div>

        {/* New chat button */}
        <div className='flex-1 flex flex-col justify-center max-h-[12vh] '>
        <button className="w-10 h-10 rounded-lg bg-[#0c0c0c] border border-[#242424] hover:bg-[#151515] flex items-center justify-center mb-5 text-gray-300">
          <Plus size={35} />
        </button></div>

        {/* Navigation icons */}
        <nav className="flex-1 w-full flex flex-col items-center justify-center gap-6 min-h-[50vh] ">
                  {navigationItems.map(({ id, name, icon: Icon }) => (
            <button
              key={id}
              onMouseEnter={() => setHoveredMenuId(id)}
              className={`w-12 h-12 rounded-xl flex items-center justify-center text-gray-300 hover:text-white ${
                hoveredMenuId === id ? 'bg-[#1a1a1a] border border-[#2a2a2a]' : 'hover:bg-[#141414]'
              }`}
              aria-label={name}
              title={name}
            >
              <Icon size={35} />
            </button>
          ))}

          {recentSearches.slice(0, 3).map((s) => (
            <div key={s.id} className="w-12 h-12 bg-[#161616] rounded-xl flex items-center justify-center hover:bg-[#1e1e1e]">
              <div className="w-2 h-2 bg-gray-500 rounded-full" />
            </div>
          ))}
        </nav>

        <div className="mt-auto pb-3">
          <button className="w-12 h-12 rounded-full bg-[#0ea5b7] hover:bg-[#10b3c6] text-black font-medium flex items-center justify-center">
            <UserRound size={35} />
          </button>
        </div>
      </div>

      {/* Expandable Menu Panel */}
      {hoveredMenuId && (
        <div
          className="fixed left-20 top-0 h-full w-72 bg-[#0f0f0f] border-r border-[#242424] z-20 animate-fade-in"
          onMouseEnter={() => setHoveredMenuId(hoveredMenuId)}
          onMouseLeave={() => setHoveredMenuId(null)}
        >
          <div className="pl-6 pr-6 pb-6 min-h-[10vh]">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white tracking-tight">{menuContent[hoveredMenuId]?.title}</h2>
              <span className="text-xs uppercase tracking-wide text-gray-500">Menu</span>
            </div>

            <ul className="space-y-2 mt-2">
              {menuContent[hoveredMenuId]?.items.map((it, idx) => (
                <li key={idx}>
                  <button className="w-full text-left pl-3 pr-2 py-2.5 rounded-lg hover:bg-[#151515] text-gray-100 hover:text-white flex items-center gap-2.5">
                    {it.icon}
                    <span className="text-[15px] md:text-base font-medium truncate flex-1">{it.label}</span>
                    {it.hint && <span className="text-xs text-gray-500">{it.hint}</span>}
                  </button>
                </li>
              ))}
            </ul>

            <div className="mt-6 pt-5 border-t border-[#1b1b1b]">
              <div className="text-xs uppercase tracking-wide text-gray-500 mb-2.5">More</div>
              <ul className="space-y-2">
                <li>
                  <button className="w-full text-left pl-3 pr-2 py-2.5 rounded-lg hover:bg-[#151515] flex items-center gap-2.5 text-gray-100">
                    <History size={25} />
                    <span className="text-[15px] md:text-base font-medium">History</span>
                  </button>
                </li>
                <li>
                  <button className="w-full text-left pl-3 pr-2 py-2.5 rounded-lg hover:bg-[#151515] flex items-center gap-2.5 text-gray-100">
                    <Settings size={25} />
                    <span className="text-[15px] md:text-base font-medium">Settings</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
