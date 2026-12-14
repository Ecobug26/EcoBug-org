'use client'

import { useEffect, useState, useCallback } from 'react'
import { Post } from '@/data/posts'

export interface UsePostsReturn {
  posts: Post[]
  loading: boolean
  error: Error | null
  refetch: () => void
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080'

interface BlogPostDTO {
  slug: string
  title: string
  category: string | null
  readTime: string | null
  read_time?: string | null
  imageUrl: string | null
  image_url?: string | null
  excerpt: string | null
  body: string[] | null
  content?: string | null
}

function resolveBody(dto: BlogPostDTO): string[] {
  if (Array.isArray(dto.body) && dto.body.length > 0) {
    return dto.body
  }
  if (dto.content && dto.content.trim()) {
    return dto.content
      .split(/\r?\n+/)
      .map((line) => line.trim())
      .filter(Boolean)
  }
  return []
}

function mapPost(dto: BlogPostDTO): Post {
  const body = resolveBody(dto)
  const fallbackExcerpt = body[0]
    ? body[0].length > 180
      ? `${body[0].slice(0, 177)}...`
      : body[0]
    : ''

  return {
    slug: dto.slug,
    title: dto.title,
    category: dto.category?.trim() || 'Landscaping',
    read: dto.readTime?.trim() || dto.read_time?.trim() || '4 min',
    image: dto.imageUrl?.trim() || dto.image_url?.trim() || '/images/main_illu.png',
    excerpt: dto.excerpt?.trim() || fallbackExcerpt,
    body,
  }
}

export function usePosts(): UsePostsReturn {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch(`${API_URL}/api/blogs`, {
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
      })
      if (!res.ok) throw new Error('Failed to fetch posts')
      const data = (await res.json()) as BlogPostDTO[]
      setPosts(Array.isArray(data) ? data.map(mapPost) : [])
    } catch (err) {
      setPosts([])
      setError(err instanceof Error ? err : new Error('Failed to fetch posts'))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchData()
  }, [fetchData])

  return { posts, loading, error, refetch: fetchData }
}