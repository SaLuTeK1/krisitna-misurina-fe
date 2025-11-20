import Achievements from '@/components/screens/Home/achievements/achievements'
import Blog from '@/components/screens/Home/blog/blog'
import Comments from '@/components/screens/Home/comments/comments'
import Consultation from '@/components/screens/Home/consultation/consultation'
import ConsultationHero from '@/components/screens/Home/consultation-hero'
import DailyQuote from '@/components/screens/Home/daily-quote/daily-quote'
import Introduction from '@/components/screens/Home/introduction'
import MyProcess from '@/components/screens/Home/my-process/my-process'
import MyServices from '@/components/screens/Home/my-services/my-services'

export default async function HomePage() {
        return (
                <div className='min-h-screen'>
                        <Introduction />
                        <ConsultationHero />
                        <Achievements />
			<MyServices />
			<MyProcess />
			<Comments />
			<DailyQuote />
			<Blog />
			<Consultation />
		</div>
	)
}
