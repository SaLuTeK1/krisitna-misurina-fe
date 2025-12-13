'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

const CDN_BASE = ''

export default function Introduction() {
	const t = useTranslations('Introduction')

	const [canLoad, setCanLoad] = React.useState(false)
	const videoRef = React.useRef<HTMLVideoElement | null>(null)
	const startedRef = React.useRef(false)

	// 1) Один observer, який лише дозволяє load
	React.useEffect(() => {
		const el = videoRef.current
		if (!el) return

		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setCanLoad(true)
					io.disconnect()
				}
			},
			{ threshold: 0.3, rootMargin: '200px 0px' } // трохи заздалегідь
		)

		io.observe(el)
		return () => io.disconnect()
	}, [])

	// 2) Коли sources вже в DOM — підготуємо і стартанемо один раз
	React.useEffect(() => {
		const el = videoRef.current
		if (!el || !canLoad || startedRef.current) return

		startedRef.current = true

		const tryPlay = async () => {
			try {
				// якщо відео вже має кадр — можна одразу play
				if (el.readyState >= 2) {
					await el.play()
					return
				}
				// інакше чекаємо перший кадр/готовність
				const onLoaded = async () => {
					el.removeEventListener('loadeddata', onLoaded)
					try {
						await el.play()
					} catch {}
				}
				el.addEventListener('loadeddata', onLoaded)
				el.load()
			} catch {}
		}

		void tryPlay()
	}, [canLoad])

	return (
		<div className='relative h-screen' id='introduction'>
			<Image
				src='/images/home-poster.webp'
				alt='home'
				fill
				className='hidden md:block object-cover z-[-2]'
				priority
			/>

			<video
				ref={videoRef}
				className='absolute hidden md:block inset-0 h-full w-full object-cover z-[-1]'
				muted
				loop
				playsInline
				preload={canLoad ? 'metadata' : 'none'}
				poster='/images/home-poster.webp'
			>
				{canLoad && (
					<>
						{/* Я б ставив mp4 першим — він майже всюди “найстабільніший” */}
						<source
							src={`${CDN_BASE}/videos/home.mp4`}
							type='video/mp4'
						/>
						<source
							src={`${CDN_BASE}/videos/home.webm`}
							type='video/webm'
						/>
					</>
				)}
			</video>

			<Image
				src='/images/home-phone-poster.png'
				alt='home'
				fill
				className='object-cover md:hidden z-[-1]'
				priority
				placeholder='blur'
				blurDataURL='/images/phone-blur.jpg'
			/>

			<div className='px-4 md:px-0 md:w-wrap h-full md:mx-auto flex flex-col items-end justify-end pb-[66px] gap-[144px]'>
				<div className='w-full flex flex-col gap-4'>
					<span className='font-semibold text-[46px] md:text-[80px] font-font8 uppercase leading-[50px] w-1/2 md:leading-[100px] tracking-wider text-white'>
						{t('title')}
					</span>
					<span className='flex font-second font-extralight tracking-wider text-[14px] md:text-[20px] text-white w-full md:w-[35%]'>
						{t('subtitle')}
					</span>
				</div>
			</div>
		</div>
	)
}
