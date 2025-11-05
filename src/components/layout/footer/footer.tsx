import Link from 'next/link'
import React from 'react'

import { socials } from '@/components/screens/Home/my-process/aside-info'

const Footer = () => {
	const navItems = [
		{
			label: 'Achievements',
			href: '#achievements'
		},
		{
			label: 'Services',
			href: '#services'
		},
		{
			label: 'Comments',
			href: '#comments'
		},
		{
			label: 'Process',
			href: '#process'
		},
		{
			label: 'Blog',
			href: '#blog'
		}
	]

	return (
		<footer className={'mt-[100px] bg-white border-t border-primary-grey'}>
			<nav
				className={
					'py-[50px] w-wrap mx-auto flex items-center gap-[95px]'
				}
			>
				<span
					className={
						'text-[22px] font-semibold font-second-family uppercase italic tracking-widest text-black'
					}
				>
					KHRYSTYNA MISURAHINA
				</span>
				<div className={'flex items-center gap-[50px]'}>
					{navItems.map((item, i) => (
						<Link
							key={i}
							href={item.href}
							className={
								'text-black text-[18px] font-medium hover:underline underline-offset-4'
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
						'gap-[50px] py-7 w-wrap mx-auto flex items-center justify-between'
					}
				>
					<span
						className={
							'text-primary-grey font-second-family text-[18px] font-medium'
						}
					>
						© 2025 All rights Reserved
					</span>
					<div className={'flex items-center gap-6'}>
						{socials.map((social, index) => (
							<div
								key={social.value + index}
								className={'flex items-center gap-2.5'}
							>
								{social.icon}
								<span
									className={
										'text-[18px] font-medium font-second-family'
									}
								>
									{social.value}
								</span>
							</div>
						))}
					</div>
				</div>
			</aside>
		</footer>
	)
}

export default Footer
