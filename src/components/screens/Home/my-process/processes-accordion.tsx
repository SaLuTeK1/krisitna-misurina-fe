import { useLocale } from 'next-intl'
import React from 'react'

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
					<AccordionContent
						asChild
						dangerouslySetInnerHTML={{
							__html: getLocalizedText(
								process.description,
								locale
							)
						}}
					/>
				</AccordionItem>
			))}
		</Accordion>
	)
}

export default ProcessesAccordion
