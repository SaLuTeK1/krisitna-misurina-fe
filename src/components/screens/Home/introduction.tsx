'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

const Introduction = () => {
	const t = useTranslations('Introduction')

	// const lineIndexes = [0, 1, 2]

	return (
		<div className={'relative h-screen '} id='introduction'>
			<video
				className='absolute hidden md:block inset-0 h-full w-full object-cover z-[-1]'
				autoPlay
				muted
				loop
				playsInline
				preload='auto'
				poster='/images/home.png'
			>
				{/* Рекомендовано мати 2 формати для кросбраузерності */}
				<source src='/videos/home.webm' type='video/webm' />
				<source src='/videos/home.mp4' type='video/mp4' />
			</video>
			<Image
				src={'/images/intro-image.webp'}
				alt={'home'}
				fill
				className='object-cover md:hidden z-[-1]'
				priority
			/>
			<div
				className={
					'px-4 md:px-0 md:w-wrap h-full md:mx-auto flex flex-col items-end justify-end pb-[66px] gap-[144px]'
				}
			>
				{/*<div*/}
				{/*	className=' w-full md:block hidden*/}
				{/*                    text-right text-white*/}
				{/*                    text-[20px] leading-[1.5] tracking-[0.05em]*/}
				{/*                    space-y-1'*/}
				{/*>*/}
				{/*	{lineIndexes.map(i => (*/}
				{/*		<div className={'flex flex-col'} key={i}>*/}
				{/*			<span className='font-bold italic text-[14px] font-family leading-[150%] tracking-wider'>*/}
				{/*				{t(`lines.${i}.label`)}*/}
				{/*			</span>{' '}*/}
				{/*			<span className='font-normal italic text-[14px] font-family leading-[150%] tracking-wider'>*/}
				{/*				{t(`lines.${i}.value`)}*/}
				{/*			</span>*/}
				{/*		</div>*/}
				{/*	))}*/}
				{/*</div>*/}
				<div className={'w-full flex flex-col gap-4'}>
					<span
						className={
							'font-semibold text-[46px] md:text-[80px] font-font8 uppercase leading-[50px] w-1/2 md:leading-[100px] tracking-wider  text-white'
						}
					>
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
