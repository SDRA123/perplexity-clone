'use client'

import { useState } from 'react'

interface AnswerCardProps {
  query: string
  answer: string
  timestamp: string
  sources?: Array<{
    title: string
    url: string
    domain: string
  }>
}

export function AnswerCard({ query, answer, timestamp, sources = [] }: AnswerCardProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(answer)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0f0f0f] border border-[#2a2a2a] rounded-2xl shadow-lg">
      {/* Header */}
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-start gap-4">
          {/* AI Avatar */}
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">P</span>
          </div>
          
          {/* Query and Actions */}
          <div className="flex-1 min-w-0">
            <p className="text-sm text-gray-400 mb-2">You asked:</p>
            <p className="text-white text-lg font-medium mb-4">{query}</p>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleCopy}
                className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm"
              >
                {copied ? (
                  <div className="w-4 h-4 bg-green-500 rounded-full" />
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                )}
                {copied ? 'Copied!' : 'Copy'}
              </button>
              
              <button className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                </svg>
                Share
              </button>
              
              <span className="text-xs text-gray-500 ml-auto">{timestamp}</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Answer Content */}
      <div className="p-6">
        <div className="prose prose-invert max-w-none">
          <div className="text-gray-200 leading-relaxed whitespace-pre-wrap text-base">
            {answer}
          </div>
        </div>
        
        {/* Sources */}
        {sources.length > 0 && (
          <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
            <h4 className="text-sm font-medium text-white mb-4">Sources:</h4>
            <div className="space-y-3">
              {sources.map((source, index) => (
                <div key={index} className="flex items-center gap-3 p-3 rounded-xl bg-[#121212] hover:bg-[#1a1a1a] border border-[#242424] transition-colors">
                  <div className="w-2 h-2 bg-blue-500 rounded-full flex-shrink-0"></div>
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 text-sm flex-1 truncate"
                  >
                    {source.title}
                  </a>
                  <span className="text-xs text-gray-500 flex-shrink-0">{source.domain}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Feedback */}
        <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Was this helpful?</span>
            <button className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              <span className="text-sm">Yes</span>
            </button>
            <button className="flex items-center gap-2 text-gray-400 hover:text-red-400 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14H5.236a2 2 0 01-1.789-2.894l3.5-7A2 2 0 018.736 3h4.018c.163 0 .326.02.485.06L17 4m-7 10v2a2 2 0 002 2h.095c.5 0 .905-.405.905-.905 0-.714.211-1.412.608-2.006L17 13V4m-7 10h2" />
              </svg>
              <span className="text-sm">No</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
