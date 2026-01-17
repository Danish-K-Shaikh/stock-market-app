const categoryColors = {
  macro: 'bg-blue-100 text-blue-800',
  technology: 'bg-purple-100 text-purple-800',
  crypto: 'bg-orange-100 text-orange-800',
  earnings: 'bg-green-100 text-green-800',
  regulatory: 'bg-red-100 text-red-800',
  market: 'bg-gray-100 text-gray-800',
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const NewsItem = ({ news }) => {
  return (
    <div className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1 pr-4">
          <h3 className="font-medium text-gray-900 text-sm leading-snug">{news.title}</h3>
          <div className="flex items-center mt-2 space-x-2">
            <span className="text-xs text-gray-500">{news.source}</span>
            <span className="text-gray-300">•</span>
            <span className="text-xs text-gray-500">{formatTime(news.timestamp)}</span>
          </div>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-medium whitespace-nowrap ${categoryColors[news.category] || categoryColors.market}`}>
          {news.category}
        </span>
      </div>
    </div>
  )
}

export default NewsItem
