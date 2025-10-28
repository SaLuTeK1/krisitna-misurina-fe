import Header from '@/components/layout/header'
import { locales } from '@/i18n'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'
import type { ReactNode } from 'react'

type LocaleLayoutProps = {
        children: ReactNode
        params: Promise<{ locale: string }>
}

export function generateStaticParams() {
        return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
        const { locale } = await params

        if (!locales.includes(locale as (typeof locales)[number])) {
                notFound()
        }

        setRequestLocale(locale)

        const messages = await getMessages()

        return (
                <NextIntlClientProvider locale={locale} messages={messages}>
                        <Header />
                        <main>{children}</main>
                </NextIntlClientProvider>
        )
}
