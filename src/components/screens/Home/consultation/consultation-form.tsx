'use client'

import React from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

import { Button } from '@/components/ui/button'
import FloatingLabelInput from '@/components/ui/floating-label-input'
import FloatingLabelTextarea from '@/components/ui/floating-label-textarea'

import { useCreateConsultation } from '@/hooks/useConsultation'
import { cn } from '@/lib/utils'

const consultationSchema = z.object({
	fullName: z.string().min(1, 'Full name is required'),
	email: z.string().min(1, 'Email is required').email('Enter a valid email'),
	contactInfo: z.string().min(1, 'Contact info is required'),
	message: z.string().optional(),
	serviceId: z.string().optional()
})

type FormValues = z.infer<typeof consultationSchema>

const ConsultationForm = ({ serviceId }: { serviceId?: string }) => {
        const {
                register,
                handleSubmit,
                formState: { errors, isSubmitting },
                reset,
                setError
        } = useForm<FormValues>({
                defaultValues: { fullName: '', email: '', contactInfo: '', message: '' }
        })

        const { mutateAsync, isPending, isSuccess } = useCreateConsultation()

	const onSubmit = async (data: FormValues) => {
		try {
			// validate with zod
                        const parsed = consultationSchema.parse(data)

                        const payload = { ...parsed, serviceId }

                        await mutateAsync(payload)
                        reset()
                } catch (err) {
                        // handle zod validation errors and map to react-hook-form
                        if (err && (err as z.ZodError).issues) {
                                const zodErr = err as z.ZodError
                                zodErr.issues.forEach((issue: z.ZodIssue) => {
					const path = issue.path?.[0] as keyof FormValues | undefined
					if (path) {
						setError(path, {
							type: 'manual',
							message: issue.message
						})
					}
				})
			}
		}
	}

	const inputBase = cn(
		'w-full bg-transparent text-base md:text-sm',
		'border-0 border-b border-gray-200 rounded-none focus:ring-0 focus:border-b-emerald-700'
	)

	return (
		<form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
			<div>
				<FloatingLabelInput
					label='Full Name*'
					id='name'
					className={inputBase}
					{...register('fullName')}
					error={errors.fullName?.message}
				/>
			</div>

			<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
				<div>
					<FloatingLabelInput
						label='Email*'
						id='email'
						type='email'
						className={inputBase}
						{...register('email')}
						error={errors.email?.message}
					/>
				</div>

				<div>
					<FloatingLabelInput
						label='Telegram/WhatsApp Info*'
						id='contact'
						className={inputBase}
						{...register('contactInfo')}
						error={errors.contactInfo?.message}
					/>
				</div>
			</div>

			<div>
				<FloatingLabelTextarea
					label='Message'
					id='message'
					rows={4}
					className={cn(
						'w-full bg-transparent text-base md:text-sm',
						'border-0 border-b border-gray-200 rounded-none focus:ring-0 focus:border-b-emerald-700 p-0'
					)}
					{...register('message')}
					error={errors.message?.message}
				/>
			</div>

                        <div>
                                <Button
                                        type='submit'
                                        disabled={isSubmitting || isPending}
                                        className='w-full'
                                >
                                        Create your own style
                                </Button>
                        </div>

                        {isSuccess && (
                                <p className='text-center text-green-500 text-sm'>
                                        Consultation request sent successfully.
                                </p>
                        )}
                </form>
        )
}

export default ConsultationForm
