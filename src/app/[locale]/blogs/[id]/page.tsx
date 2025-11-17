import React from 'react'

import BlogTemplate from '@/components/screens/Blog/blog-template'
import { blogData } from '@/components/screens/Home/blog/blog'
import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'

const BlogPage = () => {
	const blog = {
		id: 2,
		snippet: 'This is a sample blog snippet.',
		title: 'Sample Blog Title',
		imageUrl: '/images/blog/blog-1.png',
		sections: [
			{
				id: 'section-1',
				name: 'Botunun Əhəmiyyəti',
				text: 'Some textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome text',
				images: [
					'/images/blog/blog-1.png',
					'/images/blog/blog-1.png',
					'/images/blog/blog-1.png'
				]
			},
			{
				id: 'section-2',
				name: 'Botunun Əhəmiyyəti 2',
				text: 'Some textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome textSome text',
				images: ['/images/blog/blog-1.png']
			}
		],
		createdAt: '2023-10-01',
		readingTime: '5 min'
	}

	return (
		<>
			<BlogTemplate blog={blog} />
			<div className={'md:w-wrap md:mx-auto mt-[100px]'}>
				<BlogCarousel blogs={blogData} />
			</div>
		</>
	)
}

export default BlogPage
