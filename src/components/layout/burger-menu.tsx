'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useState } from 'react'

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
			'w-full max-w-[320px] text-center py-3 rounded-[10px] font-semibold font-second transition-colors',
			'text-white/90',
			active === href && 'bg-white text-secondary-green'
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
					className='
            fixed inset-0 h-max z-50 overflow-auto
            backdrop-blur-[12.5px]
            bg-[linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)),linear-gradient(rgba(255,255,255,0.1),rgba(255,255,255,0.1))]
            transition-opacity duration-300 mx-4 rounded-main mt-[72px]
          '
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
