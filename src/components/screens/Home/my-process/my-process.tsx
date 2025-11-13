import React from 'react'

import AsideInfo from '@/components/screens/Home/my-process/aside-info'
import ProcessesAccordion from '@/components/screens/Home/my-process/processes-accordion'
import ComponentArticle from '@/components/shared/component-article'

const MyProcess = () => {
	return (
		<div className={'mt-[50px] md:mt-[100px] px-4 md:px-0'} id={'process'}>
			<ComponentArticle
				description={
					'A clear, step-by-step journey that takes you from style confusion to effortless confidence — designed to make the process simple, personal, and inspiring.'
				}
				title={'My process'}
			/>
			<div
				className={
					'md:w-wrap md:mx-auto bg-white border rounded-[10px] p-5 md:p-[50px] grid grid-cols-1 md:grid-cols-[34.352%_56.342%] justify-between'
				}
			>
				<AsideInfo />
				<ProcessesAccordion />
			</div>
		</div>
	)
}

export default MyProcess
