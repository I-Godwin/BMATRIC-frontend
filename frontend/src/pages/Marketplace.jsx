import { useState } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useInView } from 'react-intersection-observer'
import { Search, Filter, Plus, Loader2, Sparkles } from 'lucide-react'
import axios from '../lib/axios'
import MarketplaceCard from '../components/MarketplaceCard'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { Card } from '../components/ui/Card'
import Badge from '../components/ui/Badge'

export default function Marketplace() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const { ref, inView } = useInView()

  const categories = [
    { value: 'all', label: 'All Items' },
    { value: 'books', label: 'Books' },
    { value: 'gadgets', label: 'Gadgets' },
    { value: 'hostel', label: 'Hostel Items' },
    { value: 'others', label: 'Others' },
  ]

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, refetch } = useInfiniteQuery({
    queryKey: ['marketplace', selectedCategory, searchTerm],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await axios.get('/marketplace/items/', {
        params: {
          page: pageParam,
          category: selectedCategory !== 'all' ? selectedCategory : undefined,
          search: searchTerm || undefined,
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

  if (inView && hasNextPage && !isFetchingNextPage) {
    fetchNextPage()
  }

  const allItems = data?.pages.flatMap(page => page.results) || []

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-secondary">Marketplace</h1>
          <p className="text-gray-600 text-sm">Buy and sell items with verified students</p>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              placeholder="Search items..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button onClick={() => {/* Open create listing modal */}}>
            <Plus className="w-4 h-4 mr-2" />
            Sell
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <Card className="p-4 mb-6 animate-fade-in">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.value}
                  onClick={() => setSelectedCategory(category.value)}
                  className={`px-3 py-1 rounded-full text-sm transition-all ${
                    selectedCategory === category.value
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </Card>
        )}

        {/* AI Price Tips */}
        {allItems.length > 0 && (
          <div className="mb-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <h3 className="font-semibold">AI Price Insights</h3>
            </div>
            <p className="text-sm text-gray-600">
              Based on similar items, prices range from ₦5,000 - ₦50,000 in this category.
              {selectedCategory === 'books' && " Textbooks typically sell at 40-60% of original price."}
            </p>
          </div>
        )}

        {/* Items Grid */}
        {isLoading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : allItems.length === 0 ? (
          <Card className="p-8 text-center">
            <p className="text-gray-500">No items found</p>
            <Button variant="outline" className="mt-4">
              List an Item
            </Button>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {allItems.map((item) => (
                <MarketplaceCard key={item.id} item={item} />
              ))}
            </div>
            
            {isFetchingNextPage && (
              <div className="flex justify-center py-4">
                <Loader2 className="w-6 h-6 animate-spin text-primary" />
              </div>
            )}
            
            <div ref={ref} className="h-4" />
          </>
        )}
      </div>
    </div>
  )
}