'use client'

import { usePathname } from 'next/navigation'

import BurgerMenu from './burger-menu'
import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function Header() {
	const pathname = usePathname()
	const isBlack = pathname.includes('blogs')

	return (
		<header
			className={cn(
				'fixed w-full py-6 md:py-5 z-20 bg-[linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)),linear-gradient(rgba(255,255,255,0.1),rgba(255,255,255,0.1))] backdrop-blur-[12.5px]'
			)}
		>
			<div
				className={
					'px-4 md:w-wrap md:px-0 md:mx-auto flex items-center justify-between '
				}
			>
				<span
					className={cn(
						'text-[18px] md:text-[22px] font-semibold font-second uppercase md:italic tracking-widest',
						isBlack ? 'text-black' : 'text-white'
					)}
				>
					KHRYSTYNA MISURAHINA
				</span>

				{/* Desktop: keep LocaleSwitcher visible */}
				<div className='hidden md:block'>
					<LocaleSwitcher />
				</div>

				{/* Mobile: burger menu which opens a full-screen overflow overlay */}
				<div className='md:hidden'>
					<BurgerMenu />
				</div>
			</div>
		</header>
	)
}
