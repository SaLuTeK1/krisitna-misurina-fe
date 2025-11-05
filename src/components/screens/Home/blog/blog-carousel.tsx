import React from 'react'

import BlogCard from '@/components/screens/Home/blog/blog-card'
import { Card, CardContent } from '@/components/ui/card'
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious
} from '@/components/ui/carousel'

import { IBlog } from '@/shared/interfaces/blog.interface'

interface IProps {
	blogs: IBlog[]
}

const BlogCarousel = ({ blogs }: IProps) => {
	return (
		<Carousel opts={{ loop: true }} className='w-full '>
			<CarouselContent className='-ml-1'>
				{blogs.map((blog, index) => (
					<CarouselItem
						key={index}
						className='pl-5 md:basis-1/2 lg:basis-1/3'
					>
						<div className='h-full'>
							<BlogCard blog={blog} />
						</div>
					</CarouselItem>
				))}
			</CarouselContent>
			<CarouselPrevious />
			<CarouselNext />
		</Carousel>
	)
}

export default BlogCarousel
