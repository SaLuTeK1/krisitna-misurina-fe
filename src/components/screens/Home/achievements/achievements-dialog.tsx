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
	const { image, title, description, url } = achievement

	return (
		<Dialog>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent className='w-max grid grid-cols-[678px_520px] gap-[50px] '>
				<article className={'flex flex-col gap-[50px] '}>
					<DialogTitle
						className={'font-second-family text-[35px] font-normal'}
					>
						{title}
					</DialogTitle>
					<p className={'font-second-family text-[20px] font-medium'}>
						{description}
					</p>
					<Button asChild className={'shadow-base'}>
						<Link href={url} target={'_blank'}>
							Check out Full Article
						</Link>
					</Button>
				</article>
				<div
					className={
						'relative aspect-[520/714] rounded-[10px] overflow-hidden image-border'
					}
				>
					<Image src={image} alt={'asd'} fill />
				</div>
			</DialogContent>
		</Dialog>
	)
}

export { AchievementsDialog }
