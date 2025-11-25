import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

import Footer from '@/components/layout/footer/footer'
import Header from '@/components/layout/header'
import ReactQueryProvider from '@/components/providers/react-query-provider'

import { locales } from '@/i18n'

type LocaleLayoutProps = {
	children: ReactNode
	params: Promise<{ locale: string }>
}

export function generateStaticParams() {
	return locales.map(locale => ({ locale }))
}

export default async function LocaleLayout({
	children,
	params
}: LocaleLayoutProps) {
	const { locale } = await params

	if (!locales.includes(locale as (typeof locales)[number])) {
		notFound()
	}

	setRequestLocale(locale)

        const messages = await getMessages()

        return (
                <NextIntlClientProvider locale={locale} messages={messages}>
                        <ReactQueryProvider>
                                <Header />
                                <main className={''}>{children}</main>
                                <Footer />
                        </ReactQueryProvider>
                </NextIntlClientProvider>
        )
}
