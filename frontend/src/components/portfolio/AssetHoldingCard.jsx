import { formatCurrency, formatPercent } from './formatters'

const AssetHoldingCard = ({ asset, totalValue }) => {
  const isPositive = asset.changePercent >= 0
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600'
  const changeBg = isPositive ? 'bg-green-50' : 'bg-red-50'
  const allocation = ((asset.value / totalValue) * 100).toFixed(1)

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full bg-pulse-light flex items-center justify-center">
            <span className="text-pulse-primary font-bold">{asset.assetId?.slice(0, 2)}</span>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{asset.assetId}</h3>
            <p className="text-sm text-gray-500">{asset.quantity} units</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">${formatCurrency(asset.value)}</p>
          <p className="text-sm text-gray-500">{allocation}% of portfolio</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500 mb-1">Current Price</p>
          <p className="font-medium text-gray-900">${formatCurrency(asset.currentPrice)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Avg Buy Price</p>
          <p className="font-medium text-gray-900">${formatCurrency(asset.avgBuyPrice)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">P&L</p>
          <div className={`inline-flex items-center px-2 py-0.5 rounded ${changeBg}`}>
            <span className={`text-sm font-medium ${changeColor}`}>
              {isPositive ? '↑' : '↓'} {formatPercent(asset.changePercent)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AssetHoldingCard
