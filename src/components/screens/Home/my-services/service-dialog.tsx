import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import React, { PropsWithChildren } from 'react'

import ConsultationForm from '@/components/screens/Home/consultation/consultation-form'
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/dialog'

import type { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IService } from '@/shared/interfaces/service.interface'

interface IProps extends PropsWithChildren {
	service: IService
	onOpenChange?: (open: boolean) => void
}

const ServiceDialog = ({ children, service, onOpenChange }: IProps) => {
	const {
		image,
		title,
		description,
		type,
		includes,
		price,
		duration,
		supportAfter
	} = service

	const locale = useLocale() as Locale
	const t = useTranslations('Services')

	return (
		<Dialog onOpenChange={onOpenChange}>
			<DialogTrigger asChild>{children}</DialogTrigger>

			<DialogContent
				onOpenAutoFocus={e => e.preventDefault()}
				className='max-w-[92vw] md:w-max
      max-h-[80vh] md:max-h-[90vh] overflow-auto
      gap-6 md:gap-[50px] 2xl:max-h-[80vh]
      p-4 md:p-[50px]
    '
			>
				{/* заголовок + ціна */}
				<div className='flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
					<DialogTitle
						className='
          font-font3 uppercase leading-[1.05]
          text-[36px] md:text-[50px] font-medium md:font-semibold
          break-words hyphens-auto text-balance
        '
					>
						{getLocalizedText(title, locale)}
					</DialogTitle>

					<span className='hidden md:flex text-[18px] md:text-[22px] font-bold font-second leading-[150%] text-primary-grey'>
						€{price}
					</span>
				</div>

				{/* контент: на мобілці одна колонка, зображення зверху */}
				<div
					className='
        grid grid-cols-1 md:grid-cols-[32.5vw_48.63vw] 2xl:grid-cols-[25.5vw_41.63vw]
        gap-6 md:gap-[50px]
      '
				>
					<div className='relative aspect-[468/657] rounded-[20px] overflow-hidden image-border order-first md:order-none'>
						<Image
							src={image}
							alt={title.en}
							fill
							sizes={'100%'}
							className='object-cover'
						/>

						<span
							className={
								'absolute block md:hidden top-2.5 right-2.5 p-2.5 rounded-[10px] font-second font-medium text-[16px] text-white bg-[rgba(58,89,16,0.7)] backdrop-blur-[12px]'
							}
						>
							€{price}
						</span>
					</div>

					<div className='min-w-0'>
						{' '}
						{/* запобігає виходу контенту */}
						<div className='flex flex-wrap md:flex-nowrap items-center gap-3 md:gap-5'>
							<span className='px-4 md:px-5 py-2.5 text-[16px] md:text-[17px] hover:shadow-base-hover transition leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'>
								Duration: {duration}
							</span>
							<span className='px-4 md:px-5 py-2.5 text-[16px] md:text-[17px] hover:shadow-base-hover transition leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'>
								{type === 'both' ? 'Online / Offline' : type}
							</span>
							<span className='px-4 md:px-5 py-2.5 text-[16px] md:text-[17px] hover:shadow-base-hover transition leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'>
								Support after: {supportAfter}
							</span>
						</div>
						<div>
							<span className='block py-4 md:py-[25px] font-second text-[22px] md:text-[35px] leading-[130%]'>
								{t('gain')}
							</span>
							<div
								dangerouslySetInnerHTML={{
									__html: getLocalizedText(
										description,
										locale
									)
								}}
								className='ql-editor font-second font-medium text-[16px] md:text-[18px] text-black leading-[150%] break-words hyphens-auto'
							/>
						</div>
						<div>
							<span className='block py-4 md:py-[25px] font-second text-[22px] md:text-[35px] leading-[130%]'>
								{t('includes')}
							</span>
							<div
								className='ql-editor font-second font-medium text-[16px] md:text-[18px] text-black leading-[150%] break-words'
								dangerouslySetInnerHTML={{
									__html: getLocalizedText(includes, locale)
								}}
							/>
						</div>
					</div>
				</div>

				<div className='flex flex-col gap-4 md:gap-[25px]'>
					<span className='font-second text-[22px] md:text-[35px] text-dark-green leading-[130%]'>
						{t('formTitle')}
					</span>
					<ConsultationForm serviceId={service.id} />
				</div>
			</DialogContent>
		</Dialog>
	)
}

export default ServiceDialog
