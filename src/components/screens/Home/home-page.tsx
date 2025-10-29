import Achievements from '@/components/screens/Home/achievements/achievements'
import Introduction from '@/components/screens/Home/introduction'
import MyProcess from '@/components/screens/Home/my-process/my-process'

export default async function HomePage() {
	return (
		<div className='min-h-screen'>
			<Introduction />
			<Achievements />
			<MyProcess />
		</div>
	)
}
