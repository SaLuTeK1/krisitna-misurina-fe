import { Quote } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const DailyQuote = () => {
	return (
		<div
			className={
				'relative py-5 md:py-8 flex flex-col mt-[50px] md:mt-[100px] px-4 md:px-[19.03%]'
			}
		>
			<div
				className={
					'flex items-center justify-center mb-[93px] md:mb-[172px] gap-3.5 text-neutral-200'
				}
			>
				<Quote
					className={'rotate-180'}
					fill={'currentColor'}
					color={'currentColor'}
				/>
				<span
					className={
						'flex font-second text-[16px] md:text-[22px] md:font-bold'
					}
				>
					Daily Quote
				</span>
			</div>
			<blockquote
				className={
					'text-white mb-[50px] text-[14px] md:leading-[130%] leading-[150%] md:text-[35px] italic font-second'
				}
			>
				&#34;My approach to style is not about trends, but about the
				person. It is a language without words. I create a wardrobe that
				works for your life, emphasizes individuality and makes everyday
				life easier and more beautiful.&#34;
			</blockquote>
			<div className={'flex items-center gap-1 md:gap-6 md:mb-[83px]'}>
				<div
					className={
						'relative aspect-square rounded-full overflow-hidden h-[50px] md:h-[70px]'
					}
				>
					<Image
						src={'/images/kristina-avatar.png'}
						alt={'Khrystyna'}
						fill
						objectFit={'cover'}
					/>
				</div>
				<span
					className={
						'font-font3 text-[16px] md:text-[28px] text-white font-semibold uppercase'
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
