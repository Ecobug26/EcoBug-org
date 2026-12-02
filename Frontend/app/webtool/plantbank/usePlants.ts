'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { Plant } from './types'

interface UsePlantsOptions {
  page?: number
  pageSize?: number
  search?: string
}

interface UsePlantsReturn {
  plants: Plant[]
  loading: boolean
  error: Error | null
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
  refetch: () => void
}

interface PaginatedPlantsResponse {
  plants: Plant[]
  totalElements: number
  totalPages: number
  currentPage: number
  pageSize: number
}

export function usePlants({
  page = 0,
  pageSize = 24,
  search = '',
}: UsePlantsOptions = {}): UsePlantsReturn {
  const [plants, setPlants] = useState<Plant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)
  const [totalElements, setTotalElements] = useState(0)
  const [totalPages, setTotalPages] = useState(0)
  const [currentPage, setCurrentPage] = useState(page)
  const abortControllerRef = useRef<AbortController | null>(null)

  const fetchData = useCallback(async () => {
    abortControllerRef.current?.abort()
    const controller = new AbortController()
    abortControllerRef.current = controller

    setLoading(true)
    setError(null)

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'
      const params = new URLSearchParams({
        page: String(page),
        size: String(pageSize),
      })

      const trimmedSearch = search.trim()
      if (trimmedSearch) {
        params.set('search', trimmedSearch)
      }

      const res = await fetch(`${apiBase}/api/plants?${params.toString()}`, {
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
      })

      if (!res.ok) {
        throw new Error(`Failed to fetch plants (${res.status})`)
      }

      const data: PaginatedPlantsResponse = await res.json()
      setPlants(Array.isArray(data.plants) ? data.plants : [])
      setTotalElements(data.totalElements ?? 0)
      setTotalPages(data.totalPages ?? 0)
      setCurrentPage(data.currentPage ?? page)
    } catch (err) {
      if ((err as Error)?.name === 'AbortError') return
      setError(err instanceof Error ? err : new Error('Failed to fetch plants'))
      setPlants([])
      setTotalElements(0)
      setTotalPages(0)
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, [page, pageSize, search])

  useEffect(() => {
    fetchData()
    return () => abortControllerRef.current?.abort()
  }, [fetchData])

  return {
    plants,
    loading,
    error,
    totalElements,
    totalPages,
    currentPage,
    pageSize,
    refetch: fetchData,
  }
}