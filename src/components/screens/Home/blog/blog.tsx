import React from 'react'

import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'
import ComponentArticle from '@/components/shared/component-article'

export const blogData = [
	{
		id: 1,
		title: 'How to relax in your favorite outfit',
		snippet:
			"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
		imageUrl: '/images/blog/blog-1.png'
	},
	{
		id: 2,
		title: 'How to relax in your favorite outfit',
		snippet:
			"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
		imageUrl: '/images/blog/blog-1.png'
	},
	{
		id: 3,
		title: 'The Art of Minimalism: Building a Capsule Wardrobe',
		snippet:
			"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
		imageUrl: '/images/blog/blog-1.png'
	},
	{
		id: 4,
		title: 'The Art of Minimalism: Building a Capsule Wardrobe',
		snippet:
			"It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English.",
		imageUrl: '/images/blog/blog-1.png'
	}
]

const Blog = () => {
	return (
		<div className={'mt-[50px] md:mt-[100px]'} id={'blog'}>
			<ComponentArticle title='Blog' />
			<div className={'md:w-wrap md:mx-auto'}>
				<BlogCarousel blogs={blogData} />
			</div>
		</div>
	)
}

export default Blog
