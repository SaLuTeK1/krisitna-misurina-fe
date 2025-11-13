import React from 'react'

import ConsultationForm from '@/components/screens/Home/consultation/consultation-form'

const Consultation = () => {
	return (
		<div
			className={
				'mt-[50px] md:mt-[100px] px-4 md:w-wrap md:px-0 md:mx-auto'
			}
			id={'consultation'}
		>
			<div className={'flex flex-col gap-5 md:gap-6 mb-[50px]'}>
				<h3
					className={
						'font-font3 font-semibold uppercase text-center md:text-start text-[36px] md:text-[70px] text-dark-green leading-[150%]'
					}
				>
					Consultation
				</h3>
				<p
					className={
						'italic text-[13px] text-center md:text-start md:text-[22px] font-second text-primary-grey md:w-1/2'
					}
				>
					During the call, we’ll discuss your lifestyle, goals, and
					wardrobe — everything that helps shape your style direction.
				</p>
			</div>
			<ConsultationForm />
		</div>
	)
}

export default Consultation
