import React from 'react'

import CommentCard from '@/components/screens/Home/comments/comment-card'
import ComponentArticle from '@/components/shared/component-article'

const commentsData = [
	{
		id: '1',
		name: 'Olena P.',
		role: 'Entrepreneur',
		comment:
			'Thank you so much! We built my fall-winter wardrobe, and I can’t wait to start spring-summer. You structured not only my closet but also my thoughts — now I clearly know what makes me look my best. Love the outfits and how easy it is to work with you ❤️'
	},
	{
		id: '2',
		name: 'Natalia K.',
		role: 'Psychiatrist',
		comment:
			'Thank you for your work, especially for your delicacy, professionalism, and good taste — not only in style matters but overall! I felt very comfortable working with you and plan to continue ❤️❤️❤️'
	},
	{
		id: '3',
		name: 'Sveta',
		role: 'IT Sales',
		comment:
			'Kristi, promise me you’ll always take me as a client when you become famous 😅 I’m absolutely delighted with my work outfits. I get so many compliments!'
	},
	{
		id: '4',
		name: 'Kristina P.',
		role: 'Entrepreneur',
		comment:
			'The outfits you created are stunning 😍 Love that we sorted my wardrobe and built a capsule. And it’s so convenient with the Mush app — the whole wardrobe right before my eyes. Shopping has never been so easy — you see exactly what suits me. You’re awesome 🫶🏼'
	},
	{
		id: '5',
		name: 'Svitlana B.',
		role: 'Wedding Hairstylist',
		comment:
			'Kristi, thank you so much! Honestly, I’ve been getting by with just 5 pieces I wear every day, all in black. But your selection is just WOW. That’s exactly what I was missing — color, for the past two years. Although, as you see, I resist a bit 😅 Thank you for such a tremendous job ❤️'
	},
	{
		id: '6',
		name: 'Vlada C.',
		role: 'Freelancer',
		comment:
			'Hi 🙂\nThank you for the consultation 💛 You picked a stylish, practical wardrobe with basics + cool accents, all within my budget. You showed how to style what I already have, gave tips on my body shape, hair & makeup — just top-notch! 🙌'
	},
	{
		id: '7',
		name: 'Jenya P.',
		role: 'Mother of Two',
		comment:
			'Thank you so much. Creating a capsule wardrobe was the best decision. You understood exactly what I wanted, and now I’m excited to wear everything 🥰 I can’t wait to wear my capsule! Thank you for teaching me not to be afraid of larger sizes ❤️'
	}
]

const Comments = () => {
	return (
		<div className='mt-[50px] md:mt-[100px]' id={'comments'}>
			<ComponentArticle title='Comments' />

			{/* masonry-like дві колонки */}
			<div className='columns-1 md:columns-2 gap-[25px] w-wrap mx-auto'>
				{commentsData.map(({ id, name, role, comment }) => (
					<CommentCard
						comment={comment}
						name={name}
						role={role}
						key={id}
					/>
				))}
			</div>
		</div>
	)
}

export default Comments
