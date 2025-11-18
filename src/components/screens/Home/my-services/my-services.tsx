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
import { serviceTypeEnums } from '@/shared/interfaces/service.interface'

// приклад — підкрути під свій дизайн
export const LEVEL_STYLES = [
	{
		// 0 — центр
		card: 'aspect-[242/350] md:aspect-[407/593] h-[350px] md:h-[573px] scale-100 opacity-100',
		item: 'z-30'
	},
	{
		// 1 — сусіди
		card: 'aspect-[256/296] md:aspect-[407/400] h-[296px] md:h-[380px] scale-95 ',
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

const MyServices = () => {
	const services = [
		{
			title: 'The Style Compass',
			image: '/images/carousel/carousel-1.png',
			description:
				'Clear understanding of your personal style, silhouettes that flatter your figure, visual outfit examples, confident shopping guidance, and a strong foundation for your capsule wardrobe.',
			price: '99.24',
			duration: '7 Days',
			supportAfter: '2 Weeks',
			smallDescription:
				'You’ll gain a clear understanding of your personal style, discover silhouettes that flatter your figure, get visual outfit examples, shop with confidence...',
			type: serviceTypeEnums.both,
			includes: [
				'Questionnaire – You share your lifestyle, rhythm, and preferences.',
				'Consultation – We discuss your goals, style, and wardrobe.',
				'Appearance analysis – Body proportions, colors, and silhouettes.',
				'Style direction – Recommendations and an aesthetic tailored to you.',
				'PDF Guide – A personalized file with analysis, silhouettes, models, and visual examples.',
				'Follow-up discussion – I answer all your questions and refine details.'
			]
		},
		{
			title: 'The Style Compass2',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass3',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass4',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass5',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass1',
			image: '/images/carousel/carousel-1.png',
			description:
				'Clear understanding of your personal style, silhouettes that flatter your figure, visual outfit examples, confident shopping guidance, and a strong foundation for your capsule wardrobe.',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass2',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass3',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass4',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
		},
		{
			title: 'The Style Compass5',
			image: '/images/carousel/carousel-1.png',
			description: 'sdfsdfsdfsd sdjfksd sdj fsd fs df  dsfs',
			price: '99.24',
			duration: '20 Days',
			supportAfter: '2 Weeks',
			type: serviceTypeEnums.both,
			includes: [
				'lol',
				'Questionnaire – You share your lifestyle, rhythm, and preferences.'
			]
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
		<div
			className={'relative mt-[50px] md:mt-[100px] h-screen'}
			id={'services'}
		>
			<p
				className={
					'z-10 absolute mx-auto font-font3 text-[36px] md:text-[70px] font-medium md:font-semibold text-center w-full mt-[50px] text-white'
				}
			>
				SERVICES
			</p>

			<div className='relative z-10 w-wrap h-screen mx-auto flex items-center justify-center'>
				<Carousel
					opts={{
						loop: true,
						align: 'center'
					}}
					setApi={setApi}
					className='w-full  md:mt-[60px]'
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
				objectFit={'cover'}
			/>
		</div>
	)
}

export default MyServices
