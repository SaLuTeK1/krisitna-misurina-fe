'use client'

import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect } from 'react'

import { Button } from '@/components/ui/button'

import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function BurgerMenu() {
	const [open, setOpen] = React.useState(false)

	useEffect(() => {
		// Prevent background scroll when menu is open
		document.documentElement.style.overflow = open ? 'hidden' : ''
		return () => {
			document.documentElement.style.overflow = ''
		}
	}, [open])

	return (
		<div className='md:hidden'>
			<button
				aria-expanded={open}
				aria-label={open ? 'Close menu' : 'Open menu'}
				onClick={() => setOpen(v => !v)}
				className='p-2'
			>
				{open ? (
					<X size={20} className='text-white' />
				) : (
					<Menu size={20} className='text-white' />
				)}
			</button>

			{open && (
				<div className='fixed inset-0 z-50 overflow-auto bg-black/60 backdrop-blur-md transition-opacity duration-300'>
					<div className='min-h-screen px-6 py-8 flex flex-col'>
						<div className='flex items-center justify-between'>
							<span className='text-[18px] font-semibold font-second uppercase tracking-widest text-white'>
								KHRYSTYNA MISURAHINA
							</span>
							<button
								onClick={() => setOpen(false)}
								aria-label='Close menu'
								className='p-1 text-white'
							>
								<X size={20} />
							</button>
						</div>

						<nav className='mt-10 flex-1 flex flex-col items-center justify-start gap-6'>
							<Link
								href='/'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 rounded-md bg-white text-primary-green font-semibold'
							>
								Home
							</Link>
							<Link
								href='/achievements'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 text-white/90'
							>
								Achievements
							</Link>
							<Link
								href='/services'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 text-white/90'
							>
								Services
							</Link>
							<Link
								href='/blog'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 text-white/90'
							>
								Blog
							</Link>
							<Link
								href='/process'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 text-white/90'
							>
								Process
							</Link>
							<Link
								href='/consultation'
								onClick={() => setOpen(false)}
								className='w-full max-w-[320px] text-center py-3 text-white/90'
							>
								Get Consultation
							</Link>
						</nav>

						<div className='mt-6 flex items-center justify-between'>
							<LocaleSwitcher />
							<div className='mx-auto' />
							<div className='flex gap-3'>
								<Button className='px-6 py-2'>UA</Button>
								<Button className='px-6 py-2 bg-white text-primary-green'>
									EN
								</Button>
								<Button className='px-6 py-2'>RU</Button>
							</div>
						</div>
					</div>
				</div>
			)}
		</div>
	)
}
