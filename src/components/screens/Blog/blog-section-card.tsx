'use client'

import { useLocale } from 'next-intl'
import Image from 'next/image'
import React, { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
	Carousel,
	CarouselContent,
	CarouselItem
} from '@/components/ui/carousel'
import {
	Dialog,
	DialogClose,
	DialogContent,
	DialogFooter,
	DialogHeader
} from '@/components/ui/dialog'

import type { Locale } from '@/i18n'
import { cn, getLocalizedText } from '@/lib/utils'
import { ISection } from '@/shared/interfaces/blog.interface'

interface Props {
	section: ISection
	isLast: boolean
}

const BlogSectionCard = ({ section, isLast }: Props) => {
	const locale = useLocale() as Locale
	const { id, name, text, images } = section

	const [lightboxOpen, setLightboxOpen] = useState(false)
	const [activeIndex, setActiveIndex] = useState(0)

	const openLightbox = (index: number) => {
		setActiveIndex(index)
		setLightboxOpen(true)
	}

	const nextLightbox = () => {
		if (!images) return
		setActiveIndex(i => (i + 1) % images.length)
	}

	const prevLightbox = () => {
		if (!images) return
		setActiveIndex(i => (i - 1 + images.length) % images.length)
	}

	return (
		<article
			id={id}
			className={cn(
				'flex flex-col gap-6',
				isLast ? 'mb-[50px]' : 'mb-[25px]'
			)}
		>
			<span
				className={
					'font-second text-[18px] md:text-[22px] italic font-semibold leading-[150%] tracking-wider text-black'
				}
			>
				{getLocalizedText(name, locale)}
			</span>

			{images && images.length > 0 && (
				<div className={'w-full'}>
					{/* Embla carousel showing 3 slides per view */}
					<Carousel
						opts={{
							align: 'start',
							containScroll: 'trimSnaps',
							loop: false
						}}
						className='relative'
					>
						<CarouselContent className='flex gap-2 -ml-0'>
							{images.map((imageUrl, index) => (
								<CarouselItem
									key={index}
									className={cn(
										'basis-[33.333%] md:basis-1/3'
									)}
								>
									<div
										className='relative aspect-[273/390] overflow-hidden rounded-md cursor-pointer'
										onClick={() => openLightbox(index)}
									>
										<Image
											src={imageUrl.url}
											alt={`Section Image ${index + 1}`}
											fill
											style={{ objectFit: 'cover' }}
										/>
									</div>
								</CarouselItem>
							))}
						</CarouselContent>
					</Carousel>
				</div>
			)}

			<div
				className=' ql-editor
    font-second text-[16px] md:text-[22px] leading-[150%] tracking-wider text-black break-words hyphens-auto
    [&_ul]:list-disc [&_ul]:pl-6
    [&_ol]:list-decimal [&_ol]:pl-6
    [&_li]:my-1
  '
				dangerouslySetInnerHTML={{
					__html: getLocalizedText(text, locale)
				}}
			/>

			{/* Lightbox dialog */}
			<Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
				<DialogContent className={'w-[min(900px,95vw)] p-6'}>
					<DialogHeader className='flex items-center justify-between pr-10'>
						<DialogClose />
					</DialogHeader>

					<div className='w-full flex items-center justify-center my-4'>
						<div className='relative w-full h-[57vh] max-h-[800px]'>
							{images && images[activeIndex] && (
								<Image
									src={images[activeIndex].url}
									alt={`Lightbox Image ${activeIndex + 1}`}
									fill
									style={{ objectFit: 'contain' }}
								/>
							)}
						</div>
					</div>

					<div className={'flex items-center justify-center mb-4'}>
						{images && images[activeIndex] && (
							<span>{images[activeIndex].title}</span>
						)}
					</div>

					<DialogFooter className='flex items-center flex-row gap-4 justify-center'>
						<Button onClick={prevLightbox} variant={'secondary'}>
							Prev
						</Button>
						<Button onClick={nextLightbox}>Next</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</article>
	)
}

export default BlogSectionCard
