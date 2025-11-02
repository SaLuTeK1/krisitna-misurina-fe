import React from 'react'

interface IProps {
	name: string
	role: string
	comment: string
}

const CommentCard = ({ comment, name, role }: IProps) => {
	return (
		<blockquote className='mb-[25px] break-inside-avoid rounded-xl bg-white shadow-base px-6 py-[25px]'>
			<div className='flex items-baseline justify-between'>
				<strong className='text-[19px] font-bold font-second-family text-black'>
					{name}
				</strong>
				<span className='text-[19px] font-bold font-second-family tracking-wide text-primary-grey'>
					{role}
				</span>
			</div>

			<p className='mt-6 text-[19px] font-medium font-second-family text-black whitespace-pre-line'>
				{comment}
			</p>
		</blockquote>
	)
}

export default CommentCard
