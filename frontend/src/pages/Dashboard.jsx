import { useData } from '../context'
import { ErrorAlert } from '../components/common'
import {
  PortfolioCard,
  TopMoversSection,
  NewsFeedSection,
  AlertsSection,
} from '../components/dashboard'

const Dashboard = () => {
  const {
    dashboard,
    portfolio,
    loading,
    errors,
    retryDashboard,
    retryPortfolio,
  } = useData()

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
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard</h1>

      {/* Portfolio Summary */}
      <div className="mb-6">
        <PortfolioCard portfolio={portfolio} loading={isLoading} />
      </div>

      {/* Top Gainers & Losers */}
      <div className="mb-6">
        <TopMoversSection
          topGainers={dashboard?.topGainers}
          topLosers={dashboard?.topLosers}
          loading={isLoading}
        />
      </div>

      {/* News and Alerts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <NewsFeedSection news={dashboard?.recentNews} loading={isLoading} />
        <AlertsSection alerts={dashboard?.activeAlerts} loading={isLoading} />
      </div>
    </div>
  )
}

export default Dashboard
