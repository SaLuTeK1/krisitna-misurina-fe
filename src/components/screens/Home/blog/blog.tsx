import React from 'react'

import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'
import ComponentArticle from '@/components/shared/component-article'

import { IBlog } from '@/shared/interfaces/blog.interface'

const Blog = ({ blogs }: { blogs: IBlog[] }) => {
	return (
		<div className={'mt-[50px] md:mt-[100px]'} id={'blog'}>
			<ComponentArticle title='Blog' />
			<div className={'md:w-wrap md:mx-auto'}>
				<BlogCarousel blogs={blogs} />
			</div>
		</div>
	)
}

export default Blog
