import { useLocale } from 'next-intl'
import React from 'react'

import ServiceDialog from '@/components/screens/Home/my-services/service-dialog'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'

import { Locale } from '@/i18n'
import { getLocalizedText } from '@/lib/utils'
import { IService } from '@/shared/interfaces/service.interface'

const ProcessesAccordion = ({ services }: { services: IService[] }) => {
	const locale = useLocale() as Locale

	return (
		<Accordion type='single' collapsible>
			{services.map((process, index) => (
				<AccordionItem
					key={index + '-process-key'}
					value={`item-${index}`}
				>
					<AccordionTrigger>
						{getLocalizedText(process.title, locale)}
					</AccordionTrigger>
					<AccordionContent asChild>
						<ServiceDialog
							service={process}
							// onOpenChange={setDialogOpen}
						>
							<p
								className={
									'ql-editor text-[13px] cursor-pointer hover:underline md:text-[20px] md:font-medium leading-[150%]  md:leading-8 font-second text-primary-grey'
								}
								dangerouslySetInnerHTML={{
									__html: getLocalizedText(
										process.smallDescription,
										locale
									)
								}}
							></p>
						</ServiceDialog>
					</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}

export default ProcessesAccordion
