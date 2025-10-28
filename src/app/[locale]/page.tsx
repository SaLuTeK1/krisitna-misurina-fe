import Achievements from '@/components/achievements/achievements'
import { Button } from '@/components/ui/button'
import { getTranslations } from 'next-intl/server'

export default async function HomePage() {
        const t = await getTranslations('Home')

        return (
                <div className='bg-red-300 min-h-screen p-6'>
                        <h1 className='mb-4 text-3xl font-bold text-white'>{t('title')}</h1>
                        <div className='mb-6 flex flex-wrap gap-4'>
                                <Button variant='secondary'>{t('cta')}</Button>
                                <Button>{t('cta')}</Button>
                                <Button>{t('cta')}</Button>
                        </div>

                        <Achievements />
                </div>
        )
}
