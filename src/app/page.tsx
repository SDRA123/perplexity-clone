'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/Sidebar'
import { SearchArea } from '@/components/SearchArea'
import { AnswerCard } from '@/components/AnswerCard'
import { LoadingSkeleton } from '@/components/LoadingSkeleton'

// Mock data for sidebar
const mockRecentSearches = [
  { id: '1', query: 'What is artificial intelligence?', timestamp: '2 hours ago' },
  { id: '2', query: 'How to learn machine learning?', timestamp: '1 day ago' },
  { id: '3', query: 'Best programming languages 2024', timestamp: '3 days ago' },
  { id: '4', query: 'React vs Vue comparison', timestamp: '1 week ago' },
  { id: '5', query: 'Web development trends', timestamp: '2 weeks ago' },
]

// Mock AI responses
const mockResponses = [
  {
    query: 'What is artificial intelligence?',
    answer: `Artificial Intelligence (AI) is a branch of computer science that aims to create systems capable of performing tasks that typically require human intelligence. These tasks include learning, reasoning, problem-solving, perception, and language understanding.

AI can be categorized into several types:

**Narrow AI (Weak AI)**: Designed for specific tasks like facial recognition or language translation. This is the most common form of AI today.

**General AI (Strong AI)**: Possesses human-like cognitive abilities and can perform any intellectual task that a human can do. This remains largely theoretical.

**Machine Learning**: A subset of AI that enables computers to learn and improve from experience without being explicitly programmed.

**Deep Learning**: A subset of machine learning that uses neural networks with multiple layers to analyze various factors of data.

AI is already integrated into many aspects of our daily lives, from virtual assistants like Siri and Alexa to recommendation systems on streaming platforms and e-commerce websites. The field continues to evolve rapidly, with new breakthroughs in areas like natural language processing, computer vision, and autonomous systems.`,
    sources: [
      { title: 'Artificial Intelligence: A Modern Approach', url: 'https://example.com/ai-book', domain: 'example.com' },
      { title: 'Introduction to Machine Learning', url: 'https://example.com/ml-intro', domain: 'example.com' },
    ],
  },
]

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [currentAnswer, setCurrentAnswer] = useState<any>(null)
  const [searchHistory, setSearchHistory] = useState<any[]>([])

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setCurrentAnswer(null)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    let response = mockResponses.find(
      (r) => r.query.toLowerCase().includes(query.toLowerCase()) || r.query.toLowerCase().includes(r.query.toLowerCase())
    )

    if (!response) {
      response = {
        query,
        answer: `Here's what I found about "${query}":\n\nThis is a mock response demonstrating the AI assistant interface. In a real application, this would contain actual AI-generated content based on your query.`,
        sources: [{ title: 'Example Source', url: 'https://example.com', domain: 'https://example.com' }],
      }
    }

    const timestamp = new Date().toLocaleString()
    const answerWithTimestamp = { ...response, timestamp }
    setCurrentAnswer(answerWithTimestamp)
    setSearchHistory((prev) => [answerWithTimestamp, ...prev.slice(0, 9)])
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      {/* Left Sidebar */}
      <Sidebar recentSearches={searchHistory} trendingTopics={[]} />

      {/* Main Content Area */}
      <main className="flex-1 ml-20 pt-10">
        <div className="w-full px-6 md:px-10">
          {(!currentAnswer && !isLoading) ? (
            <SearchArea onSearch={handleSearch} />
          ) : (
            <div className="space-y-6 mt-4">
              {isLoading && <LoadingSkeleton />}
              {currentAnswer && !isLoading && (
                <AnswerCard
                  query={currentAnswer.query}
                  answer={currentAnswer.answer}
                  timestamp={currentAnswer.timestamp}
                  sources={currentAnswer.sources}
                />
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
