'use client'

import { ArrowRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import React, { useState } from 'react'

import AchievementCard from '@/components/screens/Home/achievements/achievement-card'
import ComponentArticle from '@/components/shared/component-article'
import { Button } from '@/components/ui/button'

const Achievements = () => {
	const t = useTranslations('Achievements')

	const [expanded, setExpanded] = useState(false)

	const items = [
		{
			id: 'hb1',
			variant: 'left' as const,
			title: t('hb1.title1'),
			description: t('hb1.showUp'),
			image: '/images/achievements/bazar.png',
			popInfo: {
				id: 'hb1',
				title: t('hb1.title2'),
				description: t('hb1.description'),
				url: 'https://www.harpersbazaar.com/es/moda/tendencias/a60024187/verde-oliva-color-tendencia-invierno-primavera-pasarelas-desfiles-estilistas/',
				image: '/images/achievements/popup-images/olive.png'
			}
		},
		{
			id: 'vogue',
			variant: 'left' as const,
			title: t('vogue.title1'),
			description: t('vogue.showUp'),
			image: '/images/achievements/vogue.png',
			popInfo: {
				id: 'vogue',
				title: t('vogue.title2'),
				description: t('vogue.description'),
				url: 'https://www.vogue.mx/articulo/como-llevar-faldas-elegantes-para-celebrar-las-fiestas-de-navidad-2023',
				image: '/images/achievements/popup-images/mexico.png'
			}
		},
		{
			id: 'cert',
			variant: 'bottom' as const,
			title: t('cert.title1'),
			description: t('cert.showUp'),
			image: '/images/achievements/cert.png',
			popInfo: {
				id: 'cert',
				title: t('cert.title2'),
				description: t('cert.description'),
				url: 'https://www.vogue.pl/a/redakcja-voguepl-poleca-zielona-granica-i-levis-x-crocs',
				image: '/images/achievements/popup-images/cert.png'
			}
		},
		{
			id: 'hb2',
			variant: 'left' as const,
			title: t('hb2.title1'),
			description: t('hb2.showUp'),
			image: '/images/achievements/elle.png',
			popInfo: {
				id: 'hb2',
				title: t('hb2.title2'),
				description: t('hb2.description'),
				url: 'https://www.ellecanada.com/fashion/fashion-weeks/the-best-street-style-at-new-york-fashion-week-spring-summer-2024',
				image: '/images/achievements/popup-images/vogue.png'
			}
		},
		{
			id: 'elle',
			variant: 'left' as const,
			title: t('elle.title1'),
			description: t('elle.showUp'),
			image: '/images/achievements/cosmo.jpg',
			popInfo: {
				id: 'elle',
				title: t('elle.title2'),
				description: t('elle.description'),
				url: 'https://www.elle.com/it/moda/street-style/g42878157/giacche-pelle-primavera-2023-street-style-new-york-fashion-week/',
				image: '/images/achievements/popup-images/my-outfit.jpg'
			}
		},
		{
			id: 'italia',
			variant: 'top' as const,
			title: t('italia.title1'),
			description: t('italia.showUp'),
			image: '/images/achievements/all-white.png',
			popInfo: {
				id: 'italia',
				title: t('italia.title2'),
				description: t('italia.description'),
				url: 'https://www.grazia.it/moda/get-the-look/completo-bianco-come-abbinare-power-suit-get-the-look-sneakers',
				image: '/images/achievements/popup-images/italia.png'
			}
		},
		{
			id: 'wwd',
			variant: 'top' as const,
			title: t('wwd.title1'),
			description: t('wwd.showUp'),
			image: '/images/achievements/wwd.png',
			popInfo: {
				id: 'wwd',
				title: t('wwd.title2'),
				description: t('wwd.description'),
				url: 'https://wwd.com/shop/shop-fashion/pinterest-predicts-2025-trend-report-1236736734/',
				image: '/images/achievements/popup-images/wwd.png'
			}
		}
	]

	return (
		<div
			className={'mt-[50px] md:mt-[75px] px-4 md:px-10'}
			id={'achievements'}
		>
			<ComponentArticle title={t('title')} />
			{/* Mobile: show only 2 items (or all when expanded) */}
			<div className='flex flex-col gap-5 md:hidden'>
				{(expanded ? items : items.slice(0, 2)).map(it => (
					<div key={it.id}>
						<AchievementCard {...it} />
					</div>
				))}

				<Button
					onClick={() => setExpanded(s => !s)}
					className='w-full flex items-center gap-3 mt-4 px-5 py-3 text-[14px]'
				>
					{expanded
						? t('seeLess') || 'See Less Achievements'
						: t('seeMore') || 'See More Achievements'}
					<ArrowRight size={32} />
				</Button>
			</div>

			{/* Desktop: grid layout (hidden on mobile) */}
			<div className='hidden md:grid grid-cols-1 md:grid-cols-3 md:grid-rows-4 gap-5 md:max-w-[1348px] md:mx-auto md:max-h-[806px] md:min-h-[694px] md:h-[calc(100vh-150px)]'>
				{/* 1 */}
				<div className='md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-2'>
					<AchievementCard {...items[0]} />
				</div>

				{/* 2 */}
				<div className='md:col-start-2 md:col-end-4 md:row-start-4 md:row-end-5'>
					<AchievementCard {...items[1]} />
				</div>

				{/* 5 */}
				<div className='md:col-start-1 md:col-end-2 md:row-start-2 md:row-end-3'>
					<AchievementCard {...items[4]} />
				</div>

				{/* 6 */}
				<div className='md:col-start-1 md:col-end-2 md:row-start-3 md:row-end-5'>
					<AchievementCard {...items[5]} />
				</div>

				{/* 3 */}
				<div className='md:col-start-2 md:col-end-3 md:row-start-2 md:row-end-4'>
					<AchievementCard {...items[2]} />
				</div>

				{/* 4 */}
				<div className='md:col-start-3 md:col-end-4 md:row-start-3 md:row-end-4'>
					<AchievementCard {...items[3]} />
				</div>

				{/* 7 */}
				<div className='md:col-start-3 md:col-end-4 md:row-start-1 md:row-end-3'>
					<AchievementCard {...items[6]} />
				</div>
			</div>
		</div>
	)
}

export default Achievements
