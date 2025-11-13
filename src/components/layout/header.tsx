'use client'

import BurgerMenu from './burger-menu'
import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function Header() {
	return (
		<header className={cn('fixed w-full py-9 z-20')}>
			<div
				className={
					'px-4 md:w-wrap md:px-0 md:mx-auto flex items-center justify-between '
				}
			>
				<span className='text-[18px] md:text-[22px] font-semibold font-second uppercase md:italic tracking-widest text-white'>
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
