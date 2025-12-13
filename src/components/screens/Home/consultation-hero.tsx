'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect } from 'react'

import { Button } from '@/components/ui/button'

import { useOppositeCarouselScroll } from './hooks/use-opposite-carousel-scroll'
import { cn } from '@/lib/utils'

const leftCarouselImages = [
	{ src: '/images/hook/4.png', alt: 'Autumn look in a red coat' },
	{ src: '/images/hook/2.png', alt: 'Neutral capsule wardrobe' },
	{ src: '/images/hook/3.png', alt: 'Blog editorial outfit' },
	{ src: '/images/hook/4.png', alt: 'Modern coat silhouette' },
	{ src: '/images/hook/1.png', alt: 'Street style inspiration4' }
]

const rightCarouselImages = [
	{ src: '/images/hook/3.png', alt: 'Blog editorial outfit r' },
	{ src: '/images/hook/1.png', alt: 'Modern coat silhouette r' },
	{ src: '/images/hook/2.png', alt: 'Minimalist everyday set r' },
	{ src: '/images/hook/4.png', alt: 'Modern coat silhouette r' },
	{ src: '/images/hook/2.png', alt: 'Neutral capsule wardrobe r' }
]

const CarouselColumn = ({
	images,
	className
}: {
	images: { src: string; alt: string }[]
	className?: string
}) => {
	return (
		<div className={className}>
			{images.map(image => (
				<div
					key={image.src + image.alt}
					className='relative h-[378px] mb-5 w-[272px] overflow-hidden rounded-main bg-white/20 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur-md'
				>
					<Image
						src={image.src}
						alt={image.alt}
						fill
						sizes={'100vw'}
						className='object-cover'
						priority={false}
					/>
				</div>
			))}
		</div>
	)
}

const MobileCarousel = ({
	images
}: {
	images: { src: string; alt: string }[]
}) => {
	// Use snapping embla (not dragFree) so slides snap into place
	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: true,
		align: 'center',
		dragFree: false,
		skipSnaps: false,
		containScroll: 'trimSnaps'
	}) // Re-init embla on resize / when api becomes available to avoid odd behavior
	useEffect(() => {
		if (!emblaApi) return
		const onResize = () => emblaApi.reInit()
		window.addEventListener('resize', onResize)
		return () => window.removeEventListener('resize', onResize)
	}, [emblaApi])
	return (
		<div className='md:hidden mt-6'>
			<div className='-mx-4 px-4'>
				<div className='embla overflow-hidden'>
					<div
						ref={emblaRef}
						className='overflow-hidden'
						style={{
							touchAction: 'pan-y',
							WebkitOverflowScrolling: 'touch'
						}}
					>
						<div className='flex py-2 items-center ml-5'>
							{images.map(image => (
								<div
									key={image.src + image.alt}
									className={cn(
										'relative flex-none w-[218px] h-[312px] rounded-[18px] overflow-hidden bg-white/20',
										'ml-5'
									)}
								>
									<Image
										src={image.src}
										alt={image.alt}
										fill
										className='object-cover'
										priority={false}
									/>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

const ConsultationHero = () => {
	const { containerRef, leftCarouselRef, rightCarouselRef } =
		useOppositeCarouselScroll()
	const t = useTranslations('Hook')
	const btn = useTranslations('Buttons')

	// combine images for mobile view (deduplicating simple way)
	const mobileImages = [...leftCarouselImages, ...rightCarouselImages]

	return (
		<section
			ref={containerRef}
			className='relative mt-14 px-4 md:mt-[75px] md:px-0 md:h-[557px] md:mx-auto md:w-wrap'
		>
			<div className='relative h-full pb-10 md:pb-0 overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-r from-[#5f704d] via-[#6b8156] to-[#5c7049]'>
				<Image
					src='/images/hook-bg.png'
					alt='Soft green gradient background'
					fill
					priority
					className='object-cover opacity-70'
				/>

				<div className='relative z-[1] mx-auto flex max-w-[1200px] h-full flex-col items-center justify-center gap-10 px-4 py-10 md:w-wrap md:flex-row md:items-center md:py-16'>
					<div
						ref={leftCarouselRef}
						className='hidden w-[272px] shrink-0 flex-col gap-4 md:flex lg:w-[272px]'
					>
						<CarouselColumn images={leftCarouselImages} />
					</div>

					<div className='flex flex-1 flex-col items-center gap-6 text-center font-font3 text-white'>
						<div className='flex flex-col gap-6'>
							<h2 className='text-[32px] md:text-[36px] uppercase md:font-semibold leading-[150%] '>
								{t('title')}
							</h2>
							<p className='font-second text-[13px] md:text-base leading-[150%] md:font-medium text-white md:text-[20px]'>
								{t('subtitle')}
							</p>
						</div>
						<div className='flex flex-col md:flex-row gap-5 w-full	'>
							<Button
								asChild
								className='flex-1 px-0 min-w-full md:min-w-[228px]'
							>
								<Link href='#consultation'>
									{btn('consultation')}
								</Link>
							</Button>

							<Button
								asChild
								variant='outline'
								className='flex-1 px-0 min-w-full md:min-w-[228px]'
							>
								<a
									href='https://t.me/khristuna'
									target='_blank'
									rel='noreferrer noopener'
									className='flex items-center gap-2 font-medium'
								>
									{btn('telegram')}
									<ArrowRight className='size-4' />
								</a>
							</Button>
						</div>
					</div>

					<div
						ref={rightCarouselRef}
						className='hidden w-[272px] shrink-0 flex-col gap-4 md:flex lg:w-[272px]'
					>
						<CarouselColumn images={rightCarouselImages} />
					</div>
				</div>

				{/* mobile carousel shown only on small screens */}
				<MobileCarousel images={mobileImages} />
			</div>
		</section>
	)
}

export default ConsultationHero
