'use client'

import React, { useEffect, useRef, useState } from 'react'

type Props = {
	children: React.ReactNode
	fallback?: React.ReactNode
	/** Наскільки “заздалегідь” підвантажувати (щоб не мигало) */
	rootMargin?: string
	threshold?: number
	once?: boolean
	className?: string
}

export default function LazyMount({
	children,
	fallback = null,
	rootMargin = '300px 0px',
	threshold = 0.01,
	once = true,
	className
}: Props) {
	const ref = useRef<HTMLDivElement | null>(null)
	const [show, setShow] = useState(false)

	useEffect(() => {
		if (show && once) return
		const el = ref.current
		if (!el) return

		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setShow(true)
					if (once) io.disconnect()
				}
			},
			{ rootMargin, threshold }
		)

		io.observe(el)
		return () => io.disconnect()
	}, [rootMargin, threshold, once, show])

	return (
		<div
			ref={ref}
			className={[
				'transition-all duration-700 will-change-transform',
				show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
				className
			]
				.filter(Boolean)
				.join(' ')}
		>
			{show ? children : fallback}
		</div>
	)
}
