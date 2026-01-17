import { useState, useMemo } from 'react'
import { useData } from '../context'
import { ErrorAlert, SearchInput } from '../components/common'
import {
  FilterButtons,
  SortHeader,
  AssetRow,
  TableSkeleton,
} from '../components/assets'

const Assets = () => {
  const { stocks, crypto, loading, errors, retryAssets } = useData()
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [sort, setSort] = useState({ key: 'symbol', direction: 'asc' })

  const isLoading = loading.assets
  const error = errors.assets

  const handleSort = (key) => {
    setSort(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  // Filter and sort assets
  const filteredAssets = useMemo(() => {
    let assets = []

    if (filter === 'all') {
      assets = [...stocks, ...crypto]
    } else if (filter === 'stocks') {
      assets = [...stocks]
    } else {
      assets = [...crypto]
    }

    // Apply search filter
    if (search) {
      const searchLower = search.toLowerCase()
      assets = assets.filter(
        a => a.symbol?.toLowerCase().includes(searchLower) ||
             a.name?.toLowerCase().includes(searchLower)
      )
    }

    // Apply sorting
    assets.sort((a, b) => {
      let aVal = sort.key === 'price' ? (a.currentPrice || a.price) : a[sort.key]
      let bVal = sort.key === 'price' ? (b.currentPrice || b.price) : b[sort.key]

      // Handle string comparison
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase()
        bVal = bVal.toLowerCase()
      }

      if (aVal < bVal) return sort.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sort.direction === 'asc' ? 1 : -1
      return 0
    })

    return assets
  }, [stocks, crypto, filter, search, sort])

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Assets</h1>
        <ErrorAlert message={error} onRetry={retryAssets} />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Assets</h1>

      {/* Filters and Search */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <FilterButtons filter={filter} onFilterChange={setFilter} />
        <SearchInput value={search} onChange={setSearch} placeholder="Search by name or symbol..." />
      </div>

      {/* Stats Summary */}
      {!isLoading && (
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <p className="text-2xl font-bold text-gray-900">{stocks.length + crypto.length}</p>
            <p className="text-sm text-gray-500">Total Assets</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <p className="text-2xl font-bold text-blue-600">{stocks.length}</p>
            <p className="text-sm text-gray-500">Stocks</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 text-center">
            <p className="text-2xl font-bold text-orange-600">{crypto.length}</p>
            <p className="text-sm text-gray-500">Cryptocurrencies</p>
          </div>
        </div>
      )}

      {/* Assets Table */}
      {isLoading ? (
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
                {filteredAssets.map((asset) => (
                  <AssetRow key={`${asset.type}-${asset.symbol}`} asset={asset} />
                ))}
                {filteredAssets.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">
                      {search ? 'No assets found matching your search.' : 'No assets available.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Results count */}
          {filteredAssets.length > 0 && (
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 text-sm text-gray-500">
              Showing {filteredAssets.length} {filteredAssets.length === 1 ? 'asset' : 'assets'}
              {search && ` matching "${search}"`}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Assets
