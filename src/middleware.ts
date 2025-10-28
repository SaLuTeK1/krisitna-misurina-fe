// middleware.ts
import createMiddleware from 'next-intl/middleware'

import { defaultLocale, locales } from './i18n'

export default createMiddleware({
	locales,
	defaultLocale,
	localePrefix: 'always' // або 'as-needed'
})

export const config = {
	matcher: ['/((?!_next|.*\\..*).*)']
}
