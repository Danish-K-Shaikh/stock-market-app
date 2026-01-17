import { createContext, useContext, useState, useEffect, useCallback, useRef, useMemo } from 'react'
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
    dashboard: false,
    portfolio: false,
    assets: false,
    news: false,
    alerts: false,
  })
  const [errors, setErrors] = useState({
    dashboard: null,
    portfolio: null,
    assets: null,
    news: null,
    alerts: null,
  })
  const [lastUpdated, setLastUpdated] = useState({})

  // Track active subscriptions for each data type
  const subscriptionsRef = useRef({
    dashboard: 0,
    portfolio: 0,
    assets: 0,
    news: 0,
    alerts: 0,
  })

  // Track if data has been fetched at least once
  const fetchedRef = useRef({
    dashboard: false,
    portfolio: false,
    assets: false,
    news: false,
    alerts: false,
  })

  const intervalRef = useRef(null)

  const setLoadingFor = useCallback((key, value) => {
    setLoading((prev) => ({ ...prev, [key]: value }))
  }, [])

  const setErrorFor = useCallback((key, value) => {
    setErrors((prev) => ({ ...prev, [key]: value }))
  }, [])

  const setLastUpdatedFor = useCallback((key) => {
    setLastUpdated((prev) => ({ ...prev, [key]: new Date() }))
  }, [])

  const fetchDashboard = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('dashboard', true)
    setErrorFor('dashboard', null)
    try {
      const response = await getDashboard()
      setDashboard(response.data.data || response.data)
      fetchedRef.current.dashboard = true
      setLastUpdatedFor('dashboard')
    } catch (err) {
      console.error('Error fetching dashboard:', err)
      setErrorFor('dashboard', 'Failed to load dashboard data.')
    } finally {
      setLoadingFor('dashboard', false)
    }
  }, [setLoadingFor, setErrorFor, setLastUpdatedFor])

  const fetchPortfolio = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('portfolio', true)
    setErrorFor('portfolio', null)
    try {
      const response = await getPortfolio()
      setPortfolio(response.data.data || response.data)
      fetchedRef.current.portfolio = true
      setLastUpdatedFor('portfolio')
    } catch (err) {
      console.error('Error fetching portfolio:', err)
      setErrorFor('portfolio', 'Failed to load portfolio data.')
    } finally {
      setLoadingFor('portfolio', false)
    }
  }, [setLoadingFor, setErrorFor, setLastUpdatedFor])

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
      fetchedRef.current.assets = true
      setLastUpdatedFor('assets')
    } catch (err) {
      console.error('Error fetching assets:', err)
      setErrorFor('assets', 'Failed to load assets data.')
    } finally {
      setLoadingFor('assets', false)
    }
  }, [setLoadingFor, setErrorFor, setLastUpdatedFor])

  const fetchNews = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('news', true)
    setErrorFor('news', null)
    try {
      const response = await getNews()
      setNews(response.data.data || response.data || [])
      fetchedRef.current.news = true
      setLastUpdatedFor('news')
    } catch (err) {
      console.error('Error fetching news:', err)
      setErrorFor('news', 'Failed to load news.')
    } finally {
      setLoadingFor('news', false)
    }
  }, [setLoadingFor, setErrorFor, setLastUpdatedFor])

  const fetchAlerts = useCallback(async (silent = false) => {
    if (!silent) setLoadingFor('alerts', true)
    setErrorFor('alerts', null)
    try {
      const response = await getAlerts()
      setAlerts(response.data.data || response.data || [])
      fetchedRef.current.alerts = true
      setLastUpdatedFor('alerts')
    } catch (err) {
      console.error('Error fetching alerts:', err)
      setErrorFor('alerts', 'Failed to load alerts.')
    } finally {
      setLoadingFor('alerts', false)
    }
  }, [setLoadingFor, setErrorFor, setLastUpdatedFor])

  // Map of data types to their fetch functions
  const fetchFunctions = useMemo(() => ({
    dashboard: fetchDashboard,
    portfolio: fetchPortfolio,
    assets: fetchAssets,
    news: fetchNews,
    alerts: fetchAlerts,
  }), [fetchDashboard, fetchPortfolio, fetchAssets, fetchNews, fetchAlerts])

  // Refresh only subscribed data
  const refreshSubscribed = useCallback(() => {
    const subs = subscriptionsRef.current
    const promises = []

    if (subs.dashboard > 0) promises.push(fetchDashboard(true))
    if (subs.portfolio > 0) promises.push(fetchPortfolio(true))
    if (subs.assets > 0) promises.push(fetchAssets(true))
    if (subs.news > 0) promises.push(fetchNews(true))
    if (subs.alerts > 0) promises.push(fetchAlerts(true))

    if (promises.length > 0) {
      Promise.all(promises)
    }
  }, [fetchDashboard, fetchPortfolio, fetchAssets, fetchNews, fetchAlerts])

  // Subscribe to data types - returns unsubscribe function
  const subscribe = useCallback((dataTypes) => {
    const types = Array.isArray(dataTypes) ? dataTypes : [dataTypes]

    // Increment subscription counts and fetch if needed
    types.forEach((type) => {
      if (subscriptionsRef.current[type] !== undefined) {
        subscriptionsRef.current[type]++

        // Fetch data if this is the first subscriber and data hasn't been fetched
        if (subscriptionsRef.current[type] === 1 && !fetchedRef.current[type]) {
          fetchFunctions[type](false)
        }
      }
    })

    // Return unsubscribe function
    return () => {
      types.forEach((type) => {
        if (subscriptionsRef.current[type] !== undefined && subscriptionsRef.current[type] > 0) {
          subscriptionsRef.current[type]--
        }
      })
    }
  }, [fetchFunctions])

  // Set up polling every 30 seconds for subscribed data only
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      refreshSubscribed()
    }, POLLING_INTERVAL)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [refreshSubscribed])

  const value = useMemo(
    () => ({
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
      // Last updated timestamps
      lastUpdated,
      // Subscribe function
      subscribe,
      // Refresh functions (silent)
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
    }),
    [
      dashboard,
      portfolio,
      stocks,
      crypto,
      news,
      alerts,
      loading,
      errors,
      lastUpdated,
      subscribe,
      fetchDashboard,
      fetchPortfolio,
      fetchAssets,
      fetchNews,
      fetchAlerts,
    ]
  )

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within a DataProvider')
  }
  return context
}

// Custom hook for subscribing to specific data types
export const useSubscription = (dataTypes) => {
  const { subscribe } = useData()

  useEffect(() => {
    const unsubscribe = subscribe(dataTypes)
    return unsubscribe
  }, [subscribe, dataTypes])
}

export default DataContext
