const severityConfig = {
  critical: { bg: 'bg-red-100', text: 'text-red-800', icon: '🚨' },
  high: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '⚠️' },
  medium: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: '⚡' },
  low: { bg: 'bg-blue-100', text: 'text-blue-800', icon: 'ℹ️' },
}

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const AlertItem = ({ alert }) => {
  const config = severityConfig[alert.severity] || severityConfig.low

  return (
    <div className="p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors">
      <div className="flex items-start space-x-3">
        <span className="text-lg">{config.icon}</span>
        <div className="flex-1">
          <p className="text-sm text-gray-900">{alert.message}</p>
          <div className="flex items-center mt-2 space-x-2">
            <span className={`px-2 py-0.5 rounded text-xs font-medium ${config.bg} ${config.text}`}>
              {alert.severity}
            </span>
            <span className="text-xs text-gray-500">{formatTime(alert.timestamp)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertItem
