// Add Google fonts via next/font/google and expose as CSS variables
import { Metadata } from 'next'
import { DM_Sans, Lora, Playfair_Display } from 'next/font/google'
import 'quill/dist/quill.snow.css'

import './globals.css'

const dmSans = DM_Sans({
	subsets: ['latin'],
	weight: ['200', '300', '400', '500', '600', '700', '800', '900'],
	variable: '--second-family',
	display: 'swap'
})

const lora = Lora({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700'],
	variable: '--font3',
	display: 'swap'
})

const playfair = Playfair_Display({
	subsets: ['latin'],
	weight: ['400', '500', '600', '700', '800', '900'],
	variable: '--font8',
	display: 'swap'
})

type Props = {
	children: React.ReactNode
}

export const metadata: Metadata = {
	metadataBase: new URL('https://misurahina.com'),
	title: {
		default: 'Kristina Misurahina',
		template: '%s | Kristina Misurahina'
	},
	// description:
	// 	'Excavation, Earthworks, Site Grading, and Remediation services for industrial, commercial, and institutional projects across Toronto & GTA, backed by 30+ years of proven expertise.',
	keywords: [],
	// openGraph: {
	// 	title: 'NorthTerra — Solid Foundations',
	// 	description:
	// 		'Excavation, Earthworks & Grading Services Backed by 30+ Years of Proven Experience',
	// 	url: '/',
	// 	siteName: 'NorthTerra',
	// 	type: 'website',
	// 	locale: 'en_CA',
	// 	images: [
	// 		{
	// 			url: '/images/logo-1200x630.png',
	// 			width: 1200,
	// 			height: 630,
	// 			alt: 'NorthTerra Logo'
	// 		},
	// 		{
	// 			url: '/images/logo-800x418.png',
	// 			width: 800,
	// 			height: 418,
	// 			alt: 'NorthTerra Logo Wide'
	// 		},
	// 		{
	// 			url: '/images/logo-800x800.png',
	// 			width: 800,
	// 			height: 800,
	// 			alt: 'NorthTerra Logo Square'
	// 		},
	// 		{
	// 			url: '/images/logo-280x150.png',
	// 			width: 280,
	// 			height: 150,
	// 			alt: 'NorthTerra Logo Small'
	// 		}
	// 	]
	// },
	// twitter: {
	// 	card: 'summary_large_image',
	// 	title: 'NorthTerra — Solid Foundations',
	// 	description:
	// 		'Excavation, Earthworks & Grading Services Backed by 30+ Years of Proven Experience',
	// 	images: ['/images/logo-1200x630.png']
	// },
	icons: {
		icon: [
			{
				url: '/icon.ico',
				sizes: '32x32',
				type: 'image/x-icon'
			}
		],
		shortcut: '/icon.ico',
		apple: [
			{
				url: '/icon.ico',
				sizes: '180x180',
				type: 'image/x-icon'
			}
		],
		other: [
			{
				rel: 'icon',
				url: '/icon.ico',
				sizes: '512x512',
				type: 'image/x-icon'
			}
		]
	},
	robots: { index: true, follow: true, nocache: false }
}

export default function RootLayout({ children }: Props) {
	return (
		<html
			lang='en'
			className={`${dmSans.variable} ${lora.variable} ${playfair.variable} scroll-smooth`}
		>
			<body className='min-h-screen bg-[#f7f7f7]'>{children}</body>
		</html>
	)
}
