import BlogTemplate from '@/components/screens/Blog/blog-template'
import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'

import { fetchBlogById, fetchBlogs } from '@/api/blogs'

interface IParams {
	params: { id: string }
}

const BlogPage = async ({ params }: IParams) => {
	const id = params?.id

	const blogs = await fetchBlogs()
	const blog = await fetchBlogById(id!)

	return (
		<>
			<BlogTemplate blog={blog} />
			<div className={'md:w-wrap md:mx-auto mt-[100px]'}>
				<BlogCarousel blogs={blogs ?? []} />
			</div>
		</>
	)
}

export default BlogPage
