import { useLocale } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import type { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IBlog } from '@/shared/interfaces/blog.interface'

interface IProps {
	blog: IBlog
}

const BlogCard = ({ blog }: IProps) => {
	const { id, snippet, title, imageUrl } = blog
	const locale = useLocale() as Locale

	return (
		<Link
			href={`/blogs/${id}`}
			target={`_blank`}
			className='flex h-full flex-col gap-[22px] md:gap-8'
		>
			<div className='relative aspect-[263/300] md:aspect-[436/428] w-full rounded-main overflow-hidden  shadow-base'>
				<Image
					src={imageUrl}
					alt={title.en}
					fill
					style={{ objectFit: 'cover' }}
					className='image-border rounded-main'
				/>
			</div>

			<article className='flex grow flex-col gap-5 md:gap-4'>
				<h5 className='font-second text-[16px] md:text-[22px] md:font-bold leading-[1.5] line-clamp-2 min-h-auto md:min-h-[66px]'>
					{getLocalizedText(title, locale)}
				</h5>

				<p className='font-second text-[13px] md:text-[20px] md:font-medium text-primary-grey leading-[1.5] line-clamp-4 md:line-clamp-3 min-h-auto md:min-h-[90px]'>
					{getLocalizedText(snippet, locale)}
				</p>

				<span className='mt-auto underline-offset-2 hover:underline text-[13px] md:text-[18px] md:font-medium font-second text-primary-grey'>
					Learn More...
				</span>
			</article>
		</Link>
	)
}

export default BlogCard
