import Image from 'next/image'
import React from 'react'

const Introduction = () => {
	const lines: [label: string, value: string][] = [
		['Worked at', 'Inditex (Zara, Oysho)'],
		['Participated in', 'New York Fashion Week'],
		['My work was published in', 'Vogue, ELLE, Cosmopolitan']
	]

	return (
		<div className={'relative h-screen '}>
			<Image
				className={'z-[-1]'}
				src={'/images/home.png'}
				alt={'intro image'}
				objectFit={'cover'}
				fill
			/>
			<div
				className={
					'px-4 md:px-0 md:w-wrap h-full md:mx-auto flex flex-col items-end justify-end pb-[66px] gap-[144px]'
				}
			>
				<div
					className=' w-full md:block hidden
                    text-right text-white
                    text-[20px] leading-[1.5] tracking-[0.05em]
                    space-y-1'
				>
					{lines.map(([label, value]) => (
						<p key={label}>
							<span className='font-bold italic'>{label} </span>{' '}
							<br />
							<span className='font-normal italic'>{value}</span>
						</p>
					))}
				</div>
				<div className={'w-full flex flex-col gap-4'}>
					<span
						className={
							'font-semibold text-[46px] md:text-[100px] font-font8 uppercase leading-[50px]  md:leading-[100px] tracking-widest text-white'
						}
					>
						Khrystyna Misurahina
					</span>
					<span className='flex font-second italic tracking-wider text-[14px] md:text-[22px] text-white w-full md:w-1/3'>
						Personal stylist with a modern and minimalist approach
						to fashion
					</span>
				</div>
			</div>
		</div>
	)
}

export default Introduction
