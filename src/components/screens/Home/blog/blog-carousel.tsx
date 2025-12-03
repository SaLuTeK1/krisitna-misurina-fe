import React from 'react'

import BlogCard from '@/components/screens/Home/blog/blog-card'
import {
	Carousel,
	CarouselContent,
	CarouselItem
} from '@/components/ui/carousel'

import { cn } from '@/lib/utils'
import { IBlog } from '@/shared/interfaces/blog.interface'

interface IProps {
	blogs: IBlog[]
}

const BlogCarousel = ({ blogs }: IProps) => {
	return (
		<Carousel opts={{ loop: true }} className='w-full '>
			<CarouselContent
				className={cn('-ml-1', blogs.length < 3 && 'pl-4')}
			>
				{blogs.map((blog, index) => (
					<CarouselItem
						key={index}
						className='pr-4 md:pr-0 md:pl-5 basis-[81.845%] md:basis-1/2 lg:basis-1/3'
					>
						<div className='h-full'>
							<BlogCard blog={blog} />
						</div>
					</CarouselItem>
				))}
			</CarouselContent>
			{/*<CarouselPrevious />*/}
			{/*<CarouselNext />*/}
		</Carousel>
	)
}

export default BlogCarousel
