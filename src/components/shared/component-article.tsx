import React from 'react'

interface IProps {
	title: string
	description?: string
}

const ComponentArticle = ({ description, title }: IProps) => {
	return (
		<article
			className={
				'flex flex-col items-center justify-center gap-5 mb-[50px]'
			}
		>
			<h3
				className={
					'uppercase text-[60px] font-semibold tracking-wider text-center font3'
				}
			>
				{title}
			</h3>
			{description && (
				<p
					className={
						'text-center text-primary-grey text-[22px] italic w-1/2'
					}
				>
					{description}
				</p>
			)}
		</article>
	)
}

export default ComponentArticle
