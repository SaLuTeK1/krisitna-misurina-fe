'use client'

import Achievements from '@/components/screens/Home/achievements/achievements'
import Blog from '@/components/screens/Home/blog/blog'
import Comments from '@/components/screens/Home/comments/comments'
import ConsultationHero from '@/components/screens/Home/consultation-hero'
import Consultation from '@/components/screens/Home/consultation/consultation'
import DailyQuote from '@/components/screens/Home/daily-quote/daily-quote'
import Introduction from '@/components/screens/Home/introduction'
import MyProcess from '@/components/screens/Home/my-process/my-process'
import MyServices from '@/components/screens/Home/my-services/my-services'

import { useBlogs } from '@/hooks/useBlogs'
import { useServices } from '@/hooks/useServices'

export default function HomePage() {
        const { data: services, isLoading: isServicesLoading, isError: isServicesError } = useServices()
        const { data: blogs, isLoading: isBlogsLoading, isError: isBlogsError } = useBlogs()

        if (isServicesLoading || isBlogsLoading) {
                return <div>Loading...</div>
        }

        if (isServicesError || isBlogsError) {
                return <div>Error loading data.</div>
        }

        return (
                <div className='min-h-screen'>
                        <Introduction />
                        <Achievements />
                        <MyServices services={services ?? []} />
                        <MyProcess />
                        <ConsultationHero />
                        <Comments />
                        <DailyQuote />
                        <Blog blogs={blogs ?? []} />
                        <Consultation />
                </div>
        )
}
