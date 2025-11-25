import { apiClient } from './client'

import { IBlog } from '@/shared/interfaces/blog.interface'

export async function fetchBlogs() {
        const { data } = await apiClient.get<IBlog[]>('/blogs')
        return data
}

export async function fetchBlogById(id: string) {
        const { data } = await apiClient.get<IBlog>(`/blogs/${id}`)
        return data
}
