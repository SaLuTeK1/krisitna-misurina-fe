// Add Google fonts via next/font/google and expose as CSS variables
import { DM_Sans, Lora, Playfair_Display } from 'next/font/google'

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

export default function RootLayout({ children }: Props) {
	return (
		<html
			lang='uk'
			className={`${dmSans.variable} ${lora.variable} ${playfair.variable} scroll-smooth`}
		>
			<body className='min-h-screen bg-[#f7f7f7]'>{children}</body>
		</html>
	)
}
