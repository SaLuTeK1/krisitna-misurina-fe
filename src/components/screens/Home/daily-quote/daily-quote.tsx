'use client'

import { Quote } from 'lucide-react'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import React from 'react'

import { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IQuote } from '@/shared/interfaces/quote.interface'

const DailyQuote = ({ quote }: { quote: IQuote }) => {
	const locale = useLocale() as Locale

	return (
		<div
			className={
				'relative py-5 md:py-8 flex flex-col mt-[50px] md:mt-[75px] px-4 md:px-[19.03%]'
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
			<div
				className={
					'ql-editor text-white mb-[50px] text-[14px] md:leading-[130%] leading-[150%] md:text-[30px] italic font-second'
				}
				dangerouslySetInnerHTML={{
					__html: getLocalizedText(quote?.text, locale)
				}}
			/>
			<div className={'flex items-center gap-1 md:gap-6 md:mb-[83px]'}>
				<div
					className={
						'relative aspect-square rounded-full overflow-hidden h-[50px] md:h-[70px]'
					}
				>
					<Image
						src={quote.avatar || '/images/kristina-avatar.png'}
						alt={'Khrystyna'}
						fill
						sizes={'70px'}
						style={{ objectFit: 'cover' }}
					/>
				</div>
				<span
					className={
						'font-font3 text-[16px] md:text-[22px] text-white font-semibold uppercase'
					}
				>
					Khrystyna Misurahina
				</span>
			</div>
			<Image
				src={quote.image || '/images/daily-quote.png'}
				alt={'Daily quote image'}
				fill
				style={{ objectFit: 'cover' }}
				className={'z-[-1]'}
			/>
		</div>
	)
}

export default DailyQuote
