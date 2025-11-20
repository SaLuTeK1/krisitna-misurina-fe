'use client'

import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { Button } from '@/components/ui/button'

import { useOppositeCarouselScroll } from './hooks/use-opposite-carousel-scroll'

const leftCarouselImages = [
        { src: '/images/carousel/carousel-1.png', alt: 'Autumn look in a red coat' },
        { src: '/images/aside-process.png', alt: 'Neutral capsule wardrobe' },
        { src: '/images/blog/blog-1.png', alt: 'Street style inspiration' }
]

const rightCarouselImages = [
        { src: '/images/blog/blog-1.png', alt: 'Blog editorial outfit' },
        { src: '/images/carousel/carousel-1.png', alt: 'Modern coat silhouette' },
        { src: '/images/aside-process.png', alt: 'Minimalist everyday set' }
]

const CarouselColumn = ({
        images,
        className
}: {
        images: { src: string; alt: string }[]
        className?: string
}) => {
        return (
                <div className={className}>
                        {images.map(image => (
                                <div
                                        key={image.src + image.alt}
                                        className='relative h-[160px] w-full overflow-hidden rounded-[22px] border border-white/30 bg-white/20 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] backdrop-blur-md'
                                >
                                        <Image
                                                src={image.src}
                                                alt={image.alt}
                                                fill
                                                sizes='180px'
                                                className='object-cover'
                                        />
                                </div>
                        ))}
                </div>
        )
}

const ConsultationHero = () => {
        const { containerRef, leftCarouselRef, rightCarouselRef } = useOppositeCarouselScroll()

        return (
                <section ref={containerRef} className='relative mt-14 px-4 md:mt-24 md:px-0'>
                        <div className='relative overflow-hidden rounded-[32px] border border-white/20 bg-gradient-to-r from-[#5f704d] via-[#6b8156] to-[#5c7049]'>
                                <Image
                                        src='/images/carousel/bg.png'
                                        alt='Soft green gradient background'
                                        fill
                                        priority
                                        className='object-cover opacity-70'
                                />

                                <div className='relative z-[1] mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-10 px-4 py-10 md:w-wrap md:flex-row md:items-center md:py-16'>
                                        <div
                                                ref={leftCarouselRef}
                                                className='hidden w-[140px] shrink-0 flex-col gap-4 md:flex lg:w-[180px]'
                                        >
                                                <CarouselColumn images={leftCarouselImages} />
                                        </div>

                                        <div className='flex flex-1 flex-col items-center gap-6 text-center font-font3 text-white'>
                                                <div className='flex flex-col gap-3'>
                                                        <h2 className='font-font3 text-3xl font-semibold leading-tight md:text-5xl'>
                                                                Discover your style and forget about doubts!
                                                        </h2>
                                                        <p className='font-font3 text-base leading-relaxed text-white/80 md:text-lg'>
                                                                Forget about wardrobe chaos — start with a free consultation.
                                                        </p>
                                                </div>
                                                <div className='flex flex-wrap items-center justify-center gap-3'>
                                                        <Button
                                                                asChild
                                                                className='bg-white font-font3 text-[#3a5910] hover:bg-white/90'
                                                        >
                                                                <Link href='#consultation'>Get A Consultation</Link>
                                                        </Button>
                                                        <Button
                                                                asChild
                                                                variant='outline'
                                                                className='border-white/50 bg-transparent font-font3 text-white hover:bg-white/10 hover:text-white'
                                                        >
                                                                <a
                                                                        href='https://t.me/khristuna'
                                                                        target='_blank'
                                                                        rel='noreferrer noopener'
                                                                        className='flex items-center gap-2'
                                                                >
                                                                        Go to Telegram
                                                                        <ArrowRight className='size-4' />
                                                                </a>
                                                        </Button>
                                                </div>
                                        </div>

                                        <div
                                                ref={rightCarouselRef}
                                                className='hidden w-[140px] shrink-0 flex-col gap-4 md:flex lg:w-[180px]'
                                        >
                                                <CarouselColumn images={rightCarouselImages} />
                                        </div>
                                </div>
                        </div>
                </section>
        )
}

export default ConsultationHero
