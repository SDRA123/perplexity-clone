'use client'

export function LoadingSkeleton() {
  return (
    <div className="w-full max-w-4xl mx-auto bg-[#0f0f0f] border border-[#2a2a2a] rounded-2xl shadow-lg">
      {/* Header Skeleton */}
      <div className="p-6 border-b border-[#2a2a2a]">
        <div className="flex items-start gap-4">
          {/* AI Avatar Skeleton */}
          <div className="w-8 h-8 bg-[#2a2a2a] rounded-lg animate-pulse"></div>
          
          {/* Query and Actions Skeleton */}
          <div className="flex-1 min-w-0">
            <div className="h-4 bg-[#2a2a2a] rounded w-20 mb-2 animate-pulse"></div>
            <div className="h-6 bg-[#2a2a2a] rounded w-3/4 mb-4 animate-pulse"></div>
            
            {/* Action Buttons Skeleton */}
            <div className="flex items-center gap-3">
              <div className="h-4 bg-[#2a2a2a] rounded w-16 animate-pulse"></div>
              <div className="h-4 bg-[#2a2a2a] rounded w-16 animate-pulse"></div>
              <div className="h-3 bg-[#2a2a2a] rounded w-20 ml-auto animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Answer Content Skeleton */}
      <div className="p-6">
        <div className="space-y-3">
          <div className="h-4 bg-[#2a2a2a] rounded w-full animate-pulse"></div>
          <div className="h-4 bg-[#2a2a2a] rounded w-5/6 animate-pulse"></div>
          <div className="h-4 bg-[#2a2a2a] rounded w-4/5 animate-pulse"></div>
          <div className="h-4 bg-[#2a2a2a] rounded w-3/4 animate-pulse"></div>
          <div className="h-4 bg-[#2a2a2a] rounded w-5/6 animate-pulse"></div>
          <div className="h-4 bg-[#2a2a2a] rounded w-2/3 animate-pulse"></div>
        </div>
        
        {/* Sources Skeleton */}
        <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
          <div className="h-4 bg-[#2a2a2a] rounded w-20 mb-4 animate-pulse"></div>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[#2a2a2a]">
                <div className="w-2 h-2 bg-[#3a3a3a] rounded-full"></div>
                <div className="h-3 bg-[#3a3a3a] rounded flex-1 animate-pulse"></div>
                <div className="h-3 bg-[#3a3a3a] rounded w-16 animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Feedback Skeleton */}
        <div className="mt-8 pt-6 border-t border-[#2a2a2a]">
          <div className="flex items-center gap-4">
            <div className="h-4 bg-[#2a2a2a] rounded w-32 animate-pulse"></div>
            <div className="h-4 bg-[#2a2a2a] rounded w-16 animate-pulse"></div>
            <div className="h-4 bg-[#2a2a2a] rounded w-16 animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
