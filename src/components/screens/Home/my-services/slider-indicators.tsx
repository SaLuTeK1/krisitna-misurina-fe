'use client'

import * as React from 'react'

import type { CarouselApi } from '@/components/ui/carousel'

import { cn } from '@/lib/utils'

type Props = {
	api?: CarouselApi
	current: number // 0-based
	length: number
	className?: string
}

export function SlideIndicators({ api, current, length, className }: Props) {
	// робимо вікно з індексів: [-2,-1,0,1,2] відносно current
	const windowSize = Math.min(5, length)
	const offsets = React.useMemo(() => {
		if (length === 0) return []
		const span = windowSize === 5 ? 2 : Math.floor((windowSize - 1) / 2)
		const arr: number[] = []
		for (let k = -span; k <= span; k++)
			arr.push((((current + k) % length) + length) % length)
		return arr
	}, [current, length, windowSize])

	const goTo = (idx: number) => api?.scrollTo(idx)

	return (
		<div
			className={cn(
				'absolute bottom-6 left-1/2 -translate-x-1/2 z-50',
				'flex items-center gap-2 px-3 py-2',
				className
			)}
			role='tablist'
			aria-label='Slide navigation'
		>
			{offsets.map(idx => {
				// 0 — активний центр, 1 — сусіди, 2 — дальні
				const dist = Math.min(
					Math.abs(idx - current),
					length - Math.abs(idx - current)
				)
				const level = Math.min(dist, 2) as 0 | 1 | 2

				const base =
					'inline-flex items-center justify-center transition-all duration-300 rounded-[5px] focus:outline-none focus:ring-2 focus:ring-white/50'

				const byLevel: Record<0 | 1 | 2, string> = {
					0: 'w-16 h-4 bg-white', // довга “паличка”
					1: 'w-4 h-4 bg-[#d5d9d8]', // середні “кнопочки”
					2: 'w-4 h-4 bg-[#d5d9d8]/80' // самі малі
				}

				return (
					<button
						key={`${idx}`}
						type='button'
						role='tab'
						aria-selected={idx === current}
						aria-label={`Go to slide ${idx + 1}`}
						onClick={() => goTo(idx)}
						className={cn(base, byLevel[level])}
					/>
				)
			})}
		</div>
	)
}
