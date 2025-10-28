import './globals.css'

type Props = {
        children: React.ReactNode
}

export default function RootLayout({ children }: Props) {
        return (
                <html lang='uk'>
                        <body className='min-h-screen bg-gray-50 text-gray-900'>{children}</body>
                </html>
        )
}
