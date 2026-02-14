import React from 'react'

interface IProps {
	title: string
	description?: string
}

const ComponentArticle = ({ description, title }: IProps) => {
	return (
		<article
			className={
				'flex flex-col items-center justify-center gap-5 mb-[25px] md:mb-[50px]'
			}
		>
			<h3
				className={
					'uppercase text-[36px] md:text-[60px] font-semibold tracking-wider text-center font3'
				}
			>
				{title}
			</h3>
			{description && (
				<p
					className={
						'text-justify  text-primary-grey text-[13px] md:text-[22px] italic md:w-1/2'
					}
				>
					{description}
				</p>
			)}
		</article>
	)
}

export default ComponentArticle
