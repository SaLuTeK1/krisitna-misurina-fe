// Performance optimization utilities

export const isLowEndDevice = (): boolean => {
	if (typeof window === 'undefined') return false

	// Check for low-end device indicators
	const connection = (
		navigator as unknown as { connection?: { effectiveType?: string } }
	).connection
	const memory = (
		performance as unknown as { memory?: { jsHeapSizeLimit?: number } }
	).memory

	// Check network connection
	if (connection) {
		if (
			connection.effectiveType === 'slow-2g' ||
			connection.effectiveType === '2g'
		) {
			return true
		}
	}

	// Check available memory (if available)
	if (
		memory &&
		memory.jsHeapSizeLimit &&
		memory.jsHeapSizeLimit < 2147483648
	) {
		// Less than 2GB
		return true
	}

	// Check device memory API
	if (
		(navigator as unknown as { deviceMemory?: number }).deviceMemory &&
		(navigator as unknown as { deviceMemory?: number }).deviceMemory! < 4
	) {
		return true
	}

	// Check hardware concurrency
	if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
		return true
	}

	return false
}

export const getOptimalVideoQuality = (): 'low' | 'medium' | 'high' => {
	if (typeof window === 'undefined') return 'medium'

	if (isLowEndDevice()) {
		return 'low'
	}

	// Check screen size for mobile optimization
	if (window.innerWidth < 768) {
		return 'medium'
	}

	return 'high'
}

export const shouldPreloadVideo = (): boolean => {
	if (typeof window === 'undefined') return false

	// Don't preload on low-end devices
	if (isLowEndDevice()) {
		return false
	}

	// Don't preload on slow connections
	const connection = (
		navigator as unknown as { connection?: { effectiveType?: string } }
	).connection
	if (
		connection &&
		(connection.effectiveType === 'slow-2g' ||
			connection.effectiveType === '2g')
	) {
		return false
	}

	return true
}

export const getVideoPreloadStrategy = (): 'none' | 'metadata' | 'auto' => {
	if (shouldPreloadVideo()) {
		return 'metadata'
	}
	return 'none'
}

// Debounce function for performance optimization
export const debounce = <T extends (...args: unknown[]) => unknown>(
	func: T,
	wait: number
): ((...args: Parameters<T>) => void) => {
	let timeout: NodeJS.Timeout

	return (...args: Parameters<T>) => {
		clearTimeout(timeout)
		timeout = setTimeout(() => func(...args), wait)
	}
}

// Throttle function for performance optimization
export const throttle = <T extends (...args: unknown[]) => unknown>(
	func: T,
	limit: number
): ((...args: Parameters<T>) => void) => {
	let inThrottle: boolean

	return (...args: Parameters<T>) => {
		if (!inThrottle) {
			func(...args)
			inThrottle = true
			setTimeout(() => (inThrottle = false), limit)
		}
	}
}
