import React from 'react'

import BlogSectionCard from '@/components/screens/Blog/blog-section-card'

import { ISection } from '@/shared/interfaces/blog.interface'

interface Props {
	sections: ISection[]
}

const BlogSections = ({ sections }: Props) => {
	const isLast = (index: number) => {
		return index === sections.length - 1
	}

	return (
		<div
			className={
				'flex flex-col px-4 md:px-[3.195vw] pt-[50px] border border-black '
			}
		>
			{sections?.map((section, index) => (
				<BlogSectionCard
					key={section.id}
					section={section}
					isLast={isLast(index)}
				/>
			))}
		</div>
	)
}

export { BlogSections }
