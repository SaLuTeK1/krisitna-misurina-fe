import { apiClient } from './client'

import { IService } from '@/shared/interfaces/service.interface'

export async function fetchServices() {
        const { data } = await apiClient.get<IService[]>('/services')
        return data
}
