import { useState, useEffect, useCallback } from 'react'
import { getNews, getNewsStats } from '../services/api'
import { ErrorAlert, SearchInput, PageTransition, FadeIn, StaggerContainer, StaggerItem } from '../components/common'
import {
  CategoryFilter,
  NewsCard,
  NewsSkeleton,
} from '../components/news'

const ITEMS_PER_PAGE_OPTIONS = [6, 12, 24]

const CATEGORIES = [
  { value: 'all', label: 'All', icon: '📰' },
  { value: 'macro', label: 'Macro', icon: '🌍' },
  { value: 'technology', label: 'Technology', icon: '💻' },
  { value: 'crypto', label: 'Crypto', icon: '₿' },
  { value: 'earnings', label: 'Earnings', icon: '📊' },
  { value: 'regulatory', label: 'Regulatory', icon: '⚖️' },
  { value: 'market', label: 'Market', icon: '📈' },
]

const News = () => {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(6)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
    hasPrevPage: false,
  })
  const [stats, setStats] = useState({})

  const fetchNews = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        sort: 'publishedAt',
        order: 'desc',
      }

      if (selectedCategory !== 'all') {
        params.category = selectedCategory
      }

      if (searchQuery) {
        params.search = searchQuery
      }

      const response = await getNews(params)
      const data = response.data

      setNews(data.data || [])
      setPagination(data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        hasNextPage: false,
        hasPrevPage: false,
      })
    } catch (err) {
      console.error('Error fetching news:', err)
      setError('Failed to load news. Please check if the backend server is running.')
    } finally {
      setLoading(false)
    }
  }, [currentPage, itemsPerPage, selectedCategory, searchQuery])

  // Fetch category stats on initial load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getNewsStats()
        const data = response.data.data || response.data
        setStats(data.byCategory || {})
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
    fetchStats()
  }, [])

  // Fetch news when params change
  useEffect(() => {
    fetchNews()
  }, [fetchNews])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategory, searchQuery])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  const handleSearchChange = (value) => {
    setSearchQuery(value)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1)
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">News</h1>
        <ErrorAlert message={error} onRetry={fetchNews} />
      </div>
    )
  }

  const { totalPages, totalItems } = pagination
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <PageTransition>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">News</h1>

      {/* Stats Cards */}
      <FadeIn delay={0.2} className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
        {CATEGORIES.slice(1).map(({ value, label, icon }) => (
          <button
            key={value}
            onClick={() => handleCategoryChange(value)}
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
      </FadeIn>

      {/* Search and Filter */}
      <FadeIn delay={0.1} className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
        <CategoryFilter
          categories={CATEGORIES}
          selected={selectedCategory}
          onChange={handleCategoryChange}
        />
        <SearchInput value={searchQuery} onChange={handleSearchChange} placeholder="Search news..." />
      </FadeIn>

      {/* News Grid */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-6">
          {[...Array(4)].map((_, i) => (
            <NewsSkeleton key={i} />
          ))}
        </div>
      ) : (
        <>
          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.05}>
            {news.map((item) => (
              <StaggerItem key={item.id}>
                <NewsCard news={item} />
              </StaggerItem>
            ))}
          </StaggerContainer>

          {news.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
              <p className="text-gray-500">
                {searchQuery
                  ? `No news found matching "${searchQuery}"`
                  : 'No news available for this category'}
              </p>
            </div>
          )}

          {/* Pagination Controls */}
          {totalItems > 0 && (
            <div className="mt-6 bg-white rounded-xl border border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Show</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-200 rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-pulse-primary"
                >
                  {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <span>per page</span>
                <span className="mx-2">|</span>
                <span>
                  Showing {startIndex}-{endIndex} of {totalItems}
                  {searchQuery && ` matching "${searchQuery}"`}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  First
                </button>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Prev
                </button>

                {/* Page numbers */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-3 py-1 rounded border text-sm ${
                        currentPage === pageNum
                          ? 'bg-pulse-primary text-white border-pulse-primary'
                          : 'border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Next
                </button>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Last
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </PageTransition>
  )
}

export default News
