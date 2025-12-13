'use client'

import { useEffect, useState } from 'react'

export const useIsMobile = (breakpoint = 768) => {
	const [isMobile, setIsMobile] = useState(false)

	useEffect(() => {
		if (typeof window === 'undefined') return

		const checkScreen = () => {
			setIsMobile(window.innerWidth <= breakpoint)
		}

		checkScreen() // викликаємо одразу при монтуванні
		window.addEventListener('resize', checkScreen)

		return () => window.removeEventListener('resize', checkScreen)
	}, [breakpoint])

	return isMobile
}
