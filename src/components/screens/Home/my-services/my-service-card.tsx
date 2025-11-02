import Image from 'next/image'

import { LEVEL_STYLES } from '@/components/screens/Home/my-services/my-services'

import { cn } from '@/lib/utils'

interface IProps {
	service: IService
	level: 0 | 1 | 2 | 3
}

interface IService {
	title: string
	image: string
}

export default function MyServiceCard({ service, level }: IProps) {
	return (
		<div className='relative mx-auto'>
			<div
				className={cn(
					'relative rounded-lg overflow-hidden transition-all duration-500 ease-in-out will-change-transform',
					LEVEL_STYLES[level].card
				)}
			>
				<Image
					src={service.image}
					alt={service.title}
					fill
					className='object-cover'
					sizes='(max-width: 406px) 100vw, 406px'
					priority
				/>
				<div className='absolute inset-0 flex items-center justify-center'>
					<div className='w-full py-[26px] bg-black/20 backdrop-blur-[23px] text-white'>
						<h3 className='text-[22px] text-center  italic font-bold font-second-family'>
							{service.title}
						</h3>
					</div>
				</div>
			</div>
		</div>
	)
}
