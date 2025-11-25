import { useLocale } from 'next-intl'
import Image from 'next/image'
import React from 'react'

import { BlogInfo } from '@/components/screens/Blog/blog-info'
import { BlogSections } from '@/components/screens/Blog/blog-sections'

import type { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IBlog } from '@/shared/interfaces/blog.interface'

interface Props {
	blog: IBlog
}

const BlogTemplate = ({ blog }: Props) => {
	const locale = useLocale() as Locale
	const { snippet, title, imageUrl, sections } = blog

	return (
		<div className='pt-[118px]'>
			<div className='relative h-[582px] w-full grid place-content-center'>
				<Image
					src={imageUrl}
					alt={title.en}
					fill
					className='object-cover'
					priority
				/>

				<div className='absolute inset-0 bg-gradient-to-b from-transparent via-black/30 to-black' />

				<h1 className='z-10 text-center font-font3 text-[35px] md:text-[75px] font-medium md:font-semibold uppercase text-white'>
					{getLocalizedText(title, locale)}
				</h1>
			</div>

			<div className={'grid grid-cols-1 md:grid-cols-[64.93vw_35.07vw]'}>
				<div className={'flex flex-col order-1 md:order-none'}>
					<div
						className={
							' px-4 md:px-[3.195vw] pt-[50px] border-black border-r pb-7'
						}
					>
						<span
							className={
								'font-second text-[18px] md:text-[22px] italic font-semibold leading-[150%] tracking-wider text-black'
							}
						>
							Introduction
						</span>
						<p
							className={
								'mt-5 font-second md:italic text-[16px] md:text-[22px] leading-[150%] tracking-wider text-black'
							}
						>
							{getLocalizedText(snippet, locale)}
						</p>
					</div>
					{sections && sections.length > 0 && (
						<BlogSections sections={sections} />
					)}
				</div>
				<BlogInfo blog={blog} />
			</div>
		</div>
	)
}

export default BlogTemplate
