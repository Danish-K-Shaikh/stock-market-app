import Skeleton from '../common/Skeleton'
import AlertItem from './AlertItem'

const AlertsSection = ({ alerts, loading }) => {
  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <Skeleton className="h-6 w-40 mb-4" />
        <div className="space-y-4">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="p-4 border-b border-gray-100">
              <Skeleton className="h-4 w-full mb-2" />
              <Skeleton className="h-3 w-24" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="p-6 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
          <span className="mr-2">🔔</span> Active Alerts
        </h2>
      </div>
      <div>
        {alerts?.slice(0, 5).map((alert, index) => (
          <AlertItem key={alert.id || index} alert={alert} />
        ))}
        {(!alerts || alerts.length === 0) && (
          <p className="text-gray-500 text-center py-8">No active alerts</p>
        )}
      </div>
    </div>
  )
}

export default AlertsSection
