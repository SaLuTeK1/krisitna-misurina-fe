'use client'

import gsap from 'gsap'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import React, {
	useEffect,
	useLayoutEffect,
	useMemo,
	useRef,
	useState
} from 'react'

import { LEVEL_STYLES } from '@/components/screens/Home/my-services/my-services'
import ServiceDialog from '@/components/screens/Home/my-services/service-dialog'
import { Button } from '@/components/ui/button'

import type { Locale } from '@/i18n'
import { cn, getLocalizedText } from '@/lib/utils'
import { IService } from '@/shared/interfaces/service.interface'

interface IProps {
	service: IService
	level: 0 | 1 | 2 | 3
}

export default function MyServiceCard({ service, level }: IProps) {
	const locale = useLocale() as Locale
	const btn = useTranslations('Buttons')

	const [dialogOpen, setDialogOpen] = useState(false)
	const [isHovered, setIsHovered] = useState(false)

	const cardRef = useRef<HTMLDivElement | null>(null)
	const panelRef = useRef<HTMLDivElement | null>(null)
	const titleBarRef = useRef<HTMLDivElement | null>(null)
	const badgeRef = useRef<HTMLDivElement | null>(null)

	const tl = useMemo(
		() =>
			gsap.timeline({
				paused: true,
				defaults: { duration: 0.4, ease: 'power2.out' }
			}),
		[]
	)

	useLayoutEffect(() => {
		if (level !== 0) return

		gsap.set(panelRef.current, { yPercent: -100, opacity: 0 })
		gsap.set(titleBarRef.current, { yPercent: 0 })
		gsap.set(badgeRef.current, {
			y: 8,
			opacity: 0,
			backgroundColor: 'rgba(90, 111, 71, 0.2)'
		})

		tl.clear()
			.to(panelRef.current, { yPercent: 0, opacity: 1 }, 0)
			.to(titleBarRef.current, { yPercent: 100 }, 0)
			.to(badgeRef.current, { y: 0, opacity: 1 }, 0)

		const el = cardRef.current
		const onEnter = () => {
			setIsHovered(true)
			if (!dialogOpen) tl.play()
		}
		const onLeave = () => {
			setIsHovered(false)
			if (!dialogOpen) tl.reverse()
		}

		el?.addEventListener('mouseenter', onEnter)
		el?.addEventListener('mouseleave', onLeave)

		return () => {
			el?.removeEventListener('mouseenter', onEnter)
			el?.removeEventListener('mouseleave', onLeave)
			tl.kill()
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [level])

	useEffect(() => {
		if (level !== 0) return
		const btn =
			panelRef.current?.querySelector<HTMLButtonElement>('[data-cta]')
		if (!btn || !badgeRef.current) return

		const toSolid = () =>
			gsap.to(badgeRef.current!, {
				backgroundColor: '#3a5910',
				duration: 0.2,
				ease: 'power2.out'
			})
		const toTransparent = () =>
			gsap.to(badgeRef.current!, {
				backgroundColor: 'rgba(63,132,0,0.30)',
				duration: 0.25,
				ease: 'power2.out'
			})

		btn.addEventListener('mouseenter', toSolid)
		btn.addEventListener('mouseleave', toTransparent)
		btn.addEventListener('focus', toSolid)
		btn.addEventListener('blur', toTransparent)

		return () => {
			btn.removeEventListener('mouseenter', toSolid)
			btn.removeEventListener('mouseleave', toTransparent)
			btn.removeEventListener('focus', toSolid)
			btn.removeEventListener('blur', toTransparent)
		}
	}, [level])

	useEffect(() => {
		if (level !== 0) return
		if (dialogOpen) {
			tl.reverse()
		}

		if (isHovered) {
			tl.play()
		} else {
			tl.reverse()
		}
	}, [dialogOpen, isHovered, level, tl])

	return (
		<div className='relative mx-auto' data-dialog-open={dialogOpen}>
			<div
				ref={cardRef}
				className={cn(
					'relative overflow-hidden  transition-all duration-500 ease-in-out will-change-transform ',
					LEVEL_STYLES[level].card,
					'rounded-[10px] md:rounded-main',
					'flex items-end'
				)}
			>
				<Image
					src={service.image}
					alt={service.title.en}
					fill
					className='object-cover'
					sizes='(max-width: 406px) 100vw, 406px'
					unoptimized
				/>

				{level !== 0 && (
					<div
						className={cn(
							'absolute inset-0 z-[2]',
							level === 1
								? 'bg-primary-grey/40'
								: 'bg-primary-grey/80'
						)}
					/>
				)}

				{/* панель знизу */}
				<div
					ref={panelRef}
					className={cn(
						' bottom-0 z-10 w-full',
						level !== 0 && 'hidden'
					)}
				>
					<div className='bg-white backdrop-blur p-5 md:p-6'>
						<h3 className='font-second text-[18px] text-center md:text-[22px] font-bold mb-6 md:mb-0'>
							{getLocalizedText(service.title, locale)}
						</h3>

						{service.smallDescription && (
							<p className='hidden md:block text-center font-second my-5 text-[14px] md:text-[18px] font-medium text-zinc-700'>
								{getLocalizedText(
									service.smallDescription,
									locale
								)}
							</p>
						)}

						<ServiceDialog
							service={service}
							onOpenChange={setDialogOpen}
						>
							<Button
								variant='outline'
								className='w-full hover:bg-primary-green hover:text-primary-foreground hover:ring-0'
								data-cta
							>
								{btn('learnMore')}
							</Button>
						</ServiceDialog>
					</div>
				</div>

				{/* верхній бар */}
				<div
					ref={titleBarRef}
					className='absolute inset-0 ml-[1px] flex items-center justify-center'
				>
					<div className='w-full py-3.5 md:py-[26px] bg-black/20 backdrop-blur-[23px] text-white'>
						<h3 className='md:text-[22px] text-[13px] text-center md:italic md:font-bold font-second'>
							{getLocalizedText(service.title, locale)}
						</h3>
					</div>
				</div>

				{/* бейдж ціни */}
				{level === 0 && (
					<div
						ref={badgeRef}
						className='absolute right-3 top-3 z-20 rounded-[10px] px-3.5 py-1 text-[14px] font-bold leading-[27px] text-white shadow'
					>
						{service.price.toLowerCase() === 'free'
							? 'Free'
							: `€${service.price}`}
					</div>
				)}
			</div>
		</div>
	)
}
