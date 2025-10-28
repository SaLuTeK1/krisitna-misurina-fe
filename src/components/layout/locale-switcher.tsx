'use client'

import { locales, type Locale } from '@/i18n'
import { cn } from '@/lib/utils'
import { useLocale } from 'next-intl'
import { usePathname, useRouter } from 'next/navigation'
import { useTransition } from 'react'

const LABELS: Record<Locale, string> = {
        uk: 'UA',
        en: 'EN',
        ru: 'RU'
}

const MAX_AGE = 60 * 60 * 24 * 365 // 1 year

export default function LocaleSwitcher() {
        const router = useRouter()
        const pathname = usePathname()
        const locale = useLocale() as Locale
        const [isPending, startTransition] = useTransition()

        const handleSwitch = (targetLocale: Locale) => {
                if (targetLocale === locale) return

                document.cookie = `locale=${targetLocale};path=/;max-age=${MAX_AGE}`

                const normalizedPath = pathname || '/'
                const pathWithoutLocale = normalizedPath.replace(new RegExp(`^/${locale}`), '') || '/'
                const nextPath =
                        pathWithoutLocale === '/'
                                ? `/${targetLocale}`
                                : `/${targetLocale}${pathWithoutLocale}`

                startTransition(() => {
                        router.replace(nextPath)
                })
        }

        return (
                <div className='flex items-center gap-2'>
                        {locales.map((code) => (
                                <button
                                        key={code}
                                        type='button'
                                        onClick={() => handleSwitch(code)}
                                        disabled={isPending || code === locale}
                                        className={cn(
                                                'rounded-full px-4 py-1 text-sm font-semibold uppercase transition-colors',
                                                code === locale
                                                        ? 'bg-primary-green text-white shadow'
                                                        : 'border border-primary-green text-primary-green hover:bg-primary-green/10'
                                        )}
                                >
                                        {LABELS[code]}
                                </button>
                        ))}
                </div>
        )
}
