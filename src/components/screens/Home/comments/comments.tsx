'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { useTranslations } from 'next-intl'
import React, { useEffect, useState } from 'react'

import CommentCard from '@/components/screens/Home/comments/comment-card'
import ComponentArticle from '@/components/shared/component-article'
import { Button } from '@/components/ui/button'

type Comment = {
	id: string
	name: string
	role: string
	comment: string
}

const Comments = () => {
	const t = useTranslations('Comments')

	const commentsData = [
		{
			id: '1',
			name: 'Olena P.',
			role: 'Entrepreneur',
			comment: t('comment1')
		},
		{
			id: '3',
			name: 'Sveta',
			role: 'IT Sales',
			comment: t('comment3')
		},
		{
			id: '4',
			name: 'Kristina P.',
			role: 'Entrepreneur',
			comment: t('comment4')
		},
		{
			id: '5',
			name: 'Svitlana B.',
			role: 'Wedding Hairstylist',
			comment: t('comment5')
		},
		{
			id: '6',
			name: 'Vlada C.',
			role: 'Freelancer',
			comment: t('comment6')
		},
		{
			id: '7',
			name: 'Jenya P.',
			role: 'Mother of Two',
			comment: t('comment7')
		},
		{
			id: '2',
			name: 'Natalia K.',
			role: 'Psychiatrist',
			comment: t('comment2')
		}
	]

	return (
		<div className='mt-[50px] md:mt-[75px]' id={'comments'}>
			<ComponentArticle title={t('title')} />

			{/* Mobile horizontal scroller (2 per view: each slide contains 2 stacked comments) */}
			<MobileComments comments={commentsData} />

			{/* Desktop horizontal carousel (single comment slides, multiple visible) */}
			<DesktopComments comments={commentsData} />
		</div>
	)
}

export default Comments

function MobileComments({ comments }: { comments: Comment[] }) {
	const btn = useTranslations('Buttons')
	// chunk comments into columns of 2 (each embla slide)
	const slides: Comment[][] = []
	for (let i = 0; i < comments.length; i += 2) {
		slides.push(comments.slice(i, i + 2))
	}

	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: false,
		align: 'start'
	})
	const [canPrev, setCanPrev] = useState(false)
	const [canNext, setCanNext] = useState(false)

	useEffect(() => {
		const update = () => {
			if (!emblaApi) return
			setCanPrev(emblaApi.canScrollPrev())
			setCanNext(emblaApi.canScrollNext())
		}

		update()
		emblaApi?.on('select', update)
		emblaApi?.on('reInit', update)

		return () => {
			emblaApi?.off('select', update)
			emblaApi?.off('reInit', update)
		}
	}, [emblaApi, comments])

	const scrollNext = () => emblaApi?.scrollNext()
	const scrollPrev = () => emblaApi?.scrollPrev()

	return (
		<div className='md:hidden w-wrap mx-auto mt-6'>
			<div className='overflow-hidden'>
				<div ref={emblaRef} className='overflow-hidden px-3 pb-5'>
					<div className='flex gap-5'>
						{slides.map((col: Comment[], idx: number) => (
							<div key={idx} className='flex-shrink-0 w-full'>
								<div className='flex flex-col gap-5'>
									{col.map((c: Comment) => (
										<CommentCard
											key={c.id}
											comment={c.comment}
											name={c.name}
											role={c.role}
										/>
									))}
								</div>
							</div>
						))}
					</div>
				</div>
			</div>

			<div className='flex items-center justify-center gap-4 mt-4'>
				<Button
					size='default'
					variant='outline'
					onClick={scrollPrev}
					disabled={!canPrev}
					className={'px-[60px]'}
				>
					{btn('prev')}
				</Button>
				<Button
					size='default'
					variant='default'
					onClick={scrollNext}
					disabled={!canNext}
					className={'px-[60px]'}
				>
					{btn('next')}
				</Button>
			</div>
		</div>
	)
}

function DesktopComments({ comments }: { comments: Comment[] }) {
	const btn = useTranslations('Buttons')
	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: false,
		align: 'start'
	})
	const [canPrev, setCanPrev] = useState(false)
	const [canNext, setCanNext] = useState(false)

	useEffect(() => {
		const update = () => {
			if (!emblaApi) return
			setCanPrev(emblaApi.canScrollPrev())
			setCanNext(emblaApi.canScrollNext())
		}

		update()
		emblaApi?.on('select', update)
		emblaApi?.on('reInit', update)

		return () => {
			emblaApi?.off('select', update)
			emblaApi?.off('reInit', update)
		}
	}, [emblaApi, comments])

	const scrollNext = () => emblaApi?.scrollNext()
	const scrollPrev = () => emblaApi?.scrollPrev()

	return (
		<div className='hidden md:block w-wrap mx-auto mt-6'>
			<div ref={emblaRef} className='overflow-hidden'>
				<div className='flex gap-6 -ml-2 mr-2 px-4 no-scrollbar'>
					{comments.map((c: Comment) => (
						<div key={c.id} className='flex-shrink-0 w-[360px]'>
							<CommentCard
								comment={c.comment}
								name={c.name}
								role={c.role}
							/>
						</div>
					))}
				</div>
			</div>
			<div className='flex items-center justify-center gap-4 mt-4'>
				<Button
					size='default'
					variant='outline'
					onClick={scrollPrev}
					disabled={!canPrev}
					className={'px-[60px]'}
				>
					{btn('prev')}
				</Button>
				<Button
					size='default'
					variant='default'
					onClick={scrollNext}
					disabled={!canNext}
					className={'px-[60px]'}
				>
					{btn('next')}
				</Button>
			</div>
		</div>
	)
}
