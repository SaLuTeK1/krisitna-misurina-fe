'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

type Props = React.ComponentProps<'textarea'> & {
	label: string
	error?: string | false | null
}

export function FloatingLabelTextarea({
	label,
	className,
	error,
	id,
	...props
}: Props) {
	const textareaId = id || (props.name as string)

	return (
		<div className='relative'>
			<textarea
				id={textareaId}
				placeholder=' '
				className={cn(
					'peer w-full bg-transparent text-base md:text-sm border-0 border-b border-gray-200 rounded-none px-0 py-3 resize-none focus:outline-none focus:border-b-emerald-700',
					className
				)}
				{...props}
			/>

			<label
				htmlFor={textareaId}
				className={cn(
					'absolute left-0 transition-all duration-200 transform origin-left',
					// базово
					'top-0 -translate-y-0 text-sm text-zinc-700',
					// коли плейсхолдер видимий (порожнє поле)
					'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400',
					// підняти вище при фокусі і коли є значення
					'peer-focus:-top-4 peer-focus:translate-y-0 peer-focus:scale-90 peer-focus:text-emerald-700',
					'peer-[&:not(:placeholder-shown)]:-top-4 peer-[&:not(:placeholder-shown)]:translate-y-0 peer-[&:not(:placeholder-shown)]:scale-90'
				)}
			>
				{label}
			</label>

			{error && <p className='text-sm text-red-600 mt-1'>{error}</p>}
		</div>
	)
}

export default FloatingLabelTextarea
