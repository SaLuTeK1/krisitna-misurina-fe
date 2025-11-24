export interface IBlog {
	id: number
	title: ILanguages
	snippet: ILanguages
	imageUrl: string
	sections?: ISection[]
	createdAt?: string
	readingTime?: string
}

export interface ISection {
	id: string
	name: ILanguages
	text: ILanguages
	images: string[]
}

export interface ILanguages {
	en: string
	ua: string
	ru: string
}

export interface ILanguagesArray {
	en: string[]
	ua: string[]
	ru: string[]
}
