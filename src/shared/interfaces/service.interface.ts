export interface IService {
	title: string
	image: string
	price: string
	description?: string
	smallDescription?: string
	duration: string
	supportAfter?: string
	type: ServiceType
	includes: string[]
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
