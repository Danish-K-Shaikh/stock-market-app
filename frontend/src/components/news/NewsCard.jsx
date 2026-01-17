import ImpactBadge from './ImpactBadge'

const categoryConfig = {
  macro: { bg: 'bg-blue-100', text: 'text-blue-800', icon: '🌍' },
  technology: { bg: 'bg-purple-100', text: 'text-purple-800', icon: '💻' },
  crypto: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '₿' },
  earnings: { bg: 'bg-green-100', text: 'text-green-800', icon: '📊' },
  regulatory: { bg: 'bg-red-100', text: 'text-red-800', icon: '⚖️' },
  market: { bg: 'bg-gray-100', text: 'text-gray-800', icon: '📈' },
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now - date
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMins = Math.floor(diffMs / (1000 * 60))

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

const getSentimentColor = (sentiment) => {
  if (sentiment >= 0.7) return 'text-green-600'
  if (sentiment >= 0.5) return 'text-yellow-600'
  return 'text-red-600'
}

const NewsCard = ({ news }) => {
  const config = categoryConfig[news.category] || categoryConfig.market

  return (
    <article className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${config.bg} ${config.text}`}>
          <span className="mr-1">{config.icon}</span>
          {news.category}
        </span>
        <ImpactBadge impact={news.impact} />
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2 leading-snug">
        {news.title}
      </h3>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {news.summary}
      </p>

      {/* Affected Assets */}
      {news.affectedAssets && news.affectedAssets.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {news.affectedAssets.map((asset) => (
            <span
              key={asset}
              className="px-2 py-0.5 bg-pulse-light text-pulse-primary text-xs font-medium rounded"
            >
              {asset}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-3 text-sm text-gray-500">
          <span className="font-medium">{news.source}</span>
          <span>•</span>
          <span>{formatTime(news.timestamp)}</span>
        </div>
        {news.sentiment !== undefined && (
          <div className="flex items-center space-x-1">
            <span className="text-xs text-gray-500">Sentiment:</span>
            <span className={`text-sm font-medium ${getSentimentColor(news.sentiment)}`}>
              {(news.sentiment * 100).toFixed(0)}%
            </span>
          </div>
        )}
      </div>
    </article>
  )
}

export default NewsCard
