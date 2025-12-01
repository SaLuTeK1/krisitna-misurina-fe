import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

import { ILanguages, ILanguagesArray } from '@/shared/interfaces/blog.interface'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function levelByDistance(i: number, current: number, length: number) {
	const diff = Math.abs(i - current)
	const wrapped = Math.min(diff, length - diff)
	// 0 — активний, 1 — сусід, 2 — дальній, 3 — ще дальший
	return Math.min(wrapped, 3)
}

type SupportedLocale = 'en' | 'ua' | 'ru'

export function normalizeLocale(locale: string): SupportedLocale {
	if (locale === 'uk') return 'ua'

	if (locale === 'en' || locale === 'ua' || locale === 'ru') {
		return locale
	}

	return 'en'
}

export function getLocalizedText(
	value: ILanguages | undefined,
	locale: string,
	fallback: SupportedLocale = 'en'
): string {
	if (!value) return ''

	const normalized = normalizeLocale(locale)

	// 1) пробуємо потрібну мову
	if (value[normalized]) return value[normalized]

	// 2) пробуємо fallback (наприклад, en)
	if (value[fallback]) return value[fallback]

	// 3) як бекап – перший існуючий варіант
	return value.en || value.ua || value.ru || ''
}

export function getLocalizedArray(
	value: ILanguagesArray | undefined,
	locale: string,
	fallback: SupportedLocale = 'en'
): string[] {
	if (!value) return []

	const normalized = normalizeLocale(locale)

	if (value[normalized] && value[normalized].length > 0) {
		return value[normalized]
	}

	if (value[fallback] && value[fallback].length > 0) {
		return value[fallback]
	}

	return value.en || value.ua || value.ru || []
}

export const formatDateTime = (value: string) => {
	const date = new Date(value)

	if (Number.isNaN(date.getTime())) {
		return value
	}

	return new Intl.DateTimeFormat('en-US', {
		day: '2-digit',
		hour: '2-digit',
		month: 'long',
		year: 'numeric'
	}).format(new Date(date))
}
