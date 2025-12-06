import React from 'react'

interface IProps {
	name: string
	role: string
	comment: string
}

const CommentCard = ({ comment, name, role }: IProps) => {
	return (
		<blockquote className='md:mb-[25px] break-inside-avoid rounded-main bg-white shadow-base px-6 py-[25px]'>
			<div className='flex items-baseline justify-between'>
				<strong className='text-[14px] md:text-[18px] font-bold font-second text-black'>
					{name}
				</strong>
				<span className='text-[14px] md:text-[18px] font-bold font-second tracking-wide text-primary-grey'>
					{role}
				</span>
			</div>

			<p className='mt-6 text-[12px] md:text-[16px] font-medium font-second text-black whitespace-pre-line'>
				{comment}
			</p>
		</blockquote>
	)
}

export default CommentCard
