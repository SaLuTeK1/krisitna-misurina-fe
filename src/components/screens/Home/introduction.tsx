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
				fill
			/>
			<div
				className={
					'w-wrap h-full mx-auto flex flex-col items-end justify-end pb-[66px] gap-[144px]'
				}
			>
				<div
					className=' w-full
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
							'font-semibold text-[150px] font-font3 uppercase italic leading-[150px] tracking-widest text-white'
						}
					>
						Khrystyna Misurahina
					</span>
					<span
						className={
							'flex font-second-family italic tracking-wider text-[22px] font-medium text-white w-1/3'
						}
					>
						Personal stylist with a modern and minimalist approach
						to fashion
					</span>
				</div>
			</div>
		</div>
	)
}

export default Introduction
