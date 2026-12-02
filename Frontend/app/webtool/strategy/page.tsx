'use client'

import React, { Suspense, JSX, useCallback } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import AppNavbar from '@/components/shared/AppNavbar'
import AppFooter from '@/components/shared/AppFooter'
import SubscriptionGate from '@/components/shared/SubscriptionGate'
import { offbit } from '@/components/utils/utils'
import { StrategyLibrary } from './StrategyLibrary'
import { useStrategies } from '@/hooks/useStrategies'

const PAGE_SIZE = 12

function StrategyLibrarySection() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const queryParam = searchParams.get('q') ?? ''
  const categoryParam = searchParams.get('category') ?? 'All'
  const rawPage = Number(searchParams.get('page') ?? '1')
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1

  const {
    strategies,
    categories,
    loading,
    error,
    refetch,
    total,
    totalPages,
  } = useStrategies({
    page,
    pageSize: PAGE_SIZE,
    search: queryParam,
    category: categoryParam,
  })

  const updateUrlParams = useCallback(
    (nextPage: number, nextQuery: string, nextCategory: string) => {
      const params = new URLSearchParams(searchParams.toString())
      const trimmed = nextQuery.trim()

      if (trimmed) {
        params.set('q', trimmed)
      } else {
        params.delete('q')
      }

      if (nextCategory && nextCategory !== 'All') {
        params.set('category', nextCategory)
      } else {
        params.delete('category')
      }

      if (nextPage > 1) {
        params.set('page', String(nextPage))
      } else {
        params.delete('page')
      }

      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  const handlePageChange = useCallback(
    (nextPage: number) => {
      updateUrlParams(nextPage, queryParam, categoryParam)
    },
    [categoryParam, queryParam, updateUrlParams]
  )

  const handleSearchCommit = useCallback(
    (nextQuery: string) => {
      updateUrlParams(1, nextQuery, categoryParam)
    },
    [categoryParam, updateUrlParams]
  )

  const handleCategoryChange = useCallback(
    (nextCategory: string) => {
      updateUrlParams(1, queryParam, nextCategory)
    },
    [queryParam, updateUrlParams]
  )

  return (
    <StrategyLibrary
      strategies={strategies}
      categories={categories}
      loading={loading}
      error={error}
      onRetry={refetch}
      initialQuery={queryParam}
      selectedCategory={categoryParam}
      total={total}
      page={page}
      totalPages={totalPages}
      onPageChange={handlePageChange}
      onSearchCommit={handleSearchCommit}
      onCategoryChange={handleCategoryChange}
    />
  )
}

export default function StrategyPage(): JSX.Element {
  return (
    <SubscriptionGate>
      <div className='min-h-screen flex flex-col dark:bg-[#102112] relative'>
        <AppNavbar />

        <main className='flex-1 flex flex-col items-center pt-28 md:pt-32 pb-16 px-2 sm:px-4'>
          <div className='w-full max-w-5xl relative flex items-center justify-center mb-8 md:mb-10'>
            <Link
              href='/webtool'
              className='absolute left-0 top-1/2 -translate-y-1/2 inline-flex items-center gap-2 text-black dark:text-[#EAF2E4] hover:opacity-70 transition-opacity group'
            >
              <svg
                width='20'
                height='20'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='3'
                strokeLinecap='round'
                strokeLinejoin='round'
                className='group-hover:-translate-x-1 transition-transform'
              >
                <path d='M19 12H5M12 19l-7-7 7-7' />
              </svg>
              <span className={`${offbit.className} text-sm md:text-base pt-1 hidden sm:inline-block`}>
                BACK
              </span>
            </Link>

            <h1
              className={`${offbit.className} text-4xl sm:text-5xl md:text-6xl text-black dark:text-[#EAF2E4] tracking-widest uppercase font-bold text-center`}
            >
              WEBTOOL
            </h1>
          </div>

          <div className='w-full max-w-5xl flex flex-col gap-6'>
            <Suspense fallback={null}>
              <StrategyLibrarySection />
            </Suspense>

            <p className='text-[11px] md:text-[12px] leading-relaxed text-[#40543F] dark:text-[#9BAE95] max-w-2xl mx-auto text-center'>
              Disclaimer: We do not own the pictures displayed in any of the plant catalogs, they have been outsourced from respective owners, to whom we give complete credits or may have been generated.
            </p>
          </div>
        </main>

        <AppFooter />
      </div>
    </SubscriptionGate>
  )
}