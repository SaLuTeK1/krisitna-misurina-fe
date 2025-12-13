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
	fallbackImage
}) => {
	const videoRef = React.useRef<HTMLVideoElement>(null)
	const containerRef = React.useRef<HTMLDivElement>(null)

	const [isLoaded, setIsLoaded] = React.useState(false)
	const [isInView, setIsInView] = React.useState(false)
	const [hasError, setHasError] = React.useState(false)
	const startedRef = React.useRef(false)

	React.useEffect(() => {
		const container = containerRef.current
		if (!container) return

		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setIsInView(true)
					io.disconnect()
				}
			},
			{
				// для hero я б ставив більше, щоб не було “підвантажується в останній момент”
				rootMargin: isLowEndDevice() ? '300px 0px' : '600px 0px',
				threshold: 0.01
			}
		)

		io.observe(container)
		return () => io.disconnect()
	}, [])

	React.useEffect(() => {
		const video = videoRef.current
		if (!video || !isInView) return

		// guard від повторного старту
		if (video.src !== src) {
			video.preload = preload
			video.src = src
			video.load()
		}

		const onLoadedData = () => {
			setIsLoaded(true)
			onLoad?.()
		}

		const onErr = () => {
			setHasError(true)
			onError?.()
		}

		const onCanPlay = async () => {
			if (!autoPlay || startedRef.current) return
			startedRef.current = true
			try {
				await video.play()
			} catch {
				// autoplay може бути заблокований — ок
			}
		}

		video.addEventListener('loadeddata', onLoadedData)
		video.addEventListener('error', onErr)
		video.addEventListener('canplay', onCanPlay)

		return () => {
			video.removeEventListener('loadeddata', onLoadedData)
			video.removeEventListener('error', onErr)
			video.removeEventListener('canplay', onCanPlay)
		}
	}, [isInView, src, preload, autoPlay, onLoad, onError])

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
		<div ref={containerRef} className={`relative ${className}`}>
			{!isLoaded && poster && (
				<Image
					fill
					src={poster}
					alt='Video poster'
					className='object-cover'
					priority
				/>
			)}

			{isInView && (
				<video
					ref={videoRef}
					className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
						isLoaded ? 'opacity-100' : 'opacity-0'
					}`}
					muted={muted}
					loop={loop}
					playsInline={playsInline}
					// poster можна лишити як fallback, але у вас він і так картинкою зверху
					poster={poster}
				/>
			)}
		</div>
	)
}
