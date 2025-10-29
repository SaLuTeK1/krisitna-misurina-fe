'use client'

import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function Header() {
	return (
		<header
			className={cn(
				'flex items-center justify-between fixed w-full px-6 py-9 z-20'
			)}
		>
			<span className='text-[22px] font-semibold font-second-family uppercase italic tracking-widest text-white'>
				KHRYSTYNA MISURAHINA
			</span>
			<LocaleSwitcher />
		</header>
	)
}
