import React from 'react'

import BlogTemplate from '@/components/screens/Blog/blog-template'
import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'

import { baseUrl } from '@/configs/urls'
import { IBlog } from '@/shared/interfaces/blog.interface'

type Params = Promise<{ id: string }>

interface IParams {
	params: Params
}

const BlogPage = async ({ params }: IParams) => {
	const { id } = await params

	const blogs: IBlog[] = await fetch(baseUrl + '/blogs').then(res =>
		res.json()
	)

	const blog: IBlog = await fetch(baseUrl + `/blogs/${id}`).then(res =>
		res.json()
	)

	return (
		<>
			<BlogTemplate blog={blog} />
			<div className={'md:w-wrap md:mx-auto mt-[100px]'}>
				<BlogCarousel blogs={blogs} />
			</div>
		</>
	)
}

export default BlogPage
