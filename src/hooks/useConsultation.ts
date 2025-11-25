import { useMutation } from '@tanstack/react-query'

import { CreateConsultationPayload, createConsultation } from '@/api/consultations'

export function useCreateConsultation() {
        return useMutation({
                mutationFn: (payload: CreateConsultationPayload) => createConsultation(payload)
        })
}
