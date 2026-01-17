import { severityConfig } from './severityConfig'
import AlertImpactBadge from './AlertImpactBadge'

const formatTime = (timestamp) => {
  const date = new Date(timestamp)
  const now = new Date()
  const diffMs = now - date
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60))
  const diffMins = Math.floor(diffMs / (1000 * 60))

  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })
}

const AlertCard = ({ alert }) => {
  const config = severityConfig[alert.severity] || severityConfig.low

  return (
    <div className={`rounded-xl border p-4 ${config.bg} ${config.border} hover:shadow-md transition-shadow`}>
      <div className="flex items-start space-x-3">
        <span className="text-2xl">{config.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${config.badge}`}>
                {alert.severity}
              </span>
              {alert.type && (
                <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                  {alert.type.replace(/_/g, ' ')}
                </span>
              )}
            </div>
            {alert.actionRequired && (
              <span className="px-2 py-0.5 rounded text-xs font-medium bg-red-600 text-white">
                Action Required
              </span>
            )}
          </div>

          {alert.title && (
            <h3 className="font-semibold text-gray-900 mb-1">{alert.title}</h3>
          )}

          <p className="text-sm text-gray-700 mb-3">{alert.message}</p>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            {alert.assetId && (
              <span className="px-2 py-0.5 bg-pulse-light text-pulse-primary rounded text-xs font-medium">
                {alert.assetId}
              </span>
            )}
            {alert.affectedAssets && alert.affectedAssets.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {alert.affectedAssets.map((asset) => (
                  <span
                    key={asset}
                    className="px-2 py-0.5 bg-pulse-light text-pulse-primary rounded text-xs font-medium"
                  >
                    {asset}
                  </span>
                ))}
              </div>
            )}
            {alert.impact && <AlertImpactBadge impact={alert.impact} />}
            {alert.aiCoreAccuracy && (
              <span className="text-xs text-gray-500">
                AI Accuracy: {(alert.aiCoreAccuracy * 100).toFixed(0)}%
              </span>
            )}
            <span className="text-xs text-gray-500">{formatTime(alert.timestamp)}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AlertCard
