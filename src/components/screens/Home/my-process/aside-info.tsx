'use client'

import { useTranslations } from 'next-intl'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

import { socials } from '@/configs/socials'

const AsideInfo = () => {
	const t = useTranslations('Processes')
	const btn = useTranslations('Buttons')
	return (
		<aside className={'hidden md:flex flex-col gap-7'}>
			<div
				className={
					'relative aspect-[428/471] image-border rounded-main overflow-hidden'
				}
			>
				<Image
					src={'/images/aside-process.png'}
					alt={'Woman photo'}
					className={'object-cover'}
					fill
					objectFit={'cover'}
					sizes={'100vw'}
				/>
			</div>
			<p
				className={
					'font-second text-[20px] font-medium text-primary-grey'
				}
			>
				{t('aside')}
			</p>
			<Button asChild className='max-w-[230px]'>
				<Link href='#consultation'>{btn('consultation')}</Link>
			</Button>

			<div className={'flex flex-col gap-4'}>
				{socials.map((social, index) => (
					<Link
						target={'_blank'}
						href={social.href}
						key={social.value + index}
						className={
							'flex items-center gap-2.5 text-primary-grey'
						}
					>
						{social.icon}
						<span className={'text-[18px] font-medium font-second'}>
							{social.value}
						</span>
					</Link>
				))}
			</div>
		</aside>
	)
}

export default AsideInfo
