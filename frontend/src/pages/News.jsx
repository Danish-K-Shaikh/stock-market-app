import { useState, useMemo } from 'react'
import { useData } from '../context'
import { ErrorAlert, SearchInput } from '../components/common'
import {
  CategoryFilter,
  NewsCard,
  NewsSkeleton,
} from '../components/news'

const News = () => {
  const { news, loading, errors, retryNews } = useData()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const isLoading = loading.news
  const error = errors.news

  const categories = [
    { value: 'all', label: 'All', icon: '📰' },
    { value: 'macro', label: 'Macro', icon: '🌍' },
    { value: 'technology', label: 'Technology', icon: '💻' },
    { value: 'crypto', label: 'Crypto', icon: '₿' },
    { value: 'earnings', label: 'Earnings', icon: '📊' },
    { value: 'regulatory', label: 'Regulatory', icon: '⚖️' },
    { value: 'market', label: 'Market', icon: '📈' },
  ]

  // Filter news
  const filteredNews = useMemo(() => {
    let filtered = [...news]

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((n) => n.category === selectedCategory)
    }

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (n) =>
          n.title?.toLowerCase().includes(query) ||
          n.summary?.toLowerCase().includes(query) ||
          n.source?.toLowerCase().includes(query)
      )
    }

    return filtered
  }, [news, selectedCategory, searchQuery])

  // Stats
  const stats = useMemo(() => {
    const byCat = {}
    categories.forEach((c) => {
      if (c.value !== 'all') byCat[c.value] = 0
    })
    news.forEach((n) => {
      if (byCat[n.category] !== undefined) byCat[n.category]++
    })
    return byCat
  }, [news])

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">News</h1>
        <ErrorAlert message={error} onRetry={retryNews} />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">News</h1>

      {/* Search and Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />
        <SearchInput value={searchQuery} onChange={setSearchQuery} placeholder="Search news..." />
      </div>

      {/* Stats Cards */}
      {!isLoading && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          {categories.slice(1).map(({ value, label, icon }) => (
            <button
              key={value}
              onClick={() => setSelectedCategory(value)}
              className={`p-3 rounded-lg border text-center transition-colors ${
                selectedCategory === value
                  ? 'bg-pulse-primary text-white border-pulse-primary'
                  : 'bg-white border-gray-100 hover:bg-gray-50'
              }`}
            >
              <span className="text-xl">{icon}</span>
              <p className={`text-lg font-bold mt-1 ${selectedCategory === value ? 'text-white' : 'text-gray-900'}`}>
                {stats[value] || 0}
              </p>
              <p className={`text-xs ${selectedCategory === value ? 'text-white/80' : 'text-gray-500'}`}>
                {label}
              </p>
            </button>
          ))}
        </div>
      )}

      {/* News Grid */}
      {isLoading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <NewsSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-6">
            {filteredNews.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>

          {filteredNews.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-500">
                {searchQuery
                  ? `No news found matching "${searchQuery}"`
                  : 'No news available for this category'}
              </p>
            </div>
          )}

          {filteredNews.length > 0 && (
            <div className="mt-6 text-center text-sm text-gray-500">
              Showing {filteredNews.length} of {news.length} articles
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default News
