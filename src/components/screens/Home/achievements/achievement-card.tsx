import Image from 'next/image'
import React from 'react'

import { AchievementsDialog } from '@/components/screens/Home/achievements/achievements-dialog'
import { Card } from '@/components/ui/card'

import { cn } from '@/lib/utils'

type Variant = 'top' | 'bottom' | 'left'

interface IProps {
	variant: Variant
	title: string
	description: string
	image: string
	popInfo: IPopInfo
}

export interface IPopInfo {
	title: string
	description: string
	url: string
	image: string
	id: string
}

const AchievementCard = ({
	variant,
	image,
	title,
	description,
	popInfo
}: IProps) => {
	return (
		<AchievementsDialog achievement={popInfo}>
			<Card
				className={cn(
					'h-full w-full hover:shadow-base-hover bg-white border cursor-pointer',
					'flex p-[20px]',
					variant === 'top' && 'flex-col gap-5 ',
					variant === 'left' && 'flex-col md:flex-row gap-5 ',
					variant === 'bottom' &&
						'flex-col md:flex-col-reverse justify-between'
				)}
			>
				{/* MEDIA */}
				{variant === 'top' && (
					<div className='relative w-full min-h-[120px] aspect-[393/150] rounded-main overflow-hidden mb-3 image-border'>
						<Image
							src={image}
							alt='image'
							fill
							className='object-cover '
							sizes='100vw'
							priority
						/>
						{/*<Image*/}
						{/*	src={popInfo?.image}*/}
						{/*	alt='image'*/}
						{/*	fill*/}
						{/*	className='object-cover block md:hidden'*/}
						{/*	sizes='100vw'*/}
						{/*	priority*/}
						{/*/>*/}
					</div>
				)}

				{variant === 'left' && (
					<div className='relative aspect-[393/150] md:shrink-0 md:aspect-[95/139] rounded-main overflow-hidden '>
						<Image
							src={image}
							alt='image'
							fill
							className={cn(
								'object-cover hidden md:block',
								popInfo.id === 'elle' && 'opacity-40'
							)}
							sizes='100vw'
						/>
						<Image
							src={popInfo?.image}
							alt='image'
							fill
							className='object-cover block md:hidden rounded-main image-border'
							style={{ objectPosition: 'center 15%' }}
							sizes='100vw'
							priority
						/>
					</div>
				)}

				{variant === 'bottom' && (
					<div className='relative min-h-[120px] w-full aspect-[393/150] rounded-main overflow-hidden mb-3 image-border'>
						<Image
							src={image}
							alt='image'
							fill
							className='object-cover'
							sizes='(max-width: 1100px) 100vw, 1100px'
						/>
						{/* легка рамка в стилі “сертифікату” */}
						<div className='absolute inset-0 ring-1 ring-black/5' />
					</div>
				)}

				{/* TEXT */}
				<div
					className={cn(
						'flex min-w-0',
						variant === 'bottom'
							? 'flex-col gap-2'
							: 'flex-col gap-2'
					)}
				>
					<h3 className='font-second text-[18px] md:text-[22px] font-bold leading-snug text-black truncate'>
						{title}
					</h3>
					<p className='font-second text-[14px] md:text-[18px] tracking-normal font-medium leading-[20px] text-primary-grey line-clamp-3 lg:line-clamp-4'>
						{description}
					</p>
				</div>
			</Card>
		</AchievementsDialog>
	)
}

export default AchievementCard
