import { ILanguages } from '@/shared/interfaces/blog.interface'

export interface IQuote {
	id: number
	isActive: boolean
	createdAt: string
	image?: string
	avatar?: string
	text: ILanguages
}
