const baseUrl =
        process.env.NEXT_PUBLIC_API_URL ?? process.env.BASE_URL ?? 'http://localhost:3001'

const urls = {}

export { urls, baseUrl }
