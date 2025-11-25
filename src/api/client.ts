import axios from 'axios'

import { baseUrl } from '@/configs/urls'

export const apiClient = axios.create({
        baseURL: baseUrl,
        headers: {
                'Content-Type': 'application/json'
        }
})
