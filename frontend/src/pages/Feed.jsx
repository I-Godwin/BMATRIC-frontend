import { useState } from 'react'
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { Plus, Loader2, Sparkles } from 'lucide-react'
import axios from '../lib/axios'
import PostCard from '../components/PostCard'
import CreatePostModal from '../components/CreatePostModal'
import Button from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import toast from 'react-hot-toast'

export default function Feed() {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [selectedTag, setSelectedTag] = useState('all')
  const queryClient = useQueryClient()
  const { ref, inView } = useInView()

  const tags = [
    { value: 'all', label: 'All Posts' },
    { value: 'marketplace', label: 'Marketplace' },
    { value: 'lost_found', label: 'Lost & Found' },
    { value: 'question', label: 'Questions' },
    { value: 'general', label: 'General' },
  ]

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, refetch } = useInfiniteQuery({
    queryKey: ['feed', selectedTag],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await axios.get(`/feed/posts/`, {
        params: {
          page: pageParam,
          tag: selectedTag !== 'all' ? selectedTag : undefined
        }
      })
      return response.data
    },
    getNextPageParam: (lastPage) => {
      if (lastPage.next) {
        const urlParams = new URLSearchParams(lastPage.next.split('?')[1])
        return urlParams.get('page')
      }
      return undefined
    },
    initialPageParam: 1,
  })

  // Auto-fetch when scrolling
  if (inView && hasNextPage && !isFetchingNextPage) {
    fetchNextPage()
  }

  const allPosts = data?.pages.flatMap(page => page.results) || []

  const handlePostCreated = () => {
    refetch()
    toast.success('Post created successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-secondary">Campus Feed</h1>
          <p className="text-gray-600 text-sm">Stay updated with what's happening on campus</p>
        </div>

        {/* Create Post Button */}
        <Button
          onClick={() => setIsCreateModalOpen(true)}
          className="w-full mb-6 group"
        >
          <Plus className="w-5 h-5 mr-2 group-hover:rotate-90 transition-transform" />
          Create a Post
        </Button>

        {/* AI Tag Filter */}
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold text-gray-700">AI-Tagged Posts</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tags.map((tag) => (
              <button
                key={tag.value}
                onClick={() => setSelectedTag(tag.value)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedTag === tag.value
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Feed */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : allPosts.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="flex flex-col items-center gap-3">
              <Sparkles className="w-12 h-12 text-gray-300" />
              <p className="text-gray-500">No posts yet</p>
              <Button onClick={() => setIsCreateModalOpen(true)} variant="outline">
                Be the first to post
              </Button>
            </div>
          </Card>
        ) : (
          <div className="space-y-4">
            {allPosts.map((post) => (
              <PostCard key={post.id} post={post} onDelete={() => refetch()} />
            ))}
            
            {/* Loading indicator */}
            {isFetchingNextPage && (
              <div className="flex justify-center py-4">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}
            
            {/* Infinite scroll trigger */}
            <div ref={ref} className="h-4" />
            
            {!hasNextPage && allPosts.length > 0 && (
              <p className="text-center text-gray-400 text-sm py-4">
                You've seen all posts
              </p>
            )}
          </div>
        )}

        {/* Create Post Modal */}
        <CreatePostModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSuccess={handlePostCreated}
        />
      </div>
    </div>
  )
}