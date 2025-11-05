'use client'

import Image from 'next/image'
import React from 'react'

import MyServiceCard from '@/components/screens/Home/my-services/my-service-card'
import { SlideIndicators } from '@/components/screens/Home/my-services/slider-indicators'
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem
} from '@/components/ui/carousel'

import { cn, levelByDistance } from '@/lib/utils'

// приклад — підкрути під свій дизайн
export const LEVEL_STYLES = [
	{
		// 0 — центр
		card: 'w-[407px] h-[593px] scale-100 opacity-100',
		item: 'z-30'
	},
	{
		// 1 — сусіди
		card: 'w-[407px] h-[400px] scale-95 ',
		item: 'z-20'
	},
	{
		// 2 — дальні
		card: 'w-[349px] h-[343px] scale-90 ',
		item: 'z-10'
	},
	{
		// 3 — ще дальші
		card: 'w-[320px] h-[300px] scale-90 opacity-0',
		item: 'z-0'
	}
] as const

const MyServices = () => {
	const services = [
		{
			title: 'The Style Compass1',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass2',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass3',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass4',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass5',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass1',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass2',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass3',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass4',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		},
		{
			title: 'The Style Compass5',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24'
		}
	]

	const [api, setApi] = React.useState<CarouselApi>()
	const [current, setCurrent] = React.useState(0)

	React.useEffect(() => {
		if (!api) {
			return
		}

		setCurrent(api.selectedScrollSnap())

		api.on('select', () => {
			setCurrent(api.selectedScrollSnap())
		})
	}, [api])

	return (
		<div className={'relative mt-[100px]'} id={'services'}>
			<div className='relative z-10 w-wrap h-[929px] mx-auto flex items-center justify-center'>
				<Carousel
					opts={{
						loop: true,
						align: 'center'
					}}
					setApi={setApi}
					className='w-full'
				>
					<CarouselContent className={'h-[593px]'}>
						{services.map((service, index) => {
							const level = levelByDistance(
								index,
								current,
								services.length
							) as 0 | 1 | 2 | 3
							const hidden = level === 3

							return (
								<CarouselItem
									key={index}
									className={cn(
										'basis-[15%] pl-4 flex items-center justify-center transition-all duration-500',
										LEVEL_STYLES[level].item
									)}
									aria-hidden={hidden}
								>
									<MyServiceCard
										service={service}
										level={level}
									/>
								</CarouselItem>
							)
						})}
					</CarouselContent>
				</Carousel>

				<SlideIndicators
					api={api}
					current={current}
					length={services.length}
				/>
			</div>

			<Image
				src={'/images/carousel/bg.png'}
				alt={'section-background'}
				fill
			/>
		</div>
	)
}

export default MyServices
