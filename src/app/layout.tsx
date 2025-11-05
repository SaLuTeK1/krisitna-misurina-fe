import './globals.css'

type Props = {
	children: React.ReactNode
}

export default function RootLayout({ children }: Props) {
	return (
		<html lang='uk' className={'scroll-smooth'}>
			<body className='min-h-screen bg-[#f7f7f7]'>{children}</body>
		</html>
	)
}
