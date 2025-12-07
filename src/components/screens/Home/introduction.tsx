'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React, { useEffect, useRef } from 'react'

const CDN_BASE = '' // або тимчасово '' і юзати /videos

const Introduction = () => {
	const t = useTranslations('Introduction')

	const videoRef = useRef<HTMLVideoElement | null>(null)

	useEffect(() => {
		const el = videoRef.current
		if (!el) return

		const observer = new IntersectionObserver(
			entries => {
				entries.forEach(entry => {
					if (entry.isIntersecting) {
						// починаємо вантажити відео тільки коли блок у viewport
						el.load()
						// пробуємо одразу запустити (автоплей може не пройти в деяких випадках, тому ловимо помилку мовчки)
						el.play().catch(() => {})
						observer.disconnect()
					}
				})
			},
			{ threshold: 0.3 }
		)

		observer.observe(el)

		return () => observer.disconnect()
	}, [])

	return (
		<div className='relative h-screen ' id='introduction'>
			{/* Десктопний постер через next/image — миттєвий фон */}
			<Image
				src='/images/home-poster.webp' // легка, оптимізована картинка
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
				autoPlay
				playsInline
				preload='none' // не вантажимо, поки не перетнеш threshold
				poster='/images/home-poster.webp'
			>
				<source
					src={`${CDN_BASE}/videos/home.webm`}
					type='video/webm'
				/>
				<source src={`${CDN_BASE}/videos/home.mp4`} type='video/mp4' />
			</video>

			{/* Мобільне зображення */}
			<Image
				src='/images/intro-image.webp'
				alt='home'
				fill
				className='object-cover md:hidden z-[-1]'
				priority
				// placeholder="blur"
				// blurDataURL="/images/intro-image-blur.webp"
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

export default Introduction
