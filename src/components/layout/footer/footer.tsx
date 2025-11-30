'use client'

import { useTranslations } from 'next-intl'
import Link from 'next/link'
import React from 'react'

import { socials } from '@/configs/socials'

const Footer = () => {
	const t = useTranslations('Footer')

	const navItems = [
		{
			label: t('Achievements'),
			href: '#achievements'
		},
		{
			label: t('Services'),
			href: '#services'
		},
		{
			label: t('Comments'),
			href: '#comments'
		},
		{
			label: t('Process'),
			href: '#process'
		},
		{
			label: t('Blog'),
			href: '#blog'
		}
	]

	return (
		<footer
			className={
				'mt-[75px] md:mt-[100px] bg-white border-t border-primary-grey'
			}
		>
			<nav
				className={
					'py-[50px] w-wrap mx-auto flex md:items-center flex-col md:flex-row gap-6 md:gap-[95px]'
				}
			>
				<span
					className={
						'text-[24px] md:text-[22px] font-bold md:font-semibold font-second uppercase md:italic tracking-widest text-black'
					}
				>
					KHRYSTYNA MISURAHINA
				</span>
				<div
					className={
						'flex md:items-center flex-col md:flex-row gap-6 md:gap-[50px]'
					}
				>
					{navItems.map((item, i) => (
						<Link
							key={i}
							href={item.href}
							className={
								'text-black text-[16px] md:text-[18px] md:font-medium hover:underline underline-offset-4'
							}
						>
							{item.label}
						</Link>
					))}
				</div>
			</nav>
			<aside className={'border-t border-primary-grey'}>
				<div
					className={
						'gap-6 md:gap-[50px] py-[50px] px-4 md:px-0 md:py-7 md:w-wrap md:mx-auto flex flex-col md:flex-row md:items-center justify-between'
					}
				>
					<span
						className={
							'text-primary-grey font-second text-[16px] md:text-[18px] font-medium'
						}
					>
						© 2025 All rights Reserved
					</span>
					<div
						className={
							'flex md:items-center flex-col md:flex-row gap-6'
						}
					>
						{socials.map((social, index) => (
							<Link
								target={'_blank'}
								href={social.href}
								key={social.value + index}
								className={'flex items-center gap-2.5'}
							>
								{social.icon}
								<span
									className={
										'md:text-[18px] text-[16px] font-medium font-second'
									}
								>
									{social.value}
								</span>
							</Link>
						))}
					</div>
				</div>
			</aside>
		</footer>
	)
}

export default Footer
