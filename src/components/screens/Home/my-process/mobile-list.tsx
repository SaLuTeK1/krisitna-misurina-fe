import { MoveRight } from 'lucide-react'
import { useLocale } from 'next-intl'
import React from 'react'

import ServiceDialog from '@/components/screens/Home/my-services/service-dialog'

import { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IService } from '@/shared/interfaces/service.interface'

const MobileList = ({ services }: { services: IService[] }) => {
	const locale = useLocale() as Locale

	return (
		<div>
			{services.map((process, index) => (
				<ServiceDialog
					key={index + '-process-key'}
					service={process}
					// onOpenChange={setDialogOpen}
				>
					<div
						className={
							'flex justify-between items-center text-[14px] border-b  p-4 last:border-none first:pt-0 last:pb-0 cursor-pointer '
						}
					>
						<span>{getLocalizedText(process.title, locale)}</span>
						<div
							className={
								'grid place-content-center bg-[#f9f9f9] p-3.5 rounded-full'
							}
						>
							<MoveRight
								size={16}
								className='text-muted-foreground pointer-events-none shrink-0 translate-y-0.5 transition-transform duration-200'
							/>
						</div>
					</div>
				</ServiceDialog>
			))}
		</div>
	)
}

export default MobileList
