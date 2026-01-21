export interface IBlog {
	id: string
	title: ILanguages
	snippet: ILanguages
	imageUrl: string
	coverImage: string
	sections?: ISection[]
	createdAt: string
	readingTime?: string
}

export interface ISection {
	id: string
	blogId: string
	order?: number
	name: ILanguages
	text: ILanguages
	images: ISectionImage[]
}

export interface ISectionImage {
	url: string
	title: string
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
