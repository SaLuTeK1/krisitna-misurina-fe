import Image from 'next/image'
import Link from 'next/link'

import { LEVEL_STYLES } from '@/components/screens/Home/my-services/my-services'
import { Button } from '@/components/ui/button'

import { cn } from '@/lib/utils'

interface IProps {
	service: IService
	level: 0 | 1 | 2 | 3
}

interface IService {
	title: string
	image: string
	price: string
	description?: string
}

export default function MyServiceCard({ service, level }: IProps) {
	return (
		<div className='relative mx-auto group/card'>
			<div
				className={cn(
					'relative overflow-hidden rounded-xl transition-all duration-500 ease-in-out will-change-transform ',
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

				{/*<div className='pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/10' />*/}

				{level !== 0 && (
					<div
						className={cn(
							'absolute w-full h-full  z-[99]',
							level === 1
								? 'bg-primary-grey/40'
								: 'bg-primary-grey/80'
						)}
					/>
				)}

				<div
					className={cn(
						'absolute inset-x-0 bottom-0 z-10 translate-y-full  transition-transform duration-500 ease-out',
						level === 0 && 'group-hover/card:translate-y-0'
					)}
				>
					<div className='bg-white backdrop-blur p-5 md:p-6'>
						<h3 className='font-second-family text-[20px] md:text-[22px] font-bold'>
							{service.title}
						</h3>

						{service.description && (
							<p className='mt-2 text-[14px] md:text-[15px] text-zinc-700 line-clamp-3'>
								{service.description}
							</p>
						)}

						<div className='mt-4 flex justify-center'>
							<Button
								asChild
								variant='outline'
								className={cn(
									'hover:bg-primary-green hover:text-primary-foreground hover:ring-0 w-full'
								)}
							>
								<Link href='#contact' data-cta>
									Learn Details
								</Link>
							</Button>
						</div>
					</div>
				</div>

				<div
					className={cn(
						'absolute inset-0 flex items-center justify-center ml-[1px] transition-transform duration-500 ease-out',
						level === 0 && 'group-hover/card:translate-y-full '
					)}
				>
					<div className='w-full py-[26px] bg-black/20 backdrop-blur-[23px] text-white'>
						<h3 className='text-[22px] text-center italic font-bold font-second-family'>
							{service.title}
						</h3>
					</div>
				</div>

				{/* бейдж із ціною: від напівпрозорого до 100% при hover на кнопці */}
				{level === 0 && (
					<div
						className='
            absolute right-3 top-3 z-20 rounded-[10px] px-3.5 py-1 text-[14px] font-bold leading-[27px] text-white shadow
            transition-all duration-300
            opacity-0 translate-y-2 group-hover/card:opacity-100 group-hover/card:translate-y-0
            bg-primary-green/30
            group-has-[a[data-cta]:hover]/card:bg-primary-green
          '
					>
						{service.price}
					</div>
				)}
			</div>
		</div>
	)
}
