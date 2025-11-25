import { useQuery } from '@tanstack/react-query'

import { fetchBlogById, fetchBlogs } from '@/api/blogs'

export function useBlogs() {
        return useQuery({
                queryKey: ['blogs'],
                queryFn: fetchBlogs
        })
}

export function useBlog(id?: string) {
        return useQuery({
                queryKey: ['blogs', id],
                queryFn: () => fetchBlogById(id!),
                enabled: !!id
        })
}
