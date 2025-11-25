import Achievements from '@/components/screens/Home/achievements/achievements'
import Blog from '@/components/screens/Home/blog/blog'
import Comments from '@/components/screens/Home/comments/comments'
import ConsultationHero from '@/components/screens/Home/consultation-hero'
import Consultation from '@/components/screens/Home/consultation/consultation'
import DailyQuote from '@/components/screens/Home/daily-quote/daily-quote'
import Introduction from '@/components/screens/Home/introduction'
import MyProcess from '@/components/screens/Home/my-process/my-process'
import MyServices from '@/components/screens/Home/my-services/my-services'

import { baseUrl } from '@/configs/urls'
import { IBlog } from '@/shared/interfaces/blog.interface'
import { IService } from '@/shared/interfaces/service.interface'

export default async function HomePage() {
	const services: IService[] = await fetch(baseUrl + '/services').then(res =>
		res.json()
	)

	const blogs: IBlog[] = await fetch(baseUrl + '/blogs').then(res =>
		res.json()
	)

	return (
		<div className='min-h-screen'>
			<Introduction />
			<Achievements />
			<MyServices services={services} />
			<MyProcess />
			<ConsultationHero />
			<Comments />
			<DailyQuote />
			<Blog blogs={blogs} />
			<Consultation />
		</div>
	)
}
