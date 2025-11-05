import React from 'react'

import AchievementCard from '@/components/screens/Home/achievements/achievement-card'
import ComponentArticle from '@/components/shared/component-article'

const items = [
	// Вигаданий контент — заміни своїм
	{
		id: '1',
		variant: 'left' as const,
		title: 'New York Fashion Week',
		description:
			'Participated in New York Fashion Week, which allowed me to work with an international team, trendy brands, and see the fashion industry from the inside.',
		image: '/images/achievements/NFW.png'
	},
	{
		id: '2',
		variant: 'left' as const,
		title: 'New York Fashion Week',
		description:
			'Participated in New York Fashion Week, which allowed me to work with an international team, trendy brands, and see the fashion industry from the inside.',
		image: '/images/achievements/NFW.png'
	},
	{
		id: '3',
		variant: 'bottom' as const,
		title: "Editor's pick: Levi’s x Crocs, an upcycled blazer, and the film ...",
		description:
			'The turn of summer and autumn brings many emotions. We are surprised by the unexpected collection of iconic brands, we are delighted...',
		image: '/images/achievements/editor-picks.png'
	},
	{
		id: '4',
		variant: 'left' as const,
		title: 'Awarded by LEFT',
		description:
			'For fashion fashionFor fashion fashionFor fashion fashion',
		image: '/images/achievements/NFW.png'
	},
	{
		id: '5',
		variant: 'left' as const,
		title: 'Awarded by LEFT',
		description:
			'For fashion fashionFor fashion fashionFor fashion fashion',
		image: '/images/achievements/NFW.png'
	},
	{
		id: '6',
		variant: 'top' as const,
		title: 'All-white outfit, sneakers, and colorful accessories...',
		description:
			'It is one of the cornerstones of the office wardrobe, but thanks to fashion designers who in recent seasons have revived it on the runway, redesigning...',
		image: '/images/achievements/all-white.png'
	},
	{
		id: '7',
		variant: 'top' as const,
		title: 'The Pinterest Predicts 2025 Annual Trend Report Confirms the ...',
		description:
			'Trend forecasting can be tricky business, especially with the endless influx of fast-to-rise-and-fall fads — but not for Pinterest. Today, the platform unveiled its...',
		image: '/img.png'
	}
]

const Achievements = () => {
	return (
		<div className={'mt-[100px]'} id={'achievements'}>
			<ComponentArticle
				description={
					'Some textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome text'
				}
				title={'Achievements'}
			/>
			<div
				className='grid grid-cols-3 grid-rows-4 gap-5 max-w-[1348px] mx-auto max-h-[806px]
      '
			>
				{/* 1 */}
				<div className='col-start-1 col-end-3 row-start-1 row-end-2'>
					<AchievementCard {...items[0]} />
				</div>

				{/* 2 */}
				<div className='col-start-2 col-end-4 row-start-4 row-end-5'>
					<AchievementCard {...items[1]} />
				</div>

				{/* 5 */}
				<div className='col-start-1 col-end-2 row-start-2 row-end-3'>
					<AchievementCard {...items[4]} />
				</div>

				{/* 6 */}
				<div className='col-start-1 col-end-2 row-start-3 row-end-5'>
					<AchievementCard {...items[5]} />
				</div>

				{/* 3 */}
				<div className='col-start-2 col-end-3 row-start-2 row-end-4'>
					<AchievementCard {...items[2]} />
				</div>

				{/* 4 */}
				<div className='col-start-3 col-end-4 row-start-3 row-end-4'>
					<AchievementCard {...items[3]} />
				</div>

				{/* 7 */}
				<div className='col-start-3 col-end-4 row-start-1 row-end-3'>
					<AchievementCard {...items[6]} />
				</div>
			</div>
		</div>
	)
}

export default Achievements
