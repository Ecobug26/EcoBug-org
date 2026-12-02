'use client'

import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PlantCard } from './PlantCard'
import { Plant } from './types'
import { offbit } from '@/components/utils/utils'
import { EmptyState } from '@/components/shared/ui'

interface PlantBankLibraryProps {
  plants: Plant[]
  loading?: boolean
  error?: Error | null
  onRetry?: () => void
  initialQuery?: string
  totalElements: number
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
  onSearchCommit: (query: string) => void
}

function SkeletonGrid() {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'>
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className='w-full min-h-[170px] flex gap-3 animate-pulse'
        >
          <div className='w-1/2 bg-black/15 dark:bg-white/10 border-2 border-black/30' />
          <div className='w-1/2 bg-[#C4E6A9]/60 dark:bg-[#253B25]/60 border-2 border-black/30 p-3 flex flex-col justify-between'>
            <div className='space-y-2'>
              <div className='h-4 bg-black/15 rounded w-3/4' />
              <div className='h-3 bg-black/10 rounded w-1/2' />
            </div>
            <div className='space-y-2'>
              <div className='h-3 bg-black/10 rounded w-2/3' />
              <div className='h-3 bg-black/10 rounded w-1/2' />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export const PlantBankLibrary: React.FC<PlantBankLibraryProps> = ({
  plants: apiPlants,
  loading = false,
  error = null,
  onRetry,
  initialQuery = '',
  totalElements,
  totalPages,
  currentPage,
  onPageChange,
  onSearchCommit,
}) => {
  const plants = apiPlants || []
  const [inputValue, setInputValue] = useState<string>(initialQuery)
  const scrollContainerRef = useRef<HTMLDivElement | null>(null)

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
  }, [currentPage, initialQuery])

  const handleClearSearch = () => {
    setInputValue('')
    onSearchCommit('')
  }

  return (
    <main className='w-full max-w-[1250px] mx-auto bg-[#8CD45F] dark:bg-[#204A2A] rounded-[32px] p-6 shadow-xl flex flex-col h-[650px] max-h-[85vh]'>
      <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-4 w-full flex-shrink-0 mb-4'>
        <div className='flex items-center gap-3'>
          <h2 className={`${offbit.className} text-2xl sm:text-3xl font-bold text-black dark:text-white tracking-wide`}>
            PLANT BANK
          </h2>
          <span className={`${offbit.className} text-xs px-3 py-1 rounded-full bg-[#1B2B1E] text-white font-bold`}>
            {loading ? '…' : `${totalElements} items`}
          </span>
        </div>

        <div className='relative flex items-center w-full md:max-w-[340px] h-10'>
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
            placeholder='Search all plants...'
            className={`w-full h-full pl-9 pr-10 rounded-full border-2 border-black bg-[#6EBA42] dark:bg-[#102112] text-black dark:text-white text-sm font-bold focus:outline-none placeholder-black/50 dark:placeholder-white/50 ${offbit.className}`}
          />
          {inputValue && (
            <button
              type='button'
              onClick={handleClearSearch}
              aria-label='Clear search'
              className='absolute right-3 text-xs font-bold text-black dark:text-white hover:opacity-70 cursor-pointer'
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div
        ref={scrollContainerRef}
        className='w-full overflow-y-auto flex-1 pr-3 pb-4 custom-scrollbar'
      >
        {loading ? (
          <SkeletonGrid />
        ) : error ? (
          <EmptyState
            title='Unable to Load Plants'
            message='Could not connect to the Plant Bank server. Please try again.'
            onReset={onRetry}
          />
        ) : (
          <AnimatePresence mode='popLayout'>
            {plants.length > 0 ? (
              <motion.div
                key={`plant-grid-${currentPage}-${initialQuery}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch'
              >
                {plants.map((plant) => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                <EmptyState
                  title='No Plants Found'
                  message={
                    initialQuery
                      ? `No plant matched your search query "${initialQuery}".`
                      : 'No plants available at the moment.'
                  }
                  onReset={handleClearSearch}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {!loading && !error && totalPages > 1 && (
        <div className='w-full flex justify-center items-center gap-6 mt-4 pt-4 border-t-2 border-black/10 dark:border-white/10 flex-shrink-0'>
          <button
            type='button'
            onClick={() => onPageChange(Math.max(0, currentPage - 1))}
            disabled={currentPage === 0}
            className={`${offbit.className} px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
              currentPage === 0
                ? 'bg-black/10 text-black/30 dark:bg-white/10 dark:text-white/30 cursor-not-allowed'
                : 'bg-[#1B2B1E] text-white hover:bg-[#102112] cursor-pointer'
            }`}
          >
            ← Prev
          </button>

          <span className={`${offbit.className} text-sm font-bold text-black dark:text-white`}>
            Page {currentPage + 1} of {totalPages}
          </span>

          <button
            type='button'
            onClick={() => onPageChange(Math.min(totalPages - 1, currentPage + 1))}
            disabled={currentPage >= totalPages - 1}
            className={`${offbit.className} px-4 py-1.5 rounded-full text-sm font-bold transition-colors ${
              currentPage >= totalPages - 1
                ? 'bg-black/10 text-black/30 dark:bg-white/10 dark:text-white/30 cursor-not-allowed'
                : 'bg-[#1B2B1E] text-white hover:bg-[#102112] cursor-pointer'
            }`}
          >
            Next →
          </button>
        </div>
      )}
    </main>
  )
}

export function PlantDisclaimer({ className = '' }: { className?: string }) {
  return (
    <p className={`max-w-md text-center text-[11px] leading-relaxed text-ink dark:text-[#EAF2E4]/70 ${className}`}>
      Disclaimer: We do not own the pictures displayed in any of the plant catalogs, they have been outsourced from respective owners, to whom we give complete credits or may have been generated.
    </p>
  )
}