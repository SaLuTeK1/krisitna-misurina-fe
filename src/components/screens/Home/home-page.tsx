import Achievements from '@/components/screens/Home/achievements/achievements'
import Blog from '@/components/screens/Home/blog/blog'
import Comments from '@/components/screens/Home/comments/comments'
import ConsultationHero from '@/components/screens/Home/consultation-hero'
import Consultation from '@/components/screens/Home/consultation/consultation'
import DailyQuote from '@/components/screens/Home/daily-quote/daily-quote'
import Introduction from '@/components/screens/Home/introduction'
import MyProcess from '@/components/screens/Home/my-process/my-process'
import MyServices from '@/components/screens/Home/my-services/my-services'

import { fetchBlogs } from '@/api/blogs'
import { fetchDailyQuote } from '@/api/quote'
import { fetchServices } from '@/api/services'

export default async function HomePage() {
	const blogs = await fetchBlogs()
	const services = await fetchServices()
	const quote = await fetchDailyQuote()

	return (
		<div className='min-h-screen'>
			<Introduction />
			<Achievements />
			{services && <MyServices services={services} />}
			{services && <MyProcess services={services} />}
			<ConsultationHero />
			<Comments />
			{quote && <DailyQuote quote={quote} />}
			{blogs && blogs.length > 0 && <Blog blogs={blogs} />}
			<Consultation />
		</div>
	)
}
