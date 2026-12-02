import { useEffect, useState, useCallback, useRef } from 'react'
import {
  fetchStrategies,
  fetchStrategyById,
  fetchStrategyCategories,
} from '@/lib/api/strategies'
import { Strategy } from '@/app/webtool/strategy/types'

export interface UseStrategiesOptions {
  page?: number
  pageSize?: number
  search?: string
  category?: string
}

export interface UseStrategiesReturn {
  strategies: Strategy[]
  categories: string[]
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
  page: number
  pageSize: number
  total: number
  totalPages: number
  hasMore: boolean
}

export function useStrategies({
  page = 1,
  pageSize = 12,
  search = '',
  category = 'All',
}: UseStrategiesOptions = {}): UseStrategiesReturn {
  const [strategies, setStrategies] = useState<Strategy[]>([])
  const [categories, setCategories] = useState<string[]>(['All'])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [total, setTotal] = useState(0)
  const [hasMore, setHasMore] = useState(false)
  const abortControllerRef = useRef<AbortController | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetchStrategyCategories(controller.signal)
      .then((cats) => {
        if (cats.length > 0) {
          setCategories(['All', ...cats])
        }
      })
      .catch(() => {})
    return () => controller.abort()
  }, [])

  const fetchData = useCallback(async () => {
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    setLoading(true)
    setError(null)
    try {
      const data = await fetchStrategies(
        { page, limit: pageSize, search, category },
        controller.signal
      )
      setStrategies(data.strategies)
      setTotal(data.total)
      setHasMore(data.hasMore)
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return
      setError(err instanceof Error ? err : new Error('Failed to fetch strategies'))
      setStrategies([])
      setTotal(0)
      setHasMore(false)
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [page, pageSize, search, category])

  useEffect(() => {
    fetchData()
    return () => abortControllerRef.current?.abort()
  }, [fetchData])

  const totalPages = Math.max(1, Math.ceil(total / pageSize))

  return {
    strategies,
    categories,
    loading,
    error,
    refetch: fetchData,
    page,
    pageSize,
    total,
    totalPages,
    hasMore,
  }
}

export function useStrategy(id: string) {
  const [strategy, setStrategy] = useState<Strategy | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    if (!id) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    try {
      const data = await fetchStrategyById(id)
      setStrategy(data || null)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch strategy'))
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { strategy, loading, error, refetch: fetchData }
}