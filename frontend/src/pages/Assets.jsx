import { useState, useEffect, useCallback } from 'react'
import { getAssets } from '../services/api'
import { ErrorAlert, SearchInput, PageTransition, FadeIn } from '../components/common'
import {
  FilterButtons,
  SortHeader,
  AssetRow,
  TableSkeleton,
} from '../components/assets'

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50]

const Assets = () => {
  const [assets, setAssets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState({ key: 'symbol', direction: 'asc' })
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
    hasPrevPage: false,
  })
  const [stats, setStats] = useState({ total: 0, stocks: 0, crypto: 0 })

  const fetchAssets = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        sort: sort.key === 'price' ? 'currentPrice' : sort.key,
        order: sort.direction,
      }

      if (filter !== 'all') {
        params.type = filter === 'stocks' ? 'stock' : 'crypto'
      }

      if (search) {
        params.search = search
      }

      const response = await getAssets(params)
      const data = response.data

      setAssets(data.data || [])
      setPagination(data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        hasNextPage: false,
        hasPrevPage: false,
      })

      // Calculate stats from response or fetch separately
      if (data.stats) {
        setStats({
          total: data.stats.total || 0,
          stocks: data.stats.stocks || 0,
          crypto: data.stats.crypto || 0,
        })
      } else {
        // If no stats in response, use pagination totalItems
        setStats(prev => ({
          ...prev,
          total: data.pagination?.totalItems || 0,
        }))
      }
    } catch (err) {
      console.error('Error fetching assets:', err)
      setError('Failed to load assets. Please check if the backend server is running.')
    } finally {
      setLoading(false)
    }
  }, [currentPage, itemsPerPage, filter, search, sort])

  // Fetch stats on initial load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [stocksRes, cryptoRes] = await Promise.all([
          getAssets({ type: 'stock', limit: 1 }),
          getAssets({ type: 'crypto', limit: 1 }),
        ])
        setStats({
          total: (stocksRes.data.pagination?.totalItems || 0) + (cryptoRes.data.pagination?.totalItems || 0),
          stocks: stocksRes.data.pagination?.totalItems || 0,
          crypto: cryptoRes.data.pagination?.totalItems || 0,
        })
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
    fetchStats()
  }, [])

  // Fetch assets when params change
  useEffect(() => {
    fetchAssets()
  }, [fetchAssets])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [filter, search, sort])

  const handleSort = (key) => {
    setSort(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1)
  }

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter)
    setCurrentPage(1)
  }

  const handleSearchChange = (value) => {
    setSearch(value)
    setCurrentPage(1)
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Assets</h1>
        <ErrorAlert message={error} onRetry={fetchAssets} />
      </div>
    )
  }

  const { totalPages, totalItems } = pagination
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <PageTransition>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Assets</h1>

      {/* Filters and Search */}
      <FadeIn delay={0.1} className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <FilterButtons filter={filter} onFilterChange={handleFilterChange} />
        <SearchInput value={search} onChange={handleSearchChange} placeholder="Search by name or symbol..." />
      </FadeIn>

      {/* Stats Summary */}
      <FadeIn delay={0.2} className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
          <p className="text-sm text-gray-500">Total Assets</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-blue-600">{stats.stocks}</p>
          <p className="text-sm text-gray-500">Stocks</p>
        </div>
        <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
          <p className="text-2xl font-bold text-orange-600">{stats.crypto}</p>
          <p className="text-sm text-gray-500">Cryptocurrencies</p>
        </div>
      </FadeIn>

      {/* Assets Table */}
      <FadeIn delay={0.3}>
        {loading ? (
          <TableSkeleton />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4 text-left">
                    <SortHeader label="Asset" sortKey="symbol" currentSort={sort} onSort={handleSort} />
                  </th>
                  <th className="px-6 py-4 text-left">
                    <SortHeader label="Type" sortKey="type" currentSort={sort} onSort={handleSort} />
                  </th>
                  <th className="px-6 py-4 text-right">
                    <SortHeader label="Price" sortKey="price" currentSort={sort} onSort={handleSort} />
                  </th>
                  <th className="px-6 py-4 text-right">
                    <SortHeader label="Change" sortKey="changePercent" currentSort={sort} onSort={handleSort} />
                  </th>
                  <th className="px-6 py-4 text-right">
                    <SortHeader label="Volume" sortKey="volume" currentSort={sort} onSort={handleSort} />
                  </th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <AssetRow key={`${asset.type}-${asset.symbol}`} asset={asset} />
                ))}
                {assets.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      {search ? 'No assets found matching your search.' : 'No assets available.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Controls */}
          {totalItems > 0 && (
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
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
                  {search && ` matching "${search}"`}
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
        </div>
        )}
      </FadeIn>
    </PageTransition>
  )
}

export default Assets
