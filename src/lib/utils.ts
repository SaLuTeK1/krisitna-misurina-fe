import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function levelByDistance(i: number, current: number, length: number) {
	const diff = Math.abs(i - current)
	const wrapped = Math.min(diff, length - diff)
	// 0 — активний, 1 — сусід, 2 — дальній, 3 — ще дальший
	return Math.min(wrapped, 3)
}
