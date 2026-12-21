'use client'

import { useState } from 'react'
import AppNavbar from '@/components/shared/AppNavbar'
import AppFooter from '@/components/shared/AppFooter'
import { offbit } from '@/components/utils/utils'
import CheckoutButton, { PlanCode } from './CheckoutButton'
import Link from 'next/link'

type PlanOption = {
  code: PlanCode
  tier: 'Education Plan' | 'Professional Plan'
  billing: 'Monthly (30 days)' | 'Annual (365 days)'
  priceLabel: string
  description: string
}

const PLAN_OPTIONS: PlanOption[] = [
  {
    code: 'EDUCATION_49',
    tier: 'Education Plan',
    billing: 'Monthly (30 days)',
    priceLabel: '₹49',
    description: 'Education Plan — ₹49 / month',
  },
  {
    code: 'EDUCATION_399',
    tier: 'Education Plan',
    billing: 'Annual (365 days)',
    priceLabel: '₹399',
    description: 'Education Plan — ₹399 / year',
  },
  {
    code: 'PRO_49',
    tier: 'Professional Plan',
    billing: 'Monthly (30 days)',
    priceLabel: '₹49',
    description: 'Professional Plan — ₹49 / month',
  },
  {
    code: 'PRO_399',
    tier: 'Professional Plan',
    billing: 'Annual (365 days)',
    priceLabel: '₹399',
    description: 'Professional Plan — ₹399 / year',
  },
]

export default function CheckoutPage() {
  const [selectedCode, setSelectedCode] = useState<PlanCode>('EDUCATION_49')
  const selectedPlan = PLAN_OPTIONS.find((p) => p.code === selectedCode) ?? PLAN_OPTIONS[0]

  return (
    <div className='min-h-screen flex flex-col bg-[#E9F5E0] dark:bg-[#102112]'>
      <AppNavbar />

      <main className='flex-1 flex flex-col items-center justify-center pt-28 md:pt-32 pb-16 px-5'>
        <div className='w-full max-w-lg bg-[#97C974] dark:bg-[#253B25] border border-black rounded-3xl p-6 sm:p-10 flex flex-col items-center gap-6'>
          <h1
            className={`${offbit.className} font-bold text-[40px] leading-[48px] tracking-[-0.01em] text-center text-[#1B2B1E] dark:text-[#EAF2E4]`}
          >
            CHECKOUT
          </h1>

          {/* 4-Plan Selector Grid */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 w-full'>
            {PLAN_OPTIONS.map((plan) => {
              const active = plan.code === selectedCode
              return (
                <button
                  key={plan.code}
                  type='button'
                  onClick={() => setSelectedCode(plan.code)}
                  className={`text-left rounded-2xl border p-4 transition-all ${
                    active
                      ? 'bg-[#1B2B1E] text-white border-black shadow-md'
                      : 'bg-[#E9F5E0] dark:bg-[#1A2D1A] text-[#1B2B1E] dark:text-[#EAF2E4] border-black/40 hover:border-black'
                  }`}
                >
                  <div className='flex items-baseline justify-between gap-2'>
                    <span className={`${offbit.className} text-sm uppercase tracking-wider font-bold`}>
                      {plan.tier}
                    </span>
                    <span className={`${offbit.className} text-lg font-bold`}>
                      {plan.priceLabel}
                    </span>
                  </div>
                  <p
                    className={`font-geist-sans text-xs mt-1 ${
                      active ? 'text-[#97C974]' : 'text-[#40543F] dark:text-[#9BAE95]'
                    }`}
                  >
                    {plan.billing}
                  </p>
                </button>
              )
            })}
          </div>

          <p className='font-geist-sans font-medium text-[15px] text-center text-[#1B2B1E] dark:text-[#EAF2E4]'>
            Selected: {selectedPlan.description}
          </p>
            <p className='font-geist-sans font-medium text-[15px] text-center text-[#1B2B1E] dark:text-[#EAF2E4]'>
            Selected: {selectedPlan.description}
          </p>

          <p className='font-geist-sans text-xs leading-relaxed text-center text-[#40543F] dark:text-[#9BAE95] max-w-sm'>
            By continuing, you agree to our{' '}
            <Link
              href='/terms-and-conditions'
              className='underline underline-offset-2 text-[#1B2B1E] dark:text-[#EAF2E4] hover:opacity-80'
            >
              Terms &amp; Conditions
            </Link>{' '}
            and{' '}
            <Link
              href='/privacy-policy'
              className='underline underline-offset-2 text-[#1B2B1E] dark:text-[#EAF2E4] hover:opacity-80'
            >
              Privacy Policy
            </Link>
            , including trial, billing, and cancellation terms.
          </p>

          <CheckoutButton
            planCode={selectedPlan.code}
            description={selectedPlan.description}
          />
          <CheckoutButton
            planCode={selectedPlan.code}
            description={selectedPlan.description}
          />
        </div>
      </main>

      <AppFooter />
    </div>
  )
}