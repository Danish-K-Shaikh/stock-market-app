import Skeleton from '../common/Skeleton'
import AssetCard from './AssetCard'

const TopMoversSection = ({ topGainers, topLosers, loading }) => {
  if (loading) {
    return (
      <div className="grid md:grid-cols-2 gap-6">
        {[0, 1].map((i) => (
          <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <Skeleton className="h-6 w-32 mb-4" />
            <div className="space-y-3">
              {[0, 1, 2].map((j) => (
                <Skeleton key={j} className="h-16 w-full" />
              ))}
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Top Gainers */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-green-500 mr-2">📈</span> Top Gainers
        </h2>
        <div className="space-y-3">
          {topGainers?.slice(0, 3).map((asset) => (
            <AssetCard key={asset.symbol} asset={asset} isGainer={true} />
          ))}
          {(!topGainers || topGainers.length === 0) && (
            <p className="text-gray-500 text-center py-4">No data available</p>
          )}
        </div>
      </div>

      {/* Top Losers */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="text-red-500 mr-2">📉</span> Top Losers
        </h2>
        <div className="space-y-3">
          {topLosers?.slice(0, 3).map((asset) => (
            <AssetCard key={asset.symbol} asset={asset} isGainer={false} />
          ))}
          {(!topLosers || topLosers.length === 0) && (
            <p className="text-gray-500 text-center py-4">No data available</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default TopMoversSection
