import AchievementCard from '@/components/achievements/achievement-card'
import Achievements from '@/components/achievements/achievements'
import { Button } from '@/components/ui/button'

export default function Home() {
	return (
		<div className=' bg-red-300 h-screen'>
			<Button variant={'secondary'}>Get A Consultation</Button>
			<Button>Get A Consultation</Button>
			<Button>Get A Consultation</Button>

			<Achievements />
		</div>
	)
}
