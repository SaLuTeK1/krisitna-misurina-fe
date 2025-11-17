export interface IBlog {
	id: number
	title: string
	snippet: string
	imageUrl: string
	sections?: ISection[]
	createdAt?: string
	readingTime?: string
}

export interface ISection {
	id: string
	name: string
	text: string
	images: string[]
}
