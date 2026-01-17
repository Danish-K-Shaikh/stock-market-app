const AssetCard = ({ asset, isGainer }) => {
  const changeColor = isGainer ? 'text-green-600' : 'text-red-600'
  const changeBg = isGainer ? 'bg-green-50' : 'bg-red-50'

  return (
    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-pulse-light flex items-center justify-center">
          <span className="text-pulse-primary font-bold text-sm">{asset.symbol?.slice(0, 2)}</span>
        </div>
        <div>
          <p className="font-medium text-gray-900">{asset.symbol}</p>
          <p className="text-sm text-gray-500 truncate max-w-[120px]">{asset.name}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-medium text-gray-900">
          ${(asset.currentPrice || asset.price)?.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </p>
        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${changeBg} ${changeColor}`}>
          {asset.changePercent >= 0 ? '+' : ''}{asset.changePercent?.toFixed(2)}%
        </span>
      </div>
    </div>
  )
}

export default AssetCard
