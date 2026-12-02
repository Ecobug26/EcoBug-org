import { Strategy } from '@/app/webtool/strategy/types'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

function getAuthHeaders(): HeadersInit {
  const token = typeof window !== 'undefined' ? localStorage.getItem('accessToken') : null
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  }
}

export interface PaginatedStrategiesResult {
  strategies: Strategy[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export async function fetchStrategies(
  params?: {
    page?: number
    limit?: number
    search?: string
    category?: string
  },
  signal?: AbortSignal
): Promise<PaginatedStrategiesResult> {
  const page = params?.page ?? 1
  const limit = params?.limit ?? 12

  const queryParams = new URLSearchParams()
  queryParams.append('page', String(page))
  queryParams.append('limit', String(limit))

  if (params?.search?.trim()) {
    queryParams.append('search', params.search.trim())
  }
  if (params?.category && params.category !== 'All') {
    queryParams.append('category', params.category)
  }

  const res = await fetch(`${API_URL}/api/strategies?${queryParams.toString()}`, {
    headers: getAuthHeaders(),
    signal,
  })

  if (res.status === 401 || res.status === 402 || res.status === 403) {
    throw new Error('Active Pro subscription required to view strategies')
  }
  if (!res.ok) throw new Error('Failed to fetch strategies')

  const data = (await res.json()) as PaginatedStrategiesResult

  return {
    strategies: Array.isArray(data.strategies) ? data.strategies : [],
    total: data.total ?? 0,
    page: data.page ?? page,
    limit: data.limit ?? limit,
    hasMore: Boolean(data.hasMore),
  }
}

export async function fetchStrategyCategories(signal?: AbortSignal): Promise<string[]> {
  const res = await fetch(`${API_URL}/api/strategies/categories`, {
    headers: getAuthHeaders(),
    signal,
  })

  if (!res.ok) return []
  const data = await res.json()
  return Array.isArray(data) ? data : []
}

export async function fetchStrategyById(id: string): Promise<Strategy | undefined> {
  const res = await fetch(`${API_URL}/api/strategies/${encodeURIComponent(id)}`, {
    headers: getAuthHeaders(),
  })

  if (res.status === 404) return undefined
  if (res.status === 401 || res.status === 402 || res.status === 403) {
    throw new Error('Active Pro subscription required to view this strategy')
  }
  if (!res.ok) throw new Error('Failed to fetch strategy')

  return (await res.json()) as Strategy
}