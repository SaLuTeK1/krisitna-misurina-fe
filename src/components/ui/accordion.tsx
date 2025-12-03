'use client'

import * as AccordionPrimitive from '@radix-ui/react-accordion'
import { MoveRight } from 'lucide-react'
import * as React from 'react'

import { cn } from '@/lib/utils'

function Accordion({
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>) {
	return <AccordionPrimitive.Root data-slot='accordion' {...props} />
}

function AccordionItem({
	className,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
	return (
		<AccordionPrimitive.Item
			data-slot='accordion-item'
			className={cn('border-b last:border-b-0 ', className)}
			{...props}
		/>
	)
}

function AccordionTrigger({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>) {
	return (
		<AccordionPrimitive.Header className='flex'>
			<AccordionPrimitive.Trigger
				data-slot='accordion-trigger'
				className={cn(
					'flex flex-1 md:px-5 py-5 md:py-8 md:font-bold font-second [data-state=open]:pb-0 items-center md:items-start justify-between text-left text-[14px] md:text-[22px] transition-all  disabled:pointer-events-none disabled:opacity-50 [&[data-state=open]>svg]:rotate-90',
					className
				)}
				{...props}
			>
				{children}
				<div
					className={
						'md:hidden grid place-content-center bg-[#f9f9f9] p-3.5 rounded-full'
					}
				>
					<MoveRight
						size={16}
						className='text-muted-foreground pointer-events-none shrink-0 translate-y-0.5 transition-transform duration-200'
					/>
				</div>
				<MoveRight className='hidden md:block text-muted-foreground pointer-events-none size-4 shrink-0 translate-y-0.5 transition-transform duration-200' />
			</AccordionPrimitive.Trigger>
		</AccordionPrimitive.Header>
	)
}

function AccordionContent({
	className,
	children,
	...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
	return (
		<AccordionPrimitive.Content
			data-slot='accordion-content'
			className={cn(
				'data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden text-sm',
				'text-[13px] md:text-[20px] md:font-medium leading-[150%]  md:leading-8 font-second text-primary-grey'
			)}
			{...props}
		>
			<div className={cn('pt-0 pb-8', className)}>{children}</div>
		</AccordionPrimitive.Content>
	)
}

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent }
