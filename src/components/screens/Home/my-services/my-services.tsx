'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import React from 'react'

import MyServiceCard from '@/components/screens/Home/my-services/my-service-card'
import { SlideIndicators } from '@/components/screens/Home/my-services/slider-indicators'
import {
	Carousel,
	type CarouselApi,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious
} from '@/components/ui/carousel'

import { cn, levelByDistance } from '@/lib/utils'
import { IService } from '@/shared/interfaces/service.interface'

// приклад — підкрути під свій дизайн
export const LEVEL_STYLES = [
	{
		// 0 — центр
		card: 'aspect-[242/350] md:aspect-[407/593] h-[350px] md:h-[573px] scale-100 opacity-100',
		item: 'z-30'
	},
	{
		// 1 — сусіди
		card: 'aspect-[206/296] md:aspect-[407/400] h-[296px] md:h-[380px] scale-95 ',
		item: 'z-20'
	},
	{
		// 2 — дальні
		card: 'aspect-[349/343] h-[250px] md:h-[323px] scale-90 ',
		item: 'z-10'
	},
	{
		// 3 — ще дальші
		card: 'aspect-[320/300] h-[200px] md:h-[280px] scale-90 opacity-0',
		item: 'z-0'
	}
] as const

const MyServices = ({ services }: { services: IService[] }) => {
	const [api, setApi] = React.useState<CarouselApi>()
	const [current, setCurrent] = React.useState(0)
	const t = useTranslations('Services')

	React.useEffect(() => {
		if (!api) {
			return
		}

		setCurrent(api.selectedScrollSnap())

		api.on('select', () => {
			setCurrent(api.selectedScrollSnap())
		})
	}, [api])

	const servicesMore = [...services, ...services, ...services, ...services]

	return (
		<div
			className={
				'relative mt-[50px] md:mt-[75px] md:min-h-[820px] md:h-screen select-none'
			}
			id={'services'}
		>
			<p
				className={
					'z-10 absolute uppercase mx-auto font-font3 text-[36px] md:text-[70px] font-medium md:font-semibold text-center w-full mt-[50px] text-white'
				}
			>
				{t('text')}
			</p>

			<div className='relative z-10 w-wrap md:min-h-[820px] md:h-screen mx-auto flex items-center justify-center pt-6 md:pt-[75px]'>
				<Carousel
					opts={{
						loop: true,
						align: 'center'
					}}
					setApi={setApi}
					className='w-full h-full flex items-center'
				>
					<CarouselContent className={'h-[593px]'}>
						{servicesMore &&
							servicesMore.map((service, index) => {
								const level = levelByDistance(
									index,
									current,
									servicesMore.length
								) as 0 | 1 | 2 | 3
								const hidden = level === 3

								return (
									<CarouselItem
										key={index}
										className={cn(
											'basis-[25%] md:basis-[15%] pl-4 flex items-center justify-center transition-all duration-500',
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

					{/* Bottom controls: left arrow, indicators, right arrow */}
					<div className='absolute left-0 right-0 bottom-6 flex justify-center z-40 pointer-events-none'>
						<div className='relative pointer-events-auto flex items-center gap-6'>
							{/* left arrow */}
							<CarouselPrevious
								variant='secondary'
								className='pointer-events-auto static -translate-0'
							/>
							{/* indicators */}
							<SlideIndicators
								api={api}
								current={current}
								length={servicesMore.length}
							/>
							{/* right arrow */}
							<CarouselNext
								variant='secondary'
								className='pointer-events-auto static -translate-0'
							/>
						</div>
					</div>
				</Carousel>
			</div>

			<Image
				src={'/images/carousel/bg.png'}
				alt={'section-background'}
				fill
				sizes={'100vw'}
				style={{ objectFit: 'cover' }}
			/>
		</div>
	)
}

export default MyServices
