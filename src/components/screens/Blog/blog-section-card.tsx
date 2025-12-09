import { useLocale } from 'next-intl'
import Image from 'next/image'
import React from 'react'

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
				<div className={'flex items-center gap-2'}>
					{images?.map((imageUrl, index) => (
						<div
							key={index}
							className={'relative aspect-[273/390] w-1/3'}
						>
							<Image
								src={imageUrl}
								alt={`Section Image ${index + 1}`}
								style={{ objectFit: 'cover' }}
								fill
							/>
						</div>
					))}
				</div>
			)}
			<div
				className={
					'font-second md:italic text-[16px] md:text-[22px] leading-[150%] tracking-wider text-black'
				}
				dangerouslySetInnerHTML={{
					__html: getLocalizedText(text, locale)
				}}
			/>
		</article>
	)
}

export default BlogSectionCard
