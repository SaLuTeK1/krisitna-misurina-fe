import { apiClient } from './client'

export interface CreateConsultationPayload {
        fullName: string
        email: string
        contactInfo: string
        message?: string
        serviceId?: string
}

export async function createConsultation(payload: CreateConsultationPayload) {
        const { data } = await apiClient.post('/consultations', payload)
        return data
}
