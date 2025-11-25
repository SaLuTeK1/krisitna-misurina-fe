'use client'

import BlogTemplate from '@/components/screens/Blog/blog-template'
import BlogCarousel from '@/components/screens/Home/blog/blog-carousel'

import { useBlog, useBlogs } from '@/hooks/useBlogs'

interface IParams {
        params: { id: string }
}

const BlogPage = ({ params }: IParams) => {
        const id = params?.id

        const { data: blogs, isLoading: isBlogsLoading, isError: isBlogsError } = useBlogs()
        const {
                data: blog,
                isLoading: isBlogLoading,
                isError: isBlogError
        } = useBlog(id)

        if (isBlogsLoading || isBlogLoading) {
                return <div>Loading...</div>
        }

        if (isBlogsError || isBlogError || !blog) {
                return <div>Error loading blog.</div>
        }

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
