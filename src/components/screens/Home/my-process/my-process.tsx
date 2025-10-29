import React from 'react'

import AsideInfo from '@/components/screens/Home/my-process/aside-info'
import ProcessesAccordion from '@/components/screens/Home/my-process/processes-accordion'
import ComponentArticle from '@/components/shared/component-article'

const MyProcess = () => {
	return (
		<div className={'mt-[100px]'}>
			<ComponentArticle
				description={
					'A clear, step-by-step journey that takes you from style confusion to effortless confidence — designed to make the process simple, personal, and inspiring.'
				}
				title={'My process'}
			/>
			<div
				className={
					'w-wrap mx-auto p-[50px] grid grid-cols-[428px_702px] justify-between'
				}
			>
				<AsideInfo />
				<ProcessesAccordion />
			</div>
		</div>
	)
}

export default MyProcess
