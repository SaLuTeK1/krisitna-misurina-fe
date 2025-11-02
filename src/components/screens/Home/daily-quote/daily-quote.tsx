import { Quote } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const DailyQuote = () => {
	return (
		<div className={'relative py-8 flex flex-col mt-[100px] px-[19.03%]'}>
			<div
				className={
					'flex items-center justify-center mb-[172px] gap-3.5 text-neutral-200'
				}
			>
				<Quote
					className={'rotate-180'}
					fill={'currentColor'}
					color={'currentColor'}
				/>
				<span className={'flex  text-[22px] font-bold'}>
					Daily Quote
				</span>
			</div>
			<blockquote
				className={
					'text-white mb-[50px] text-[35px] italic font-second-family'
				}
			>
				&#34;My approach to style is not about trends, but about the
				person. It is a language without words. I create a wardrobe that
				works for your life, emphasizes individuality and makes everyday
				life easier and more beautiful.&#34;
			</blockquote>
			<div className={'flex items-center gap-6 mb-[83px]'}>
				<Image
					src={'/images/kristina-avatar.png'}
					alt={'Khrystyna'}
					width={70}
					height={70}
				/>
				<span
					className={
						'font-font3 text-[28px] text-white font-semibold uppercase'
					}
				>
					Khrystyna Misurahina
				</span>
			</div>
			<Image
				src={'/images/daily-quote.png'}
				alt={'Daily quote image'}
				fill
				objectFit={'cover'}
				className={'z-[-1]'}
			/>
		</div>
	)
}

export default DailyQuote
