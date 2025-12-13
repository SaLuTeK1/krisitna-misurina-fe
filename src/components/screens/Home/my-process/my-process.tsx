'use client'

import { useTranslations } from 'next-intl'
import React from 'react'

import AsideInfo from '@/components/screens/Home/my-process/aside-info'
import MobileList from '@/components/screens/Home/my-process/mobile-list'
import ProcessesAccordion from '@/components/screens/Home/my-process/processes-accordion'
import ComponentArticle from '@/components/shared/component-article'

import { useIsMobile } from '@/hooks/useIsMobile'

import { IService } from '@/shared/interfaces/service.interface'

const MyProcess = ({ services }: { services: IService[] }) => {
	const t = useTranslations('Processes')
	const isMobile = useIsMobile()
	return (
		<div className={'mt-[50px] md:mt-[75px] px-4 md:px-0'} id={'process'}>
			<ComponentArticle description={t('subtitle')} title={t('title')} />
			<div
				className={
					'md:w-wrap md:mx-auto bg-white border rounded-[10px] p-5 md:p-[50px] grid grid-cols-1 md:grid-cols-[34.352%_56.342%] justify-between'
				}
			>
				<AsideInfo />

				{isMobile ? (
					<MobileList services={services} />
				) : (
					<ProcessesAccordion services={services} />
				)}
			</div>
		</div>
	)
}

export default MyProcess
