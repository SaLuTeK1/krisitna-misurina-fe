'use client'

import gsap from 'gsap'
import { Menu, X } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React, { useEffect, useRef, useState } from 'react'

import { useIsMobile } from '@/hooks/useIsMobile'

import LocaleSwitcher from './locale-switcher'
import { locales } from '@/i18n'
import { cn } from '@/lib/utils'

export const introStyles =
	'bg-[linear-gradient(rgba(0,0,0,0.4),rgba(0,0,0,0.4)),linear-gradient(rgba(255,255,255,0.1),rgba(255,255,255,0.1))] backdrop-blur-[12px]'

export default function Header() {
	const pathname = usePathname()
	const isMobile = useIsMobile()
	const [isBurgerOpen, setIsBurgerOpen] = useState<boolean>(false)
	const t = useTranslations('Footer')
	const isBlack = pathname.includes('blogs')

	// header ref and scroll trackers
	const headerRef = useRef<HTMLElement | null>(null)
	const lastScroll = useRef<number>(0)
	const visible = useRef<boolean>(true)
	const SCROLL_THRESHOLD = 10
	const [active, setActive] = useState<string>('')

	const currentLocale = pathname.split('/').filter(Boolean)[0]
	const localePrefix = locales.includes(
		currentLocale as (typeof locales)[number]
	)
		? `/${currentLocale}`
		: ''
	const homePath = localePrefix || '/en'

	// Блокуємо скрол бекграунда
	useEffect(() => {
		document.documentElement.style.overflow = isBurgerOpen ? 'hidden' : ''
		return () => {
			document.documentElement.style.overflow = ''
		}
	}, [isBurgerOpen])

	// Ініціалізація активного пункту та реакція на hashchange
	useEffect(() => {
		const setFromHash = () => setActive(window.location.hash || '')
		setFromHash()
		window.addEventListener('hashchange', setFromHash)
		return () => window.removeEventListener('hashchange', setFromHash)
	}, [])

	// Хелпер для класів
	const itemClass = (href: string) =>
		cn(
			'w-full max-w-[320px] text-center py-0 rounded-[10px] font-semibold font-second transition-colors',
			'text-white/90',
			active === href && 'bg-white text-secondary-green py-3'
		)

	const isMobileRef = useRef(false)

	useEffect(() => {
		isMobileRef.current = isMobile
	}, [isMobile])

	// Keep these classes as a string so Tailwind's scanner includes them in the build
	// (we'll add/remove them dynamically at runtime).

	useEffect(() => {
		const el = headerRef.current
		if (!el) return

		// ensure header starts visible
		gsap.set(el, { y: '0%' })

		const headerHeight = () => el.offsetHeight || 0

		const addIntroStyles = () =>
			introStyles.split(' ').forEach(c => el.classList.add(c))
		const removeIntroStyles = () =>
			introStyles.split(' ').forEach(c => el.classList.remove(c))

		const updateIntroBlur = () => {
			const introEl = document.getElementById('introduction')
			if (!introEl) {
				// if no intro section present, ensure styles ARE present
				addIntroStyles()
				return
			}

			const rect = introEl.getBoundingClientRect()
			const h = headerHeight()
			// header overlaps intro when intro's top is <= headerHeight and bottom > 0
			const overlaps = rect.top <= h && rect.bottom > 0
			if (overlaps) {
				// when header is over the introduction, do NOT apply intro styles
				removeIntroStyles()
			} else {
				// once we've scrolled past the introduction, apply the styles
				addIntroStyles()
			}
		}

		const onScroll = () => {
			const current = window.scrollY || 0
			const delta = current - lastScroll.current

			// ignore tiny moves to avoid jitter
			if (Math.abs(delta) < SCROLL_THRESHOLD) {
				lastScroll.current = current
				// still update blur state in case of layout shifts
				updateIntroBlur()
				return
			}

			if (isMobileRef.current) {
				lastScroll.current = current
				updateIntroBlur()
				return
			}

			if (current > lastScroll.current && current > 50) {
				// scrolling down -> hide
				if (visible.current) {
					gsap.to(el, {
						y: '-100%',
						duration: 0.28,
						ease: 'power2.out'
					})
					visible.current = false
				}
			} else {
				// scrolling up -> show
				if (!visible.current) {
					gsap.to(el, { y: '0%', duration: 0.28, ease: 'power2.out' })
					visible.current = true
				}
			}

			lastScroll.current = current
			updateIntroBlur()
		}

		// initial check
		updateIntroBlur()
		window.addEventListener('scroll', onScroll, { passive: true })
		window.addEventListener('resize', updateIntroBlur)
		return () => {
			window.removeEventListener('scroll', onScroll)
			window.removeEventListener('resize', updateIntroBlur)
			if (el) gsap.killTweensOf(el)
		}
	}, [isMobile])

	// when route changes, ensure header is visible and update blur state
	useEffect(() => {
		const el = headerRef.current
		if (!el) return
		gsap.to(el, { y: '0%', duration: 0.18, ease: 'power2.out' })
		lastScroll.current = window.scrollY || 0
		visible.current = true

		const addIntroStyles = () =>
			introStyles.split(' ').forEach(c => el.classList.add(c))
		const removeIntroStyles = () =>
			introStyles.split(' ').forEach(c => el.classList.remove(c))

		// update blur state after route change (e.g., when intro may appear/disappear)
		const introEl = document.getElementById('introduction')
		if (introEl) {
			const rect = introEl.getBoundingClientRect()
			const h = el.offsetHeight || 0
			const overlaps = rect.top <= h && rect.bottom > 0
			if (overlaps) {
				// header is over intro -> remove styles
				removeIntroStyles()
			} else {
				// not overlapping -> ensure styles present
				addIntroStyles()
			}
		} else {
			addIntroStyles()
		}
	}, [pathname])

	return (
		<>
			<header
				ref={headerRef}
				className={cn('fixed w-full py-6 md:py-5 z-20')}
			>
				<div
					className={
						'px-4 md:w-wrap md:px-0 md:mx-auto flex items-center justify-between '
					}
				>
					<Link
						href={'/'}
						className={cn(
							'text-[18px] md:text-[22px] font-semibold font-font3',
							isBlack ? 'text-black' : 'text-white'
						)}
					>
						KHRYSTYNA MISURAHINA
					</Link>

					{/* Desktop: keep LocaleSwitcher visible */}
					<div className='hidden md:block'>
						<LocaleSwitcher />
					</div>

					{/* Mobile: burger menu which opens a full-screen overflow overlay */}
					<div className='md:hidden'>
						{isBurgerOpen ? (
							<X
								size={20}
								className={cn(
									isBlack ? 'text-black' : 'text-white'
								)}
								onClick={() => setIsBurgerOpen(p => !p)}
							/>
						) : (
							<Menu
								size={20}
								className={cn(
									isBlack ? 'text-black' : 'text-white'
								)}
								onClick={() => setIsBurgerOpen(p => !p)}
							/>
						)}
					</div>
				</div>
			</header>
			{isBurgerOpen && (
				// 👇 Зовнішній бекдроп на весь екран (прозорий)
				<div
					className='fixed inset-0 z-[999]'
					onClick={() => setIsBurgerOpen(false)} // клік по бекдропу = закрити
				>
					{/* 👇 Внутрішній затемнений блок меню */}
					<div
						className={cn(
							'mx-4 rounded-main mt-[90px] overflow-auto',
							'transition-opacity duration-300',
							' p-5 flex flex-col z-50',
							introStyles,
							isBlack ? '' : 'min-h-[42vh]'
						)}
						onClick={e => e.stopPropagation()} // не пускаємо клік наверх
					>
						{isBlack ? (
							<nav className='flex-1 flex flex-col items-center justify-start gap-6'>
								<Link
									href={`/`}
									onClick={() => {
										setIsBurgerOpen(false)
									}}
									className={
										'w-full max-w-[320px] text-center py-0 rounded-[10px] font-semibold font-second transition-colors text-white/90'
									}
								>
									{t('Home')}
								</Link>
							</nav>
						) : (
							<nav className='flex-1 flex flex-col items-center justify-start gap-6'>
								{[
									// ['#introduction', `${t('Home')}`],
									['#achievements', `${t('Achievements')}`],
									['#services', `${t('Services')}`],
									['#blog', `${t('Blog')}`],
									['#process', `${t('Process')}`],
									['#consultation', `${t('Consultation')}`]
								].map(([href, label]) => (
									<Link
										key={href}
										href={`${homePath}${href}`}
										onClick={() => {
											setActive(href)
											setIsBurgerOpen(false)
										}}
										className={itemClass(href)}
									>
										{label}
									</Link>
								))}
							</nav>
						)}

						<div className='mt-6 flex items-center justify-between'>
							<LocaleSwitcher />
						</div>
					</div>
				</div>
			)}
		</>
	)
}
