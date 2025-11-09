'use client'

import LocaleSwitcher from './locale-switcher'
import { cn } from '@/lib/utils'

export default function Header() {
	return (
		<header className={cn('fixed w-full py-9 z-20')}>
			<div
				className={'w-wrap mx-auto flex items-center justify-between '}
			>
				<span className='text-[22px] font-semibold font-second-family uppercase italic tracking-widest text-white'>
					KHRYSTYNA MISURAHINA
				</span>
				<LocaleSwitcher />
			</div>
		</header>
	)
}
