'use client'

import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { useLayoutEffect, useRef } from 'react'

export const useOppositeCarouselScroll = () => {
	const containerRef = useRef<HTMLDivElement | null>(null)
	const leftCarouselRef = useRef<HTMLDivElement | null>(null)
	const rightCarouselRef = useRef<HTMLDivElement | null>(null)

	useLayoutEffect(() => {
		// Only initialize the scroll-triggered animation on desktop
		if (
			!containerRef.current ||
			!leftCarouselRef.current ||
			!rightCarouselRef.current
		)
			return

		if (typeof window === 'undefined') return

		const isDesktop = window.matchMedia('(min-width: 768px)').matches
		if (!isDesktop) return
		gsap.registerPlugin(ScrollTrigger)

		const ctx = gsap.context(() => {
			gsap.timeline({
				scrollTrigger: {
					trigger: containerRef.current,
					start: 'top bottom',
					end: 'bottom top',
					scrub: true
				}
			})
				.fromTo(
					leftCarouselRef.current,
					{ y: 120 },
					{
						y: -120,
						ease: 'none'
					}
				)
				.fromTo(
					rightCarouselRef.current,
					{ y: -120 },
					{
						y: 120,
						ease: 'none'
					},
					0
				)
		}, containerRef)

		return () => ctx.revert()
	}, [])

	return { containerRef, leftCarouselRef, rightCarouselRef }
}
