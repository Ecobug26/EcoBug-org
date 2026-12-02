'use client'

import React, { useState, useMemo, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { StrategyCard } from './StrategyCard'
import { offbit } from '@/components/utils/utils'
import { Strategy } from './types'
import {
  ErrorState,
  EmptyState,
} from '@/components/shared/ui'

interface StrategyLibraryProps {
  strategies: Strategy[]
  categories: string[]
  loading?: boolean
  error?: Error | null
  onRetry?: () => void
  initialQuery?: string
  selectedCategory?: string
  total: number
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onSearchCommit: (query: string) => void
  onCategoryChange: (category: string) => void
}

function SkeletonGrid() {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-4'>
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className='h-[290px] rounded-[24px] bg-[#C4E6A9]/60 dark:bg-[#253B25]/60 border-2 border-black/30 p-4 flex flex-col justify-between animate-pulse'
        >
          <div className='w-full h-36 bg-black/15 rounded-[16px]' />
          <div className='space-y-2'>
            <div className='h-4 bg-black/15 rounded w-3/4' />
            <div className='h-3 bg-black/10 rounded w-full' />
            <div className='h-3 bg-black/10 rounded w-2/3' />
          </div>
        </div>
      ))}
    </div>
  )
}

export const StrategyLibrary: React.FC<StrategyLibraryProps> = ({
  strategies,
  categories,
  loading = false,
  error = null,
  onRetry,
  initialQuery = '',
  selectedCategory = 'All',
  total,
  page,
  totalPages,
  onPageChange,
  onSearchCommit,
  onCategoryChange,
}) => {
  const [inputValue, setInputValue] = useState<string>(initialQuery)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

  const resolvedCategories = useMemo(() => {
    if (categories.length > 1) return categories
    const unique = Array.from(new Set(strategies.map((s) => s.category))).sort((a, b) =>
      a.localeCompare(b)
    )
    return ['All', ...unique]
  }, [categories, strategies])

  useEffect(() => {
    setInputValue(initialQuery)
  }, [initialQuery])

  useEffect(() => {
    const trimmedInput = inputValue.trim()
    const trimmedInitial = initialQuery.trim()
    if (trimmedInput === trimmedInitial) return

    const timer = setTimeout(() => {
      onSearchCommit(inputValue)
    }, 300)

    return () => clearTimeout(timer)
  }, [inputValue, initialQuery, onSearchCommit])

  useEffect(() => {
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [page, initialQuery, selectedCategory])

  const handleResetFilters = () => {
    setInputValue('')
    onSearchCommit('')
    onCategoryChange('All')
  }

  return (
    <main className='w-full bg-[#6DBE51] dark:bg-[#204A2A] rounded-[32px] p-4 sm:p-6 shadow-xl flex flex-col h-[650px] max-h-[85vh]'>
      {/* Top control bar */}
      <div className='flex flex-col gap-4 w-full flex-shrink-0 mb-4'>
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4 w-full'>
          <div className='flex items-center gap-3'>
            <h2 className={`${offbit.className} text-2xl sm:text-3xl font-bold text-white tracking-wide`}>
              STRATEGY
            </h2>
            <span className={`${offbit.className} text-xs px-3 py-1 rounded-full bg-[#1B2B1E] text-white font-bold`}>
              {loading ? '…' : `${total} items`}
            </span>
          </div>

          {/* Search Bar */}
          <div className='relative flex items-center w-full md:max-w-[380px] h-10'>
            <svg
              className='absolute left-3 w-4 h-4 text-black dark:text-white pointer-events-none'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='3'
                d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
              />
            </svg>
            <input
              type='text'
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder='Search all strategies...'
              className='w-full h-full pl-9 pr-10 rounded-full border-2 border-black dark:border-black bg-[#5CA341] dark:bg-[#2A5C38] text-black dark:text-white text-sm font-bold focus:outline-none placeholder-black/60 dark:placeholder-white/60'
            />
            {inputValue && (
              <button
                type='button'
                onClick={() => {
                  setInputValue('')
                  onSearchCommit('')
                }}
                aria-label='Clear search'
                className='absolute right-3 text-xs font-bold text-black dark:text-white hover:opacity-70 cursor-pointer'
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className='flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none'>
          <span className={`${offbit.className} text-sm text-black dark:text-white font-bold uppercase tracking-wide mr-1 flex-shrink-0`}>
            CATEGORIES:
          </span>
          {resolvedCategories.map((category) => {
            const isSelected = selectedCategory.toLowerCase() === category.toLowerCase()
            return (
              <button
                key={category}
                type='button'
                onClick={() => onCategoryChange(category)}
                className={`${offbit.className} text-xs md:text-sm px-5 py-1.5 rounded-full transition-all cursor-pointer whitespace-nowrap font-bold ${
                  isSelected
                    ? 'bg-[#1B2B1E] text-white dark:bg-[#102112] dark:text-white shadow-sm'
                    : 'bg-[#8DE056] text-black dark:bg-[#9EE066] dark:text-black hover:bg-[#7DCA4C] dark:hover:bg-[#8CD958]'
                }`}
              >
                {category.toUpperCase()}
              </button>
            )
          })}
        </div>
      </div>

      {/* Grid */}
      <div
        ref={scrollContainerRef}
        className='w-full overflow-y-auto flex-1 pt-8 pr-2 custom-scrollbar'
      >
        {loading ? (
          <SkeletonGrid />
        ) : error ? (
          <ErrorState
            message={error.message || 'Failed to load strategies. Please try again.'}
            onRetry={onRetry}
          />
        ) : (
          <AnimatePresence mode='popLayout'>
            {strategies.length > 0 ? (
              <motion.div
                key={`strategy-grid-${page}-${selectedCategory}-${initialQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch pb-4'
              >
                {strategies.map((strategy) => (
                  <StrategyCard key={strategy.id} strategy={strategy} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <EmptyState
                  title='No Strategies Found'
                  message={
                    initialQuery
                      ? `No strategy matched "${initialQuery}" in category ${selectedCategory}.`
                      : `No strategies found in category ${selectedCategory}.`
                  }
                  onReset={handleResetFilters}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Pagination */}
      {!loading && !error && totalPages > 1 && (
        <div className='flex items-center justify-between gap-4 pt-4 mt-2 border-t-2 border-black/15 flex-shrink-0'>
          <div className={`${offbit.className} text-xs text-black dark:text-white font-bold`}>
            Showing {strategies.length} of {total} strategies
          </div>
          <div className='flex items-center gap-3'>
            <button
              type='button'
              onClick={() => onPageChange(Math.max(1, page - 1))}
              disabled={page <= 1}
              className={`${offbit.className} px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
                page <= 1
                  ? 'bg-black/15 text-black/40 dark:bg-white/10 dark:text-white/30 cursor-not-allowed'
                  : 'bg-[#1B2B1E] text-white hover:bg-[#102112] cursor-pointer'
              }`}
            >
              ← Prev
            </button>
            <span className={`${offbit.className} px-2 text-sm font-bold text-black dark:text-white`}>
              Page {page} of {totalPages}
            </span>
            <button
              type='button'
              onClick={() => onPageChange(Math.min(totalPages, page + 1))}
              disabled={page >= totalPages}
              className={`${offbit.className} px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
                page >= totalPages
                  ? 'bg-black/15 text-black/40 dark:bg-white/10 dark:text-white/30 cursor-not-allowed'
                  : 'bg-[#1B2B1E] text-white hover:bg-[#102112] cursor-pointer'
              }`}
            >
              Next →
            </button>
          </div>
        </div>
      )}
    </main>
  )
}