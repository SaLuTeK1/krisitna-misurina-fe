'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

type Props = React.ComponentProps<'input'> & {
	label: string
	error?: string | false | null
}

export function FloatingLabelInput({
	label,
	className,
	error,
	id,
	...props
}: Props) {
	const inputId = id || (props.name as string)

	return (
		<div className='relative'>
			<input
				id={inputId}
				placeholder=' '
				className={cn(
					'peer w-full bg-transparent text-base md:text-sm border-0 border-b border-gray-200 rounded-none px-0 pt-5 focus:outline-none focus:border-b-emerald-700',
					className
				)}
				{...props}
			/>

			<label
				htmlFor={inputId}
				className={cn(
					'absolute left-0 transition-all duration-200 transform origin-left',
					'top-0 -translate-y-0 text-sm text-zinc-700',
					'peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-base peer-placeholder-shown:text-zinc-400',
					'peer-focus:top-0 peer-focus:-translate-y-0 peer-focus:scale-95 peer-focus:text-emerald-700'
				)}
			>
				{label}
			</label>

			{error && <p className='text-sm text-red-600 mt-1'>{error}</p>}
		</div>
	)
}

export default FloatingLabelInput
