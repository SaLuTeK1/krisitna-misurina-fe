import { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: 'http',
				hostname: 'localhost',
				port: '8081',
				pathname: '/uploads/**' // наші файли типу /uploads/services/... /uploads/blogs/...
			},
			{
				protocol: 'https',
				hostname: 'api.misurahina.com',
				pathname: '/uploads/**'
			}
		]
		// або, якщо хочеш простіше:
		// domains: ['localhost'],
	}
}

const withNextIntl = createNextIntlPlugin()
export default withNextIntl(nextConfig)
