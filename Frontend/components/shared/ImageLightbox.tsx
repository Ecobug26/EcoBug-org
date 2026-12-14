'use client'

import React, { useEffect } from 'react'
import Image from 'next/image'

export interface LightboxItem {
  src: string
  alt: string
}

interface ImageLightboxProps {
  items: LightboxItem[]
  activeIndex: number | null
  onClose: () => void
  onChangeIndex: (index: number) => void
}

export function ImageLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: ImageLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        onChangeIndex((activeIndex + 1) % items.length)
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        onChangeIndex((activeIndex - 1 + items.length) % items.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex])

  if (!isOpen) return null

  const current = items[activeIndex]

  return (
    <div
      role='dialog'
      aria-modal='true'
      aria-label={current.alt}
      onClick={onClose}
      className='fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-xs p-4 sm:p-8'
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className='relative flex flex-col items-center max-w-5xl w-full max-h-[90vh] gap-3'
      >
        <button
          type='button'
          onClick={onClose}
          aria-label='Close enlarged image'
          className='self-end rounded-full bg-white/15 hover:bg-white/25 text-white px-3.5 py-1.5 text-xs sm:text-sm font-geist-mono transition-colors cursor-pointer'
        >
          Close ✕
        </button>

        <div className='relative w-full h-[65vh] sm:h-[75vh] rounded-[20px] overflow-hidden bg-[#102112] border border-white/15'>
          <Image
            src={current.src}
            alt={current.alt}
            fill
            unoptimized
            className='object-contain'
          />
        </div>

        <div className='flex items-center justify-between w-full px-1 text-xs sm:text-sm text-[#EAF2E4]'>
          <span className='truncate font-geist-sans'>{current.alt}</span>

          {items.length > 1 && (
            <div className='flex items-center gap-2 shrink-0'>
              <button
                type='button'
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                className='rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1 font-geist-mono cursor-pointer'
              >
                ← Prev
              </button>
              <span className='font-geist-mono text-[#BFD3C1]'>
                {activeIndex + 1} / {items.length}
              </span>
              <button
                type='button'
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                className='rounded-lg bg-white/15 hover:bg-white/25 px-3 py-1 font-geist-mono cursor-pointer'
              >
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}