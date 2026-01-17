import Skeleton from '../common/Skeleton'

const PortfolioCard = ({ portfolio, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <Skeleton className="h-4 w-32 mb-4" />
        <Skeleton className="h-10 w-48 mb-2" />
        <Skeleton className="h-6 w-40" />
      </div>
    )
  }

  if (!portfolio) return null

  const isPositive = portfolio.totalChange >= 0
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600'
  const changeBg = isPositive ? 'bg-green-50' : 'bg-red-50'

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <h2 className="text-sm font-medium text-gray-500 mb-1">Total Portfolio Value</h2>
      <p className="text-3xl font-bold text-gray-900">
        ${portfolio.totalValue?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <div className={`inline-flex items-center mt-2 px-3 py-1 rounded-full ${changeBg}`}>
        <span className={`text-sm font-medium ${changeColor}`}>
          {isPositive ? '↑' : '↓'} ${Math.abs(portfolio.totalChange)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          <span className="ml-1">
            ({isPositive ? '+' : ''}{portfolio.totalChangePercent?.toFixed(2)}%)
          </span>
        </span>
      </div>
    </div>
  )
}

export default PortfolioCard
