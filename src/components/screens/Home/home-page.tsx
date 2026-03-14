'use client'

import dynamic from 'next/dynamic'

import Introduction from '@/components/screens/Home/introduction'
import LazyMount from '@/components/shared/lazy-mount'

import { IBlog } from '@/shared/interfaces/blog.interface'
import { IQuote } from '@/shared/interfaces/quote.interface'
import { IService } from '@/shared/interfaces/service.interface'

// Динамічимо важкі секції
const Achievements = dynamic(
	() => import('@/components/screens/Home/achievements/achievements'),
	{
		loading: () => <div className='h-[60vh]' />
	}
)

const MyServices = dynamic(
	() => import('@/components/screens/Home/my-services/my-services'),
	{
		loading: () => <div className='h-[70vh]' />
	}
)

const MyProcess = dynamic(
	() => import('@/components/screens/Home/my-process/my-process'),
	{
		loading: () => <div className='h-[70vh]' />
	}
)

const ConsultationHero = dynamic(
	() => import('@/components/screens/Home/consultation-hero'),
	{
		loading: () => <div className='h-[40vh]' />
	}
)

const Comments = dynamic(
	() => import('@/components/screens/Home/comments/comments'),
	{
		loading: () => <div className='h-[60vh]' />
	}
)

const DailyQuote = dynamic(
	() => import('@/components/screens/Home/daily-quote/daily-quote'),
	{
		loading: () => <div className='h-[30vh]' />
	}
)

const Blog = dynamic(() => import('@/components/screens/Home/blog/blog'), {
	loading: () => <div className='h-[70vh]' />
})

const Consultation = dynamic(
	() => import('@/components/screens/Home/consultation/consultation'),
	{
		loading: () => <div className='h-[50vh]' />
	}
)

interface IProps {
	blogs: IBlog[]
	services: IService[]
	quote: IQuote
}

export default function HomeClient({ blogs, services, quote }: IProps) {
	return (
		<div className='min-h-screen'>
			<Introduction />

			<LazyMount fallback={<div className='h-[60vh]' />}>
				<Achievements />
			</LazyMount>

			{!!services && (
				<LazyMount fallback={<div className='h-[70vh]' />}>
					<MyServices services={services} />
				</LazyMount>
			)}

			{!!services && (
				<LazyMount fallback={<div className='h-[70vh]' />}>
					<MyProcess services={services} />
				</LazyMount>
			)}

			<LazyMount fallback={<div className='h-[40vh]' />}>
				<ConsultationHero />
			</LazyMount>

			<LazyMount fallback={<div className='h-[60vh]' />}>
				<Comments />
			</LazyMount>

			{!!quote && (
				<LazyMount fallback={<div className='h-[30vh]' />}>
					<DailyQuote quote={quote} />
				</LazyMount>
			)}

			{!!blogs?.length && (
				<LazyMount fallback={<div className='h-[70vh]' />}>
					<Blog blogs={blogs} />
				</LazyMount>
			)}

			<div id='consultation' className='scroll-mt-24 md:scroll-mt-28'>
				<LazyMount fallback={<div className='h-[50vh]' />}>
					<Consultation />
				</LazyMount>
			</div>
		</div>
	)
}
