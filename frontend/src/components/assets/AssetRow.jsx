const AssetRow = ({ asset }) => {
  const isPositive = asset.changePercent >= 0
  const changeColor = isPositive ? 'text-green-600' : 'text-red-600'
  const changeBg = isPositive ? 'bg-green-50' : 'bg-red-50'
  const price = asset.currentPrice || asset.price

  const formatPrice = (price) => {
    if (price >= 1000) {
      return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
    }
    return price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 6 })
  }

  const formatVolume = (volume) => {
    if (volume >= 1e9) return `${(volume / 1e9).toFixed(2)}B`
    if (volume >= 1e6) return `${(volume / 1e6).toFixed(2)}M`
    if (volume >= 1e3) return `${(volume / 1e3).toFixed(2)}K`
    return volume.toLocaleString()
  }

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-pulse-light flex items-center justify-center flex-shrink-0">
            <span className="text-pulse-primary font-bold text-sm">
              {asset.symbol?.slice(0, 2)}
            </span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{asset.symbol}</p>
            <p className="text-sm text-gray-500 truncate max-w-[150px]">{asset.name}</p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
          asset.type === 'stock' ? 'bg-blue-100 text-blue-800' : 'bg-orange-100 text-orange-800'
        }`}>
          {asset.type === 'stock' ? '📈 Stock' : '₿ Crypto'}
        </span>
      </td>
      <td className="px-6 py-4 text-right font-medium text-gray-900">
        ${formatPrice(price)}
      </td>
      <td className="px-6 py-4 text-right">
        <span className={`inline-flex items-center px-2 py-1 rounded text-sm font-medium ${changeBg} ${changeColor}`}>
          {isPositive ? '↑' : '↓'} {isPositive ? '+' : ''}{asset.changePercent?.toFixed(2)}%
        </span>
      </td>
      <td className="px-6 py-4 text-right text-gray-600">
        {formatVolume(asset.volume)}
      </td>
    </tr>
  )
}

export default AssetRow
