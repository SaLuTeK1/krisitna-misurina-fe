import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { IBlog } from '@/shared/interfaces/blog.interface'

interface IProps {
	blog: IBlog
}

const BlogCard = ({ blog }: IProps) => {
	const { id, snippet, title, imageUrl } = blog

	return (
		<div className='flex h-full flex-col gap-8'>
			<div className='relative aspect-[436/678] w-full overflow-hidden rounded-xl shadow-base'>
				<Image
					src={imageUrl}
					alt={title}
					fill
					className='object-cover'
				/>
			</div>

			<article className='flex grow flex-col gap-4'>
				<h5 className='font-second-family text-[22px] font-bold leading-[1.5] line-clamp-2 min-h-[66px]'>
					{title}
				</h5>

				<p className='font-second-family text-[20px] font-medium text-primary-grey leading-[1.5] line-clamp-3 min-h-[90px]'>
					{snippet}
				</p>

				<Link
					href={`/blogs/${id}`}
					className='mt-auto underline-offset-2 hover:underline text-[18px] font-medium font-second-family text-primary-grey'
				>
					Learn More...
				</Link>
			</article>
		</div>
	)
}

export default BlogCard
