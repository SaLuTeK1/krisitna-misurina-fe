import Image from 'next/image'
import React, { PropsWithChildren } from 'react'

import ConsultationForm from '@/components/screens/Home/consultation/consultation-form'
import {
	Dialog,
	DialogContent,
	DialogTitle,
	DialogTrigger
} from '@/components/ui/dialog'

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

	return (
		<Dialog onOpenChange={onOpenChange}>
			<DialogTrigger asChild>{children}</DialogTrigger>
			<DialogContent className='w-max  gap-[50px] max-h-[860px] overflow-y-auto'>
				<div className={'flex justify-between items-center'}>
					<DialogTitle
						className={
							'font-font3 text-[50px] font-semibold uppercase leading-[100%]'
						}
					>
						{title}
					</DialogTitle>
					<span
						className={
							'text-[22px] font-bold font-second leading-[150%] text-primary-grey'
						}
					>
						€{price}
					</span>
				</div>
				<div className={'grid grid-cols-[468px_729px] gap-[50px]'}>
					<div
						className={
							'relative aspect-[468/657] rounded-[20px] overflow-hidden image-border'
						}
					>
						<Image
							src={image}
							alt={title}
							fill
							objectFit={'cover'}
						/>
					</div>

					<div>
						<div className={'flex items-center gap-5'}>
							<span
								className={
									'px-5 py-2.5 font-medium text-[20px] leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'
								}
							>
								Duration:{duration}
							</span>
							<span
								className={
									'px-5 py-2.5 font-medium text-[20px] leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'
								}
							>
								{type}
							</span>
							<span
								className={
									'px-5 py-2.5 font-medium text-[20px] leading-[150%] border text-primary-green shadow-base border-primary-green rounded-[10px] bg-[#3F8400]/10'
								}
							>
								Support after:{supportAfter}
							</span>
						</div>
						<div>
							<span
								className={
									'block py-[25px] font-second text-[35px] leading-[130%]'
								}
							>
								You will gain
							</span>
							<p
								className={
									'font-second font-medium text-[18px] text-[#555] leading-[150%]'
								}
							>
								{description}
							</p>
						</div>
						<div>
							<span
								className={
									'block py-[25px] font-second text-[35px] leading-[130%]'
								}
							>
								Service Includes
							</span>
							<ul className={'pl-2'}>
								{includes.map(include => (
									<li
										key={include}
										className={
											'font-second font-medium text-[18px] text-[#555] leading-[150%] list-disc ml-5 mb-3'
										}
									>
										{include}
									</li>
								))}
							</ul>
						</div>
					</div>
				</div>

				<div className={'flex flex-col gap-[25px]'}>
					<span
						className={
							'font-second text-[35px] text-dark-green leading-[130%]'
						}
					>
						Get a Consultation
					</span>
					<ConsultationForm />
				</div>
			</DialogContent>
		</Dialog>
	)
}

export default ServiceDialog
