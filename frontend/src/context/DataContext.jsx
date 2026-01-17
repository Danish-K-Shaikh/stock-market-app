import { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react'
import {
  getDashboard,
  getPortfolio,
  getStocks,
  getCrypto,
  getNews,
  getAlerts,
} from '../services/api'

const DataContext = createContext(null)

const POLLING_INTERVAL = 30000 // 30 seconds

export const DataProvider = ({ children }) => {
  const [dashboard, setDashboard] = useState(null)
  const [portfolio, setPortfolio] = useState(null)
  const [stocks, setStocks] = useState([])
  const [crypto, setCrypto] = useState([])
  const [news, setNews] = useState([])
  const [alerts, setAlerts] = useState([])
  const [loading, setLoading] = useState({
    dashboard: true,
    portfolio: true,
    assets: true,
    news: true,
    alerts: true,
  })
  const [errors, setErrors] = useState({
    dashboard: null,
    portfolio: null,
    assets: null,
    news: null,
    alerts: null,
  })
  const [lastUpdated, setLastUpdated] = useState(null)

  const intervalRef = useRef(null)

  const setLoadingFor = (key, value) => {
    setLoading((prev) => ({ ...prev, [key]: value }))
  }

  const setErrorFor = (key, value) => {
    setErrors((prev) => ({ ...prev, [key]: value }))
  }

  const fetchDashboard = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('dashboard', true)
    setErrorFor('dashboard', null)
    try {
      const response = await getDashboard()
      setDashboard(response.data.data || response.data)
    } catch (err) {
      console.error('Error fetching dashboard:', err)
      setErrorFor('dashboard', 'Failed to load dashboard data.')
    } finally {
      setLoadingFor('dashboard', false)
    }
  }, [])

  const fetchPortfolio = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('portfolio', true)
    setErrorFor('portfolio', null)
    try {
      const response = await getPortfolio()
      setPortfolio(response.data.data || response.data)
    } catch (err) {
      console.error('Error fetching portfolio:', err)
      setErrorFor('portfolio', 'Failed to load portfolio data.')
    } finally {
      setLoadingFor('portfolio', false)
    }
  }, [])

  const fetchAssets = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('assets', true)
    setErrorFor('assets', null)
    try {
      const [stocksRes, cryptoRes] = await Promise.all([getStocks(), getCrypto()])
      const stocksData = (stocksRes.data.data || stocksRes.data || []).map((s) => ({
        ...s,
        type: 'stock',
      }))
      const cryptoData = (cryptoRes.data.data || cryptoRes.data || []).map((c) => ({
        ...c,
        type: 'crypto',
      }))
      setStocks(stocksData)
      setCrypto(cryptoData)
    } catch (err) {
      console.error('Error fetching assets:', err)
      setErrorFor('assets', 'Failed to load assets data.')
    } finally {
      setLoadingFor('assets', false)
    }
  }, [])

  const fetchNews = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('news', true)
    setErrorFor('news', null)
    try {
      const response = await getNews()
      setNews(response.data.data || response.data || [])
    } catch (err) {
      console.error('Error fetching news:', err)
      setErrorFor('news', 'Failed to load news.')
    } finally {
      setLoadingFor('news', false)
    }
  }, [])

  const fetchAlerts = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('alerts', true)
    setErrorFor('alerts', null)
    try {
      const response = await getAlerts()
      setAlerts(response.data.data || response.data || [])
    } catch (err) {
      console.error('Error fetching alerts:', err)
      setErrorFor('alerts', 'Failed to load alerts.')
    } finally {
      setLoadingFor('alerts', false)
    }
  }, [])

  const fetchAllData = useCallback(async (silent = false) => {
    await Promise.all([
      fetchDashboard(silent),
      fetchPortfolio(silent),
      fetchAssets(silent),
      fetchNews(silent),
      fetchAlerts(silent),
    ])
    setLastUpdated(new Date())
  }, [fetchDashboard, fetchPortfolio, fetchAssets, fetchNews, fetchAlerts])

  const refreshData = useCallback(() => {
    fetchAllData(true) // Silent refresh (no loading spinners)
  }, [fetchAllData])

  // Initial data fetch
  useEffect(() => {
    fetchAllData(false)
  }, [fetchAllData])

  // Set up polling every 30 seconds
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      refreshData()
    }, POLLING_INTERVAL)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [refreshData])

  const value = {
    // Data
    dashboard,
    portfolio,
    stocks,
    crypto,
    news,
    alerts,
    // Loading states
    loading,
    // Errors
    errors,
    // Last updated timestamp
    lastUpdated,
    // Refresh functions
    refreshData,
    refreshDashboard: () => fetchDashboard(true),
    refreshPortfolio: () => fetchPortfolio(true),
    refreshAssets: () => fetchAssets(true),
    refreshNews: () => fetchNews(true),
    refreshAlerts: () => fetchAlerts(true),
    // Retry functions (with loading state)
    retryDashboard: () => fetchDashboard(false),
    retryPortfolio: () => fetchPortfolio(false),
    retryAssets: () => fetchAssets(false),
    retryNews: () => fetchNews(false),
    retryAlerts: () => fetchAlerts(false),
  }

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

export default DataContext
