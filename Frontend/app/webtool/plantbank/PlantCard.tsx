'use client'

import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { offbit } from '@/components/utils/utils'
import { Plant } from './types'

interface PlantCardProps {
  plant: Plant
}

function cleanCardText(val: unknown): string | undefined {
  if (val === null || val === undefined) return undefined
  const str = String(val).trim()
  if (!str) return undefined
  const lower = str.toLowerCase()
  if (lower === 'null' || lower === 'nan' || lower === 'none') return undefined
  return str
}

function CardField({
  label,
  value,
  align = 'left',
}: {
  label: string
  value?: string | null
  align?: 'left' | 'right'
}) {
  const displayValue = cleanCardText(value) || '—'

  return (
    <div
      className={`flex flex-col ${
        align === 'right' ? 'items-end text-right' : 'items-start text-left'
      } w-full min-w-0`}
    >
      <span
        className={`${offbit.className} block text-[11px] font-bold text-[#3C6E47] tracking-wide uppercase leading-none`}
      >
        {label}
      </span>
      <span className='block text-[13px] font-bold text-black dark:text-white leading-tight mt-1 break-words line-clamp-2'>
        {displayValue}
      </span>
    </div>
  )
}

export const PlantCard: React.FC<PlantCardProps> = ({ plant }) => {
  const router = useRouter()
  const sd = plant.sourceData

  const cardImageSrc =
    cleanCardText(plant.imageUrl) ||
    cleanCardText(plant.images?.[0]?.imageUrl) ||
    '/images/main_illu.png'

  const commonNameDisplay =
    cleanCardText(plant.commonNames) ||
    cleanCardText(sd?.['Common Name']) ||
    cleanCardText(sd?.['Common Names']) ||
    cleanCardText(plant.subtitle) ||
    '—'

  const plantTypeDisplay =
    cleanCardText(plant.plantType) ||
    cleanCardText(sd?.['Plant type']) ||
    cleanCardText(sd?.['Plant Type'])

  const foliageDisplay =
    cleanCardText(plant.foliageHabitat) ||
    cleanCardText(plant.foliageColour) ||
    cleanCardText(sd?.['Foliage Colour'])

  const climateDisplay =
    cleanCardText(plant.climateCondition) ||
    cleanCardText(plant.climaticZone) ||
    cleanCardText(sd?.['Climate Condition']) ||
    cleanCardText(sd?.['Agro Climatic Zone (India)'])

  const handleCardClick = () => router.push(`/webtool/plantbank/${plant.id}`)

  return (
    <div
      onClick={handleCardClick}
      className='group w-full min-h-[170px] h-auto flex gap-3 cursor-pointer select-none'
    >
      <div className='relative w-1/2 bg-[#D9D9D9] border-2 border-black overflow-hidden'>
        <Image
          src={cardImageSrc}
          alt={plant.scientificName}
          fill
          className='object-cover group-hover:scale-105 transition-transform duration-300'
          unoptimized
        />
      </div>

      <div className='w-1/2 min-w-0 bg-[#C4E6A9] dark:bg-[#253B25] border-2 border-black p-3 flex flex-col justify-between'>
        <div>
          <h3
            className={`${offbit.className} text-[15px] font-bold text-black dark:text-white leading-tight uppercase line-clamp-2`}
          >
            {plant.scientificName}
          </h3>
          <p
            className={`${offbit.className} text-[11px] text-black dark:text-gray-300 tracking-wide uppercase mt-1 truncate`}
          >
            {commonNameDisplay}
          </p>
        </div>

        <div className='flex flex-col gap-1.5 mt-2'>
          <CardField label='PLANT TYPE' value={plantTypeDisplay} />
          <CardField label='FOLIAGE HABITAT' value={foliageDisplay} />
        </div>

        <div className='border-t-2 border-black dark:border-white/20 pt-1.5 mt-auto flex justify-end'>
          <CardField label='CLIMATIC CONDITION' value={climateDisplay} align='right' />
        </div>
      </div>
    </div>
  )
}