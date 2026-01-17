import Skeleton from '../common/Skeleton'

const Watchlist = ({ watchlist, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <Skeleton className="h-6 w-32 mb-4" />
        <div className="flex flex-wrap gap-2">
          {[...Array(4)].map((_, i) => (
            <Skeleton key={i} className="h-8 w-16" />
          ))}
        </div>
      </div>
    )
  }

  if (!watchlist || watchlist.length === 0) return null

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
        <span className="mr-2">👀</span> Watchlist
      </h2>
      <div className="flex flex-wrap gap-2">
        {watchlist.map((symbol) => (
          <span
            key={symbol}
            className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-200 transition-colors cursor-pointer"
          >
            {symbol}
          </span>
        ))}
      </div>
    </div>
  )
}

export default Watchlist
