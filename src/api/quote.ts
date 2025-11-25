import { apiClient } from '@/api/client'
import { IQuote } from '@/shared/interfaces/quote.interface'

export async function fetchDailyQuote() {
	const { data } = await apiClient.get<IQuote>('/quotes/daily')
	return data
}
