import Image from 'next/image'
import React from 'react'

import { Card } from '@/components/ui/card'

import { cn } from '@/lib/utils'

interface IProps {
	variant: 'top' | 'bottom' | 'left'
	title: string
	description: string
	image: string
	popupInfo?: IPopInfo
}

interface IPopInfo {
	title: string
	description: string
	url: string
	image?: string
}

const AchievementCard = ({ variant, image, title, description }: IProps) => {
	return (
		<Card
			className={cn(
				// контейнер
				'h-full w-full bg-white rounded-xl border shadow-[0_18px_17px_0_rgba(0,0,0,0.08)]',
				// базовий стек
				'flex p-[20px]',
				// під варіанти
				variant === 'top' && 'flex-col gap-5 ',
				variant === 'left' && 'flex-row gap-5 ',
				variant === 'bottom' && 'flex-col-reverse justify-between'
			)}
		>
			{/* MEDIA */}
			{variant === 'top' && (
				<div className='relative w-full aspect-[393/150] rounded-lg overflow-hidden mb-3'>
					<Image
						src={image}
						alt='image'
						fill
						className='object-cover'
						// sizes='72px'
						priority
					/>
				</div>
			)}

			{variant === 'left' && (
				<div className='relative shrink-0 aspect-[95/139] min-h-[139px] rounded-md overflow-hidden'>
					<Image
						src={image}
						alt='image'
						fill
						className='object-cover'
						// sizes='120px'
					/>
				</div>
			)}

			{variant === 'bottom' && (
				<div className='relative w-full aspect-[393/150] rounded-lg overflow-hidden mb-3'>
					<Image
						src={image}
						alt='image'
						fill
						className='object-cover'
						// sizes='(max-width: 1100px) 100vw, 1100px'
					/>
					{/* легка рамка в стилі “сертифікату” */}
					<div className='absolute inset-0 ring-1 ring-black/5' />
				</div>
			)}

			{/* TEXT */}
			<div
				className={cn(
					'flex min-w-0',
					variant === 'bottom' ? 'flex-col gap-2' : 'flex-col gap-2'
				)}
			>
				<h3 className='font-second-family text-[18px] md:text-[22px] font-bold leading-snug text-black truncate'>
					{title}
				</h3>
				<p className='font-second-family text-[14px] md:text-[18px] tracking-normal font-medium leading-[27px] text-primary-grey line-clamp-4'>
					{description}
				</p>
			</div>
		</Card>
	)
}

export default AchievementCard
