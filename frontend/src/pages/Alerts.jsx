import { useState, useMemo } from 'react'
import { useData } from '../context'
import { ErrorAlert } from '../components/common'
import {
  severityConfig,
  AlertCard,
  SeverityFilter,
  StatsCard,
  AlertSkeleton,
} from '../components/alerts'

const SEVERITIES = [
  { value: 'critical', config: severityConfig.critical },
  { value: 'high', config: severityConfig.high },
  { value: 'medium', config: severityConfig.medium },
  { value: 'low', config: severityConfig.low },
]

const STATS_CONFIG = [
  { key: 'total', icon: '🔔', label: 'Total Alerts', color: 'text-gray-900' },
  { key: 'critical', icon: '🚨', label: 'Critical', color: 'text-red-600' },
  { key: 'high', icon: '⚠️', label: 'High', color: 'text-orange-600' },
  { key: 'medium', icon: '⚡', label: 'Medium', color: 'text-yellow-600' },
  { key: 'actionRequired', icon: '⚡', label: 'Action Required', color: 'text-red-600' },
]

const AlertsStats = ({ counts }) => (
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
    {STATS_CONFIG.map(({ key, icon, label, color }) => (
      <StatsCard key={key} icon={icon} label={label} value={counts[key]} color={color} />
    ))}
  </div>
)

const GroupedAlertsList = ({ severities, groupedAlerts }) => (
  <div className="space-y-8">
    {severities.map(({ value, config }) => {
      const alerts = groupedAlerts[value]
      if (alerts.length === 0) return null

      return (
        <div key={value}>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <span className="mr-2">{config.icon}</span>
            {config.label} Alerts
            <span className="ml-2 text-sm font-normal text-gray-500">({alerts.length})</span>
          </h2>
          <div className="space-y-3">
            {alerts.map((alert) => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>
        </div>
      )
    })}
  </div>
)

const FilteredAlertsList = ({ alerts, selectedSeverity }) => (
  <div className="space-y-3">
    {alerts.map((alert) => (
      <AlertCard key={alert.id} alert={alert} />
    ))}
    {alerts.length === 0 && (
      <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
        <p className="text-gray-500">No {selectedSeverity} alerts</p>
      </div>
    )}
  </div>
)

const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <AlertSkeleton key={i} />
    ))}
  </div>
)

const Alerts = () => {
  const { alerts, loading, errors, retryAlerts } = useData()
  const [selectedSeverity, setSelectedSeverity] = useState('all')

  const isLoading = loading.alerts
  const error = errors.alerts

  const counts = useMemo(() => ({
    total: alerts.length,
    critical: alerts.filter((a) => a.severity === 'critical').length,
    high: alerts.filter((a) => a.severity === 'high').length,
    medium: alerts.filter((a) => a.severity === 'medium').length,
    low: alerts.filter((a) => a.severity === 'low').length,
    actionRequired: alerts.filter((a) => a.actionRequired).length,
  }), [alerts])

  const filteredAlerts = useMemo(() => {
    if (selectedSeverity === 'all') return alerts
    return alerts.filter((a) => a.severity === selectedSeverity)
  }, [alerts, selectedSeverity])

  const groupedAlerts = useMemo(() => {
    return SEVERITIES.reduce((groups, { value }) => {
      groups[value] = filteredAlerts.filter((a) => a.severity === value)
      return groups
    }, {})
  }, [filteredAlerts])

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Alerts</h1>
        <ErrorAlert message={error} onRetry={retryAlerts} />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Alerts</h1>

      {!isLoading && <AlertsStats counts={counts} />}

      <div className="mb-6">
        <SeverityFilter
          severities={SEVERITIES}
          selected={selectedSeverity}
          onChange={setSelectedSeverity}
          counts={counts}
        />
      </div>

      {isLoading ? (
        <LoadingSkeleton />
      ) : selectedSeverity === 'all' ? (
        <GroupedAlertsList severities={SEVERITIES} groupedAlerts={groupedAlerts} />
      ) : (
        <FilteredAlertsList alerts={filteredAlerts} selectedSeverity={selectedSeverity} />
      )}

      {!isLoading && filteredAlerts.length > 0 && (
        <div className="mt-6 text-center text-sm text-gray-500">
          Showing {filteredAlerts.length} of {alerts.length} alerts
        </div>
      )}
    </div>
  )
}

export default Alerts
