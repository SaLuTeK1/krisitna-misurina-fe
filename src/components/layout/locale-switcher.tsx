'use client'

import { useLocale } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'

import { type Locale, locales } from '@/i18n'
import { cn } from '@/lib/utils'

const LABELS: Record<Locale, string> = {
	uk: 'UA',
	en: 'EN',
	ru: 'RU'
}

const MAX_AGE = 60 * 60 * 24 * 365

export default function LocaleSwitcher() {
	const router = useRouter()
	const pathname = usePathname()
	const locale = useLocale() as Locale
	const [isPending, startTransition] = useTransition()

	const handleSwitch = (targetLocale: Locale) => {
		if (targetLocale === locale) return

		document.cookie = `locale=;path=/;max-age=0`

		document.cookie = `NEXT_LOCALE=${targetLocale};path=/;max-age=${MAX_AGE}`

		const normalizedPath = pathname || '/'
		const pathWithoutLocale =
			normalizedPath.replace(new RegExp(`^/${locale}`), '') || '/'
		const nextPath =
			pathWithoutLocale === '/'
				? `/${targetLocale}`
				: `/${targetLocale}${pathWithoutLocale}`

		startTransition(() => {
			router.replace(nextPath)
		})
	}

	const isBlack = pathname.includes('blogs')

	return (
		<div className='flex items-center gap-6 justify-between md:justify-start w-full md:w-auto'>
			{locales.map(code => (
				<button
					key={code}
					type='button'
					onClick={() => handleSwitch(code)}
					disabled={isPending || code === locale}
					className={cn(
						'text-[18px] cursor-pointer font-second font-medium px-8 py-2 rounded-[10px] md:p-0 uppercase transition-colors',
						code === locale
							? isBlack
								? 'text-black'
								: 'text-primary-green bg-white md:bg-white/0 md:text-white'
							: 'text-[#c3c3c3]'
					)}
				>
					{LABELS[code]}
				</button>
			))}
		</div>
	)
}
