import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import { getAlerts, getAlertsStats } from '../services/api'
import { ErrorAlert, PageTransition, FadeIn } from '../components/common'
import {
  severityConfig,
  AlertCard,
  SeverityFilter,
  StatsCard,
  AlertSkeleton,
} from '../components/alerts'

const ITEMS_PER_PAGE_OPTIONS = [10, 25, 50]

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

const AlertsStats = ({ counts, loading }) => (
  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
    {STATS_CONFIG.map(({ key, icon, label, color }) => (
      <StatsCard
        key={key}
        icon={icon}
        label={label}
        value={loading ? '-' : counts[key]}
        color={color}
      />
    ))}
  </div>
)

const AlertsList = ({ alerts, selectedSeverity }) => (
  <motion.div
    initial="hidden"
    animate="visible"
    variants={{
      hidden: { opacity: 0 },
      visible: {
        opacity: 1,
        transition: { staggerChildren: 0.05 },
      },
    }}
    className="space-y-3"
  >
    {alerts.map((alert) => (
      <motion.div
        key={alert.id}
        variants={{
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
        }}
      >
        <AlertCard alert={alert} />
      </motion.div>
    ))}
    {alerts.length === 0 && (
      <div className="text-center py-12 bg-white rounded-xl border border-gray-100">
        <p className="text-gray-500">
          {selectedSeverity === 'all' ? 'No alerts available' : `No ${selectedSeverity} alerts`}
        </p>
      </div>
    )}
  </motion.div>
)

const LoadingSkeleton = () => (
  <div className="space-y-4">
    {[...Array(5)].map((_, i) => (
      <AlertSkeleton key={i} />
    ))}
  </div>
)

const Alerts = () => {
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [selectedSeverity, setSelectedSeverity] = useState('all')
  const [currentPage, setCurrentPage] = useState(1)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    hasNextPage: false,
    hasPrevPage: false,
  })
  const [stats, setStats] = useState({
    total: 0,
    critical: 0,
    high: 0,
    medium: 0,
    low: 0,
    actionRequired: 0,
  })

  const fetchAlerts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const params = {
        page: currentPage,
        limit: itemsPerPage,
        sort: 'timestamp',
        order: 'desc',
      }

      if (selectedSeverity !== 'all') {
        params.severity = selectedSeverity
      }

      const response = await getAlerts(params)
      const data = response.data

      setAlerts(data.data || [])
      setPagination(data.pagination || {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        hasNextPage: false,
        hasPrevPage: false,
      })
    } catch (err) {
      console.error('Error fetching alerts:', err)
      setError('Failed to load alerts. Please check if the backend server is running.')
    } finally {
      setLoading(false)
    }
  }, [currentPage, itemsPerPage, selectedSeverity])

  // Fetch stats on initial load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await getAlertsStats()
        const data = response.data.data || response.data
        setStats({
          total: data.total || 0,
          critical: data.bySeverity?.critical || 0,
          high: data.bySeverity?.high || 0,
          medium: data.bySeverity?.medium || 0,
          low: data.bySeverity?.low || 0,
          actionRequired: data.actionRequired || 0,
        })
      } catch (err) {
        console.error('Error fetching stats:', err)
      }
    }
    fetchStats()
  }, [])

  // Fetch alerts when params change
  useEffect(() => {
    fetchAlerts()
  }, [fetchAlerts])

  // Reset to page 1 when severity filter changes
  useEffect(() => {
    setCurrentPage(1)
  }, [selectedSeverity])

  const handleSeverityChange = (severity) => {
    setSelectedSeverity(severity)
    setCurrentPage(1)
  }

  const handlePageChange = (page) => {
    setCurrentPage(page)
  }

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value))
    setCurrentPage(1)
  }

  if (error) {
    return (
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Alerts</h1>
        <ErrorAlert message={error} onRetry={fetchAlerts} />
      </div>
    )
  }

  const { totalPages, totalItems } = pagination
  const startIndex = (currentPage - 1) * itemsPerPage + 1
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems)

  return (
    <PageTransition>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Alerts</h1>

      <FadeIn delay={0.1}>
        <AlertsStats counts={stats} loading={false} />
      </FadeIn>

      <FadeIn delay={0.2} className="mb-6">
        <SeverityFilter
          severities={SEVERITIES}
          selected={selectedSeverity}
          onChange={handleSeverityChange}
          counts={stats}
        />
      </FadeIn>

      {loading ? (
        <LoadingSkeleton />
      ) : (
        <>
          <AlertsList alerts={alerts} selectedSeverity={selectedSeverity} />

          {/* Pagination Controls */}
          {totalItems > 0 && (
            <div className="mt-6 bg-white rounded-xl border border-gray-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <span>Show</span>
                <select
                  value={itemsPerPage}
                  onChange={handleItemsPerPageChange}
                  className="border border-gray-200 rounded px-2 py-1 text-gray-700 focus:outline-none focus:ring-2 focus:ring-pulse-primary"
                >
                  {ITEMS_PER_PAGE_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <span>per page</span>
                <span className="mx-2">|</span>
                <span>
                  Showing {startIndex}-{endIndex} of {totalItems} alerts
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => handlePageChange(1)}
                  disabled={currentPage === 1}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  First
                </button>
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={!pagination.hasPrevPage}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Prev
                </button>

                {/* Page numbers */}
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-3 py-1 rounded border text-sm ${
                        currentPage === pageNum
                          ? 'bg-pulse-primary text-white border-pulse-primary'
                          : 'border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      {pageNum}
                    </button>
                  )
                })}

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={!pagination.hasNextPage}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Next
                </button>
                <button
                  onClick={() => handlePageChange(totalPages)}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1 rounded border border-gray-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100"
                >
                  Last
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </PageTransition>
  )
}

export default Alerts
