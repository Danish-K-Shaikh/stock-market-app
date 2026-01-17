import { useMemo } from 'react'
import { useData, useSubscription } from '../context'
import { ErrorAlert, PageTransition, FadeIn } from '../components/common'
import {
  PortfolioCard,
  TopMoversSection,
  NewsFeedSection,
  AlertsSection,
} from '../components/dashboard'

const SUBSCRIPTIONS = ['dashboard', 'portfolio']

const Dashboard = () => {
  const {
    dashboard,
    portfolio,
    loading,
    errors,
    retryDashboard,
    retryPortfolio,
  } = useData()

  // Subscribe to dashboard and portfolio data on mount, unsubscribe on unmount
  useSubscription(useMemo(() => SUBSCRIPTIONS, []))

  const isLoading = loading.dashboard || loading.portfolio
  const error = errors.dashboard || errors.portfolio

  const handleRetry = () => {
    if (errors.dashboard) retryDashboard()
    if (errors.portfolio) retryPortfolio()
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>
        <ErrorAlert message={error} onRetry={handleRetry} />
      </div>
    )
  }

  return (
    <PageTransition>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Portfolio Summary */}
      <FadeIn delay={0.1} className="mb-6">
        <PortfolioCard portfolio={portfolio} loading={isLoading} />
      </FadeIn>

      {/* Top Gainers & Losers */}
      <FadeIn delay={0.2} className="mb-6">
        <TopMoversSection
          topGainers={dashboard?.topGainers}
          topLosers={dashboard?.topLosers}
          loading={isLoading}
        />
      </FadeIn>

      {/* News and Alerts */}
      <FadeIn delay={0.3}>
        <div className="grid lg:grid-cols-2 gap-6">
          <NewsFeedSection news={dashboard?.recentNews} loading={isLoading} />
          <AlertsSection alerts={dashboard?.activeAlerts} loading={isLoading} />
        </div>
      </FadeIn>
    </PageTransition>
  )
}

export default Dashboard
