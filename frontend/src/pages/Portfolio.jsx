import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { useData, useSubscription } from '../context'
import { ErrorAlert, PageTransition, FadeIn } from '../components/common'
import {
  PortfolioSummaryCard,
  AssetHoldingCard,
  AllocationChart,
  PerformanceStats,
  Watchlist,
  HoldingsSkeleton,
} from '../components/portfolio'

const SUBSCRIPTIONS = ['portfolio']

const Portfolio = () => {
  const { portfolio, loading, errors, retryPortfolio } = useData()

  // Subscribe to portfolio data on mount, unsubscribe on unmount
  useSubscription(useMemo(() => SUBSCRIPTIONS, []))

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
    <PageTransition>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Portfolio</h1>

      {/* Summary Card */}
      <FadeIn delay={0.1} className="mb-6">
        <PortfolioSummaryCard portfolio={portfolio} loading={isLoading} />
      </FadeIn>

      {/* Performance Stats */}
      <FadeIn delay={0.2} className="mb-6">
        <PerformanceStats portfolio={portfolio} loading={isLoading} />
      </FadeIn>

      {/* Chart and Watchlist */}
      <FadeIn delay={0.3} className="grid lg:grid-cols-2 gap-6 mb-6">
        <AllocationChart assets={portfolio?.assets} loading={isLoading} />
        <Watchlist watchlist={portfolio?.watchlist} loading={isLoading} />
      </FadeIn>

      {/* Holdings */}
      <FadeIn delay={0.4} className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <span className="mr-2">💼</span> Your Holdings
        </h2>
        {isLoading ? (
          <HoldingsSkeleton />
        ) : (
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 },
              },
            }}
            className="grid md:grid-cols-2 gap-4"
          >
            {portfolio?.assets?.map((asset) => (
              <motion.div
                key={asset.assetId}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
                }}
              >
                <AssetHoldingCard
                  asset={asset}
                  totalValue={portfolio.totalValue}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </FadeIn>
    </PageTransition>
  )
}

export default Portfolio
