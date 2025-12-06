import { getRequestConfig } from 'next-intl/server'
import { cookies } from 'next/headers'

const SUPPORTED = ['uk', 'en', 'ru'] as const
const isSupported = (l?: string): l is (typeof SUPPORTED)[number] =>
	!!l && SUPPORTED.includes(l as 'uk' | 'en' | 'ru')

export default getRequestConfig(async ({ locale }) => {
	const jar = await cookies()
	const cookieLocale = jar.get('NEXT_LOCALE')?.value

	const finalLocale =
		(isSupported(cookieLocale) && cookieLocale) ||
		(isSupported(locale) && locale) ||
		'en'

	const messages = (await import(`../messages/${finalLocale}.json`)).default

	return {
		locale: finalLocale,
		messages
	}
})
