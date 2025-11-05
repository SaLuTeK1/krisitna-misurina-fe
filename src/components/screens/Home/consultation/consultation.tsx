import React from 'react'

import ConsultationForm from '@/components/screens/Home/consultation/consultation-form'

const Consultation = () => {
	return (
		<div className={'mt-[100px] w-wrap mx-auto'} id={'consultation'}>
			<div className={'flex flex-col gap-6 mb-[50px]'}>
				<h3
					className={
						'font-font3 font-semibold uppercase text-[70px] text-dark-green leading-[105px]'
					}
				>
					Consultation
				</h3>
				<p
					className={
						'italic text-[22px] font-second-family text-primary-grey w-1/2'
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
