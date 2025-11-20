'use client'

import { useLayoutEffect, useRef } from 'react'

import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export const useOppositeCarouselScroll = () => {
        const containerRef = useRef<HTMLDivElement | null>(null)
        const leftCarouselRef = useRef<HTMLDivElement | null>(null)
        const rightCarouselRef = useRef<HTMLDivElement | null>(null)

        useLayoutEffect(() => {
                if (!containerRef.current || !leftCarouselRef.current || !rightCarouselRef.current) return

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
