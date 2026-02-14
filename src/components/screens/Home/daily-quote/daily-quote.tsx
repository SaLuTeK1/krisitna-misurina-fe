'use client'

import { Quote } from 'lucide-react'
import { useLocale } from 'next-intl'
import Image from 'next/image'
import React from 'react'

import { useIsMobile } from '@/hooks/useIsMobile'

import { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IQuote } from '@/shared/interfaces/quote.interface'

const DailyQuote = ({ quote }: { quote: IQuote }) => {
	const locale = useLocale() as Locale
	const isMobile = useIsMobile()

	return (
		<div
			className={
				'relative py-5 md:py-8 flex flex-col lg:min-h-[600px] mt-[50px] md:mt-[75px] pl-[30%] pr-[2%] md:pr-[10.03%] md:pl-[35.03%]'
			}
		>
			<div
				className={
					'flex items-center justify-center mb-[46px] md:mb-[102px] gap-2 md:gap-3.5 text-neutral-200'
				}
			>
				<Quote
					size={isMobile ? 20 : 32}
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
					'ql-editor text-white mb-2 md:mb-[42px] text-[14px] md:leading-[130%] leading-[150%] md:text-[30px] italic font-second'
				}
				dangerouslySetInnerHTML={{
					__html: getLocalizedText(quote?.text, locale)
				}}
			/>
			<div className={'flex items-center gap-2 md:gap-6 md:mb-[83px]'}>
				<div
					className={
						'relative aspect-square rounded-full overflow-hidden h-[26px] md:h-[50px]'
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
						'font-font3 text-[10px] md:text-[18px] text-white font-semibold uppercase'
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
