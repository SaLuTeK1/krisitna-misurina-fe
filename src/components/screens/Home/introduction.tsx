'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

import { LazyVideo } from '@/components/ui/lazy-video'

export default function Introduction() {
	const t = useTranslations('Introduction')

	return (
		<div className='relative h-screen' id='introduction'>
			<LazyVideo
				src='/videos/home.v2.1080p.mp4'
				autoPlay
				muted
				loop
				poster='/images/home-poster.webp'
				className='hidden md:block inset-0 object-cover w-full h-full z-[-2] !absolute'
			/>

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
