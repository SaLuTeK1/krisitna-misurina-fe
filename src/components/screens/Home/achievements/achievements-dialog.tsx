import Image from 'next/image'
import Link from 'next/link'
import React, { PropsWithChildren } from 'react'

import { IPopInfo } from '@/components/screens/Home/achievements/achievement-card'
import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/dialog'

interface IProps extends PropsWithChildren {
	achievement: IPopInfo
}

const AchievementsDialog = ({ children, achievement }: IProps) => {
	const { image, title, description, url, id } = achievement

	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>

			<DialogContent
				className='
     w-max
      max-h-[80vh] md:max-h-[90vh] overflow-auto

      
      p-4 md:p-[50px] pt-[60px]
    '
			>
				<div
					className={
						'grid grid-cols-1 max-w-[1100px] md:grid-cols-[55%_40%] gap-6 md:gap-[50px]'
					}
				>
					<article className='flex flex-col gap-5 md:gap-[50px] break-words hyphens-auto'>
						<DialogTitle
							className='
          font-second
          text-[18px] md:text-[32px] font-normal
          leading-snug
        '
						>
							{title}
						</DialogTitle>

						<p className='font-second text-[14px] md:text-[18px] md:font-medium leading-relaxed break-words hyphens-auto'>
							{description}
						</p>

						{id !== 'cert' && (
							<Button asChild className='shadow-base'>
								<Link href={url} target='_blank'>
									Check out Full Article
								</Link>
							</Button>
						)}
					</article>

					<div className='relative aspect-[520/714] rounded-main overflow-hidden image-border order-first md:order-none'>
						<Image
							src={image}
							alt={title}
							fill
							sizes={'100%'}
							className='object-cover'
						/>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}

export { AchievementsDialog }
