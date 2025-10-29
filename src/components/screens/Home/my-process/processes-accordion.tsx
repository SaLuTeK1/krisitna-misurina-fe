import React from 'react'

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger
} from '@/components/ui/accordion'

const ProcessesAccordion = () => {
	const processes = [
		{
			title: '1. Free Consultation With Client',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '2. Wardrobe Audit & Organization',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '3. Personal Style Discovery',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '4. Shopping Strategy & Curation',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '5. Outfit Coordination',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '6. Style Guide & Recommendations',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		},
		{
			title: '7. Follow-up & Adjustments',
			description:
				'Free initial consultation where we get to know each other and discuss your goals, style, and needs.'
		}
	]

	return (
		<Accordion type='single' collapsible>
			{processes.map((process, index) => (
				<AccordionItem
					key={index + '-process-key'}
					value={`item-${index}`}
				>
					<AccordionTrigger>{process.title}</AccordionTrigger>
					<AccordionContent>{process.description}</AccordionContent>
				</AccordionItem>
			))}
		</Accordion>
	)
}

export default ProcessesAccordion
