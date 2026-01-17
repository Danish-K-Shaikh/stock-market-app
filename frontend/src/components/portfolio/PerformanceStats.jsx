import Skeleton from '../common/Skeleton'
import { formatCurrency, formatPercent } from './formatters'

const PerformanceStats = ({ portfolio, loading }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg border border-gray-100 p-4">
            <Skeleton className="h-4 w-20 mb-2" />
            <Skeleton className="h-6 w-24" />
          </div>
        ))}
      </div>
    )
  }

  if (!portfolio) return null

  const bestPerformer = portfolio.assets?.reduce((best, asset) =>
    asset.changePercent > (best?.changePercent || -Infinity) ? asset : best
  , null)

  const worstPerformer = portfolio.assets?.reduce((worst, asset) =>
    asset.changePercent < (worst?.changePercent || Infinity) ? asset : worst
  , null)

  const totalInvested = portfolio.assets?.reduce((sum, asset) =>
    sum + (asset.avgBuyPrice * asset.quantity)
  , 0)

  const totalGain = portfolio.totalValue - totalInvested

  const stats = [
    {
      label: 'Total Invested',
      value: `$${formatCurrency(totalInvested)}`,
      icon: '💰',
    },
    {
      label: 'Total Gain/Loss',
      value: `$${formatCurrency(Math.abs(totalGain))}`,
      icon: totalGain >= 0 ? '📈' : '📉',
      color: totalGain >= 0 ? 'text-green-600' : 'text-red-600',
    },
    {
      label: 'Best Performer',
      value: bestPerformer ? `${bestPerformer.assetId} (${formatPercent(bestPerformer.changePercent)})` : 'N/A',
      icon: '🏆',
      color: 'text-green-600',
    },
    {
      label: 'Needs Attention',
      value: worstPerformer ? `${worstPerformer.assetId} (${formatPercent(worstPerformer.changePercent)})` : 'N/A',
      icon: '⚠️',
      color: worstPerformer?.changePercent < 0 ? 'text-red-600' : 'text-green-600',
    },
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-white rounded-lg border border-gray-100 p-4">
          <div className="flex items-center space-x-2 mb-1">
            <span>{stat.icon}</span>
            <p className="text-xs text-gray-500">{stat.label}</p>
          </div>
          <p className={`font-semibold ${stat.color || 'text-gray-900'}`}>{stat.value}</p>
        </div>
      ))}
    </div>
  )
}

export default PerformanceStats
