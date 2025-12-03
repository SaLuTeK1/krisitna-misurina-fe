'use client'

import { useTranslations } from 'next-intl'
import React, { useEffect, useRef, useState } from 'react'

import CommentCard from '@/components/screens/Home/comments/comment-card'
import ComponentArticle from '@/components/shared/component-article'
import { Button } from '@/components/ui/button'

const commentsData = [
	{
		id: '1',
		name: 'Olena P.',
		role: 'Entrepreneur',
		comment:
			'Thank you so much! We built my fall-winter wardrobe, and I can’t wait to start spring-summer. You structured not only my closet but also my thoughts — now I clearly know what makes me look my best. Love the outfits and how easy it is to work with you ❤️'
	},
	{
		id: '2',
		name: 'Natalia K.',
		role: 'Psychiatrist',
		comment:
			'Thank you for your work, especially for your delicacy, professionalism, and good taste — not only in style matters but overall! I felt very comfortable working with you and plan to continue ❤️❤️❤️'
	},
	{
		id: '3',
		name: 'Sveta',
		role: 'IT Sales',
		comment:
			'Kristi, promise me you’ll always take me as a client when you become famous 😅 I’m absolutely delighted with my work outfits. I get so many compliments!'
	},
	{
		id: '4',
		name: 'Kristina P.',
		role: 'Entrepreneur',
		comment:
			'The outfits you created are stunning 😍 Love that we sorted my wardrobe and built a capsule. And it’s so convenient with the Mush app — the whole wardrobe right before my eyes. Shopping has never been so easy — you see exactly what suits me. You’re awesome 🫶🏼'
	},
	{
		id: '5',
		name: 'Svitlana B.',
		role: 'Wedding Hairstylist',
		comment:
			'Kristi, thank you so much! Honestly, I’ve been getting by with just 5 pieces I wear every day, all in black. But your selection is just WOW. That’s exactly what I was missing — color, for the past two years. Although, as you see, I resist a bit 😅 Thank you for such a tremendous job ❤️'
	},
	{
		id: '6',
		name: 'Vlada C.',
		role: 'Freelancer',
		comment:
			'Hi 🙂\nThank you for the consultation 💛 You picked a stylish, practical wardrobe with basics + cool accents, all within my budget. You showed how to style what I already have, gave tips on my body shape, hair & makeup — just top-notch! 🙌'
	},
	{
		id: '7',
		name: 'Jenya P.',
		role: 'Mother of Two',
		comment:
			'Thank you so much. Creating a capsule wardrobe was the best decision. You understood exactly what I wanted, and now I’m excited to wear everything 🥰 I can’t wait to wear my capsule! Thank you for teaching me not to be afraid of larger sizes ❤️'
	}
]

const Comments = () => {
	return (
		<div className='mt-[50px] md:mt-[100px]' id={'comments'}>
			<ComponentArticle title='Comments' />

			{/* Mobile horizontal scroller (2 per view) */}
			<MobileComments comments={commentsData} />

			{/* Desktop horizontal scroller (simple overflow-x) */}
			<DesktopComments comments={commentsData} />
		</div>
	)
}

export default Comments

function MobileComments({ comments }: { comments: typeof commentsData }) {
	const btn = useTranslations('Buttons')
	const containerRef = useRef<HTMLDivElement | null>(null)
	const [canPrev, setCanPrev] = useState(false)
	const [canNext, setCanNext] = useState(true)

	// chunk comments into columns of 2
	const columns = [] as (typeof commentsData)[]
	for (let i = 0; i < comments.length; i += 2) {
		columns.push(comments.slice(i, i + 2))
	}

	useEffect(() => {
		const el = containerRef.current
		if (!el) return

		const update = () => {
			setCanPrev(el.scrollLeft > 0)
			setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 1)
		}

		update()
		el.addEventListener('scroll', update, { passive: true })
		const ro = new ResizeObserver(update)
		ro.observe(el)

		return () => {
			el.removeEventListener('scroll', update)
			ro.disconnect()
		}
	}, [comments])

	const scrollNext = () => {
		const el = containerRef.current
		if (!el) return
		el.scrollBy({ left: el.clientWidth, behavior: 'smooth' })
	}

	const scrollPrev = () => {
		const el = containerRef.current
		if (!el) return
		el.scrollBy({ left: -el.clientWidth, behavior: 'smooth' })
	}

	return (
		<div className='md:hidden w-wrap mx-auto mt-6'>
			<div className='overflow-hidden '>
				{/* horizontal scroller: each child is a column with 2 stacked comments */}
				<div
					ref={containerRef}
					className='flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar '
				>
					{columns.map((col, idx) => (
						<div
							key={idx}
							className='flex-shrink-0 w-full snap-start'
						>
							<div className='flex flex-col gap-5'>
								{col.map(c => (
									<div key={c.id}>
										<CommentCard
											comment={c.comment}
											name={c.name}
											role={c.role}
										/>
									</div>
								))}
							</div>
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

function DesktopComments({ comments }: { comments: typeof commentsData }) {
	return (
		<div className='hidden md:block w-wrap mx-auto mt-6'>
			<div className='flex gap-6 overflow-x-auto -mx-4 px-4 no-scrollbar'>
				{comments.map(c => (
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
	)
}
