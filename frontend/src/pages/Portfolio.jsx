import { useData } from '../context'
import { ErrorAlert } from '../components/common'
import {
  PortfolioSummaryCard,
  AssetHoldingCard,
  AllocationChart,
  PerformanceStats,
  Watchlist,
  HoldingsSkeleton,
} from '../components/portfolio'

const Portfolio = () => {
  const { portfolio, loading, errors, retryPortfolio } = useData()

  const isLoading = loading.portfolio
  const error = errors.portfolio

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Portfolio</h1>
        <ErrorAlert message={error} onRetry={retryPortfolio} />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Portfolio</h1>

      {/* Summary Card */}
      <div className="mb-6">
        <PortfolioSummaryCard portfolio={portfolio} loading={isLoading} />
      </div>

      {/* Performance Stats */}
      <div className="mb-6">
        <PerformanceStats portfolio={portfolio} loading={isLoading} />
      </div>

      {/* Chart and Watchlist */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <AllocationChart assets={portfolio?.assets} loading={isLoading} />
        <Watchlist watchlist={portfolio?.watchlist} loading={isLoading} />
      </div>

      {/* Holdings */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">💼</span> Your Holdings
        </h2>
        {isLoading ? (
          <HoldingsSkeleton />
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {portfolio?.assets?.map((asset) => (
              <AssetHoldingCard
                key={asset.assetId}
                asset={asset}
                totalValue={portfolio.totalValue}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Portfolio
