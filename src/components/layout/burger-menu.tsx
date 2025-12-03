'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

import { introStyles } from '@/components/layout/header'

import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function BurgerMenu() {
	const [open, setOpen] = useState(false)
	const [active, setActive] = useState<string>('')
	const pathname = usePathname()
	const isBlack = pathname.includes('blogs')

	// Блокуємо скрол бекграунда
	useEffect(() => {
		document.documentElement.style.overflow = open ? 'hidden' : ''
		return () => {
			document.documentElement.style.overflow = ''
		}
	}, [open])

	// Ініціалізація активного пункту та реакція на hashchange
	useEffect(() => {
		const setFromHash = () => setActive(window.location.hash || '')
		setFromHash()
		window.addEventListener('hashchange', setFromHash)
		return () => window.removeEventListener('hashchange', setFromHash)
	}, [])

	// Хелпер для класів
	const itemClass = (href: string) =>
		cn(
			'w-full max-w-[320px] text-center py-0 rounded-[10px] font-semibold font-second transition-colors',
			'text-white/90',
			active === href && 'bg-white text-secondary-green py-3'
		)

	return (
		<div className='md:hidden'>
			<button
				aria-expanded={open}
				aria-label={open ? 'Close menu' : 'Open menu'}
				onClick={() => setOpen(v => !v)}
				className='p-2'
			>
				{open ? (
					<X
						size={20}
						className={cn(isBlack ? 'text-black' : 'text-white')}
					/>
				) : (
					<Menu
						size={20}
						className={cn(isBlack ? 'text-black' : 'text-white')}
					/>
				)}
			</button>

			{open && (
				<div
					className={cn(
						'fixed inset-0 h-max z-[999] overflow-auto',
						'transition-opacity duration-300 mx-4 rounded-main mt-[90px]',
						introStyles
					)}
				>
					<div className='min-h-[50vh] p-5 flex flex-col z-50'>
						<nav className='flex-1 flex flex-col items-center justify-start gap-6'>
							{[
								['#introduction', 'Home'],
								['#achievements', 'Achievements'],
								['#services', 'Services'],
								['#blog', 'Blog'],
								['#process', 'Process'],
								['#consultation', 'Get Consultation']
							].map(([href, label]) => (
								<Link
									key={href}
									href={href}
									onClick={() => {
										setActive(href)
										setOpen(false)
									}}
									className={itemClass(href)}
								>
									{label}
								</Link>
							))}
						</nav>

						<div className='mt-6 flex items-center justify-between'>
							<LocaleSwitcher />
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
