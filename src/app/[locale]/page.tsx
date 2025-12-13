import HomePage from '@/components/screens/Home/home-page'

import { fetchBlogs } from '@/api/blogs'
import { fetchDailyQuote } from '@/api/quote'
import { fetchServices } from '@/api/services'

export const dynamic = 'force-dynamic'

export default async function Home() {
	const [blogs, services, quote] = await Promise.all([
		fetchBlogs(),
		fetchServices(),
		fetchDailyQuote()
	])
	return <HomePage blogs={blogs} services={services} quote={quote} />
}
