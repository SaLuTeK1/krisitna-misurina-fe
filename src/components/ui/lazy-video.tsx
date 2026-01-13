'use client'

import Image from 'next/image'
import React from 'react'

import { isLowEndDevice } from '@/utils/performance'

interface LazyVideoProps {
	src: string
	className?: string
	muted?: boolean
	autoPlay?: boolean
	loop?: boolean
	playsInline?: boolean
	preload?: 'none' | 'metadata' | 'auto'
	poster?: string
	fallbackImage?: string
	onLoad?: () => void
	onError?: () => void

	/** Якщо хочеш мати можливість відключити авто-старт на iOS */
	disableAutoplayOnIOS?: boolean
}

const isIOS = () => {
	if (typeof navigator === 'undefined') return false
	// iPadOS може маскуватись під Mac, тому перевірка з touch теж корисна
	const ua = navigator.userAgent || ''
	const iOSUA = /iPad|iPhone|iPod/i.test(ua)
	const iPadOS = ua.includes('Mac') && 'ontouchend' in document
	return iOSUA || iPadOS
}

export const LazyVideo: React.FC<LazyVideoProps> = ({
	src,
	className = '',
	muted = true,
	autoPlay = false,
	loop = false,
	playsInline = true,
	preload = 'metadata',
	poster,
	onLoad,
	onError,
	fallbackImage,
	disableAutoplayOnIOS = false
}) => {
	const videoRef = React.useRef<HTMLVideoElement>(null)
	const containerRef = React.useRef<HTMLDivElement>(null)

	const [isLoaded, setIsLoaded] = React.useState(false)
	const [isInView, setIsInView] = React.useState(false)
	const [hasError, setHasError] = React.useState(false)
	const startedRef = React.useRef(false)

	const shouldAutoplay = autoPlay && !(disableAutoplayOnIOS && isIOS())

	// 1) Lazy mount video when in view
	React.useEffect(() => {
		const el = containerRef.current
		if (!el) return

		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsInView(true)
					io.disconnect()
				}
			},
			{
				rootMargin: isLowEndDevice() ? '300px 0px' : '600px 0px',
				threshold: 0.01
			}
		)

		io.observe(el)
		return () => io.disconnect()
	}, [])

	// 2) Attach listeners + try autoplay
	React.useEffect(() => {
		const video = videoRef.current
		if (!video || !isInView) return

		const handleLoadedData = () => {
			setIsLoaded(true)
			onLoad?.()
		}

		const handleError = () => {
			setHasError(true)
			onError?.()
		}

		const tryPlay = async () => {
			if (!shouldAutoplay) return
			if (startedRef.current) return
			// якщо відео вже грає — не чіпаємо
			if (!video.paused) {
				startedRef.current = true
				return
			}

			try {
				const p = video.play()
				// Safari може повернути undefined замість Promise (старі кейси)
				if (p && typeof (p as Promise<void>).then === 'function') {
					await p
				}
				startedRef.current = true
			} catch {
				// autoplay blocked — не критично, буде fallback через tap
			}
		}

		video.addEventListener('loadeddata', handleLoadedData)
		video.addEventListener('error', handleError)

		// різні події, бо iOS може бути вередливий
		video.addEventListener('loadedmetadata', tryPlay)
		video.addEventListener('canplay', tryPlay)

		// якщо вже в кеші і readyState високий
		if (video.readyState >= 2) {
			// HAVE_CURRENT_DATA
			setIsLoaded(true)
			// спробуємо зіграти
			void tryPlay()
		}

		return () => {
			video.removeEventListener('loadeddata', handleLoadedData)
			video.removeEventListener('error', handleError)
			video.removeEventListener('loadedmetadata', tryPlay)
			video.removeEventListener('canplay', tryPlay)
		}
	}, [isInView, shouldAutoplay, onLoad, onError])

	const handleUserPlay = async () => {
		const v = videoRef.current
		if (!v) return
		try {
			const p = v.play()
			if (p && typeof (p as Promise<void>).then === 'function') await p
			startedRef.current = true
		} catch {
			// нічого
		}
	}

	if (hasError && fallbackImage) {
		return (
			<div ref={containerRef} className={`relative ${className}`}>
				<Image
					fill
					src={fallbackImage}
					alt='Video fallback'
					className='object-cover'
				/>
			</div>
		)
	}

	return (
		<div
			ref={containerRef}
			className={`relative ${className}`}
			// fallback: на iOS інколи потрібен user gesture
			onTouchStart={handleUserPlay}
			onClick={handleUserPlay}
			style={{ touchAction: 'manipulation' }}
		>
			{/* Poster overlay until video is loaded (optional) */}
			{!isLoaded && poster && (
				<Image
					fill
					src={poster}
					alt='Video poster'
					className='object-cover'
					priority
				/>
			)}

			{/* Mount video only when in view */}
			{isInView && (
				<video
					ref={videoRef}
					src={src}
					className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
						isLoaded ? 'opacity-100' : 'opacity-0'
					}`}
					muted={muted}
					loop={loop}
					playsInline={playsInline}
					autoPlay={shouldAutoplay}
					preload={preload}
					poster={poster}
				/>
			)}
		</div>
	)
}
