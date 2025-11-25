import { ILanguages, ILanguagesArray } from '@/shared/interfaces/blog.interface'

export interface IService {
	id: string
	title: ILanguages
	image: string
	price: string
	description?: ILanguages
	smallDescription?: ILanguages
	duration: string
	supportAfter?: string
	type: ServiceType
	includes: ILanguagesArray
}

// Define canonical keys for service types and derive the ServiceType type from them.
export const serviceTypeEnums = {
	online: 'online',
	offline: 'offline',
	both: 'both'
} as const

export type ServiceType =
	(typeof serviceTypeEnums)[keyof typeof serviceTypeEnums]

// Human-readable labels for each service type
export const serviceTypeLabels: Record<ServiceType, string> = {
	[serviceTypeEnums.online]: 'Online',
	[serviceTypeEnums.offline]: 'Offline',
	[serviceTypeEnums.both]: 'Online & Offline'
}
