import Skeleton from '../common/Skeleton'
import { formatCurrency, formatPercent } from './formatters'

const PortfolioSummaryCard = ({ portfolio, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <Skeleton className="h-4 w-32 mb-4" />
        <Skeleton className="h-12 w-48 mb-2" />
        <Skeleton className="h-6 w-40" />
      </div>
    )
  }

  if (!portfolio) return null

  const isPositive = portfolio.totalChange >= 0

  return (
    <div className="bg-gradient-to-br from-pulse-primary to-pulse-secondary rounded-xl shadow-lg p-6 text-white">
      <h2 className="text-sm font-medium text-white/80 mb-1">Total Portfolio Value</h2>
      <p className="text-4xl font-bold mb-2">${formatCurrency(portfolio.totalValue)}</p>
      <div className={`inline-flex items-center px-3 py-1 rounded-full ${isPositive ? 'bg-green-500/20' : 'bg-red-500/20'}`}>
        <span className="text-sm font-medium">
          {isPositive ? '↑' : '↓'} ${formatCurrency(Math.abs(portfolio.totalChange))}
          <span className="ml-1">({formatPercent(portfolio.totalChangePercent)})</span>
        </span>
      </div>
    </div>
  )
}

export default PortfolioSummaryCard
