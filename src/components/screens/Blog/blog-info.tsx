import { useLocale } from 'next-intl'
import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/i18n'
import { formatDateTime, getLocalizedText } from '@/lib/utils'
import { IBlog } from '@/shared/interfaces/blog.interface'

interface Props {
	blog: IBlog
}

const BlogInfo = ({ blog }: Props) => {
	const locale = useLocale() as Locale
	const { sections, createdAt, readingTime } = blog

	return (
		<div className={' pt-[50px] border-black border-b'}>
			<section
				className={
					'flex items-center justify-between md:justify-start gap-8 pb-[50px] border-b px-4 md:px-[3.195vw] border-black'
				}
			>
				<div className={'flex flex-col gap-2.5'}>
					<span
						className={
							'md:italic font-second text-[16px] md:text-[22px] text-[#98989a] font-semibold leading-[150%] tracking-wider'
						}
					>
						Publication Date
					</span>
					<span
						className={
							'md:italic font-second text-[16px] md:text-[20px] font-medium leading-[150%] tracking-wider'
						}
					>
						{formatDateTime(createdAt)}
					</span>
				</div>
				{readingTime && (
					<div className={'flex flex-col gap-2.5'}>
						<span
							className={
								'md:italic font-second text-[16px] md:text-[22px] text-[#98989a] font-semibold leading-[150%] tracking-wider'
							}
						>
							Reading Time
						</span>
						<span
							className={
								'md:italic font-second text-[16px] md:text-[20px] font-medium leading-[150%] tracking-wider'
							}
						>
							{readingTime}
						</span>
					</div>
				)}
			</section>
			<section
				className={'pt-[50px] px-4 md:px-[3.195vw] pb-[50px] md:pb-0'}
			>
				<span
					className={
						'font-second text-[18px] md:text-[22px] italic font-semibold leading-[150%] tracking-wider text-black'
					}
				>
					Sections
				</span>
				<ul className={'pl-2 mt-6 flex flex-col gap-5'}>
					{sections &&
						sections.length > 0 &&
						sections.map(section => (
							<li
								key={section.id}
								className={
									'list-disc ml-5 text-black text-[16px] md:text-[20px] leading-[150%]'
								}
							>
								<Link
									href={`#${section.id}`}
									className={'font-second font-medium'}
								>
									{getLocalizedText(section.name, locale)}
								</Link>
							</li>
						))}
				</ul>
			</section>
		</div>
	)
}

export { BlogInfo }
