'use client'

import Link from 'next/link'
import React from 'react'

import { socials } from '@/configs/socials'

const Footer = () => {
	return (
		<footer
			className={
				'mt-[75px] md:mt-[100px] bg-white border-t border-primary-grey'
			}
		>
			<nav
				className={
					'pt-[25px] md:pt-[50px] mx-4 md:w-wrap md:mx-auto flex md:items-center flex-col md:flex-row gap-6 md:gap-[95px]'
				}
			>
				<span
					className={
						'text-[16px] md:text-[22px] font-bold md:font-semibold font-font3 uppercase md:italic tracking-widest text-black'
					}
				>
					KHRYSTYNA MISURAHINA
				</span>
			</nav>
			<aside className={''}>
				<div
					className={
						'gap-6 md:gap-[50px] py-[25px] px-4 md:px-0 md:py-7 md:w-wrap md:mx-auto flex flex-col md:flex-row md:items-center justify-between'
					}
				>
					<span
						className={
							'text-primary-grey font-second text-[12px] md:text-[18px] font-medium order-1 md:order-none'
						}
					>
						© 2025 All rights Reserved
					</span>
					<div
						className={
							'hidden md:flex md:items-center flex-col md:flex-row gap-6'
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
