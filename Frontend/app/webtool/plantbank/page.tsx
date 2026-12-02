'use client'

import React, { Suspense, JSX, useCallback } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import AppNavbar from '@/components/shared/AppNavbar'
import AppFooter from '@/components/shared/AppFooter'
import { offbit } from '@/components/utils/utils'
import { PlantBankLibrary, PlantDisclaimer } from './PlantBankLibrary'
import { usePlants } from './usePlants'

const PAGE_SIZE = 24

function PlantBankSection() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const queryParam = searchParams.get('q') ?? ''
  // URL uses 1-based page (?page=1), backend uses 0-based page
  const rawPage = Number(searchParams.get('page') ?? '1')
  const zeroBasedPage = Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) - 1 : 0

  const {
    plants,
    loading,
    error,
    totalElements,
    totalPages,
    currentPage,
    refetch,
  } = usePlants({
    page: zeroBasedPage,
    pageSize: PAGE_SIZE,
    search: queryParam,
  })

  const updateUrlParams = useCallback(
    (nextPageZeroBased: number, nextQuery: string) => {
      const params = new URLSearchParams(searchParams.toString())
      const trimmed = nextQuery.trim()

      if (trimmed) {
        params.set('q', trimmed)
      } else {
        params.delete('q')
      }

      if (nextPageZeroBased > 0) {
        params.set('page', String(nextPageZeroBased + 1))
      } else {
        params.delete('page')
      }

      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  const handlePageChange = useCallback(
    (nextPageZeroBased: number) => {
      updateUrlParams(nextPageZeroBased, queryParam)
    },
    [queryParam, updateUrlParams]
  )

  const handleSearchChange = useCallback(
    (nextQuery: string) => {
      // Reset to page 0 whenever search query changes
      updateUrlParams(0, nextQuery)
    },
    [updateUrlParams]
  )

  return (
    <PlantBankLibrary
      plants={plants}
      loading={loading}
      error={error}
      onRetry={refetch}
      initialQuery={queryParam}
      totalElements={totalElements}
      totalPages={totalPages}
      currentPage={currentPage}
      onPageChange={handlePageChange}
      onSearchCommit={handleSearchChange}
    />
  )
}

export default function PlantBankPage(): JSX.Element {
  return (
    <div className='min-h-screen flex flex-col dark:bg-[#102112]'>
      <AppNavbar />

      <main className='flex-1 flex flex-col items-center pt-28 md:pt-32 pb-16 px-2 sm:px-4'>
        <div className='w-full max-w-[1250px] relative flex items-center justify-center mb-8'>
          <Link
            href='/webtool'
            className='absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 text-black dark:text-[#EAF2E4] hover:opacity-70 transition-opacity group'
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

        <div className='w-full max-w-[1250px] mt-4'>
          <Suspense fallback={null}>
            <PlantBankSection />
          </Suspense>
        </div>

        <PlantDisclaimer className='mt-6' />
      </main>

      <AppFooter />
    </div>
  )
}