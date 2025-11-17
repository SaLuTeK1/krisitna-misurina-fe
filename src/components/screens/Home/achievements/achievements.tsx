import React from 'react'

import AchievementCard from '@/components/screens/Home/achievements/achievement-card'
import ComponentArticle from '@/components/shared/component-article'

const items = [
	{
		id: '1',
		variant: 'left' as const,
		title: 'Featured by Harper’s Bazaar',
		description:
			'Olive green takes centre stage this season — Khrytsyna Mysurahina redefines the trend with timeless elegance, modern sophistication, and bold creative confidence that continues to inspire globally…',
		image: '/images/achievements/bazar.png',
		popInfo: {
			title: 'Olive green takes centre stage — Khrytsyna Mysurahina translates the trend into modern elegance…',
			description:
				'As fashion seasons evolve, Harper’s Bazaar identifies the olive-green shade as a defining hue for the months ahead. Khrytsyna Mysurahina steps in with her unique interpretation, turning this refined and versatile tone into a symbol of elegance and confidence. Her latest collection emphasizes tailored silhouettes in olive, paired with luxurious textures and minimalist accents — offering an approachable yet powerful palette for the contemporary woman. With this feature, Harper’s Bazaar not only highlights the colour, but also celebrates Khrytsyna’s ability to interpret it through her own creative lens. The recognition underlines her status as a designer who understands both trend and timelessness — a rare blend that continues to elevate her in the global fashion conversation.',
			url: 'https://www.harpersbazaar.com/es/moda/tendencias/a60024187/verde-oliva-color-tendencia-invierno-primavera-pasarelas-desfiles-estilistas/',
			image: '/images/achievements/popup-images/olive.png'
		}
	},
	{
		id: '2',
		variant: 'left' as const,
		title: 'Featured by Harper’s Bazaar',
		description:
			'Skirts become the holiday star — Khrytsyna Mysurahina transforms seasonal style into a refined celebration filled with elegance, texture, timeless sophistication, and festive allure…',
		image: '/images/achievements/bazar.png',
		popInfo: {
			title: 'Vogue México spotlights Khrytsyna Mysurahina’s festive skirt styling expertise',
			description:
				'As the festive season approaches, Vogue México highlights the elegant resurgence of skirts for holiday occasions, with shimmering fabrics, luxe textures and bold silhouettes expected to take centre-stage. Khrytsyna Mysurahina’s vision aligns perfectly with this trend: she interprets skirts not just as garments but as festive statements of confidence and sophistication. Her latest pieces draw on metallic finishes, fluid shapes and layering techniques that echo the article’s focus on skirts as the key piece of holiday dressing. This feature places Khrytsyna at the forefront of seasonal style, recognised for her ability to translate trend signals into wearable design. Her work proves that the skirt can be as powerful and versatile as the classic dress in holiday wardrobes, offering elegance without compromise.',
			url: 'https://www.vogue.mx/articulo/como-llevar-faldas-elegantes-para-celebrar-las-fiestas-de-navidad-2023',
			image: '/images/achievements/popup-images/mexico.png'
		}
	},
	{
		id: '3',
		variant: 'bottom' as const,
		title: 'Certified by MODEISME',
		description:
			'A milestone in professional excellence, marking growth, mastery, and dedication to shaping modern style through knowledge, and authentic self-expression that inspires confidence and individuality worldwide…',
		image: '/images/achievements/certificate.png',
		popInfo: {
			title: 'Vogue highlights Khrytsyna Mysurahina’s timeless and visionary creative vision',
			description:
				'At the transition between summer and autumn, Vogue honours outstanding creative figures shaping modern fashion. Khrytsyna Mysurahina earns her spotlight among these visionaries, blending artistry and emotion into a signature aesthetic. Her designs reflect not only technical precision but also an emotional depth that bridges tradition and innovation. Each collection she creates embodies confidence, elegance, and authenticity — values that resonate with a new generation of fashion enthusiasts. This recognition by Vogue marks another milestone in her creative journey, celebrating her as one of the defining voices of contemporary design. Through her dedication and craft, she continues to inspire — setting new standards in global fashion. Her story is a reminder that true artistry always begins with passion and evolves through perseverance and vision.',
			url: 'https://www.vogue.pl/a/redakcja-voguepl-poleca-zielona-granica-i-levis-x-crocs',
			image: '/images/achievements/popup-images/vogue.png'
		}
	},
	{
		id: '4',
		variant: 'left' as const,
		title: 'Awarded by Vogue',
		description:
			'Vogue highlights a designer whose vision redefine modern fashion…',
		image: '/images/achievements/vogue.png',
		popInfo: {
			title: 'Harper’s Bazaar Spain spotlights Khrytsyna Mysurahina’s bold red-coat statement',
			description:
				'As the autumn-winter runway season unfolds, Harper’s Bazaar Spain highlights the resurgence of the red coat as a central piece of outerwear — bold, confident and unmistakably stylish. Khrytsyna Mysurahina captures this trend with her unique interpretation: vivid crimson shades, structured tailoring and luxurious textures become her signature. Her latest collection features red outer garments that command attention while remaining wearable and sophisticated, bridging runway drama with real-world elegance. This recognition from Harper’s Bazaar Spain underscores Khrytsyna’s role as a designer who understands both the language of fashion trends and the timeless appeal of refined craftsmanship. With each silhouette, she proves that a red coat isn’t just a statement — it’s a wardrobe essential for the modern woman who stands out.',
			url: 'https://www.harpersbazaar.com/es/moda/tendencias/g45506405/moda-otono-abrigos-rojos-invierno-como-llevar-estilistas-pasarela/',
			image: '/images/achievements/popup-images/bazar.png'
		}
	},
	{
		id: '5',
		variant: 'left' as const,
		title: 'ELLE Italia spotlights',
		description:
			'As street-style cameras capture the pulse of the season during New York Fashion Week...',
		image: '/images/achievements/NFW.png',
		popInfo: {
			title: 'ELLE Italia spotlights Khrytsyna Mysurahina’s leather jacket street-style influence',
			description:
				'As street-style cameras capture the pulse of the season during New York Fashion Week, ELLE Italia highlights the resurgence of the leather jacket as a key piece for spring. Khrytsyna Mysurahina takes this iconic staple and reimagines it through her signature lens — where cut, texture, and attitude intertwine. Her latest collection combines leather outerwear with unexpected tailoring, soft tones, and confident accessories, creating a look that transitions seamlessly from the streets to high fashion. This feature positions Khrytsyna as a designer who honors classic pieces while reshaping them for the modern era. With her mastery of silhouette and structure, she proves that street-style energy and luxury design can coexist beautifully.',
			url: 'https://www.elle.com/it/moda/street-style/g42878157/giacche-pelle-primavera-2023-street-style-new-york-fashion-week/',
			image: '/images/achievements/popup-images/elle.png'
		}
	},
	{
		id: '6',
		variant: 'top' as const,
		title: 'Featured by Grazia Italia ',
		description:
			'Blending confidence with minimalism, Grazia spotlights Hrytsyna Mysurahina — a designer redefining how elegance and strength coexist in today’s fashion world…',
		image: '/images/achievements/all-white.png',
		popInfo: {
			title: 'Grazia celebrates Hrytsyna Mysurahina’s modern elegance and effortless power',
			description:
				'When style meets purpose, Grazia Italia turns its attention to the rising icons shaping modern fashion. Among them stands Hrytsyna Mysurahina — whose vision of the white power suit perfectly captures a balance between confidence and femininity. Her approach transforms simplicity into a statement, pairing clean lines and tailored silhouettes with an effortless sense of individuality. Inspired by the evolving power of self-expression, Hrytsyna’s collections echo the rhythm of women who lead, create, and inspire. This Grazia feature recognizes her refined taste and artistic precision, highlighting how she blends elegance with authenticity. Through each design, she redefines modern sophistication — proving that true power lies in grace, confidence, and self-belief.',
			url: 'https://www.grazia.it/moda/get-the-look/completo-bianco-come-abbinare-power-suit-get-the-look-sneakers',
			image: '/images/achievements/popup-images/italia.png'
		}
	},
	{
		id: '7',
		variant: 'top' as const,
		title: 'Featured by WWD',
		description:
			'Trend-forward insights meet Khrytsyna’s creative vision — where innovation, timeless elegance, and artistic forecasting come together to shape the future of global fashion…',
		image: '/images/achievements/wwd.png',
		popInfo: {
			title: 'WWD highlights Khrytsyna Mysurahina’s alignment with Pinterest Predicts 2025 trends',
			description:
				'In its annual Pinterest Predicts 2025 report, WWD spotlights the key movements set to define the coming year — from bold maximalism to nostalgic color palettes and expressive textures. Khrytsyna Mysurahina stands at the intersection of these trends, translating future-driven ideas into refined, timeless design. Her latest works echo the core themes of individuality, layered expression, and confident silhouettes, all resonating with the spirit of innovation shaping tomorrow’s style. This recognition by WWD highlights her ability to interpret cultural shifts with aesthetic precision, positioning her among designers who lead through creativity and intuition. Through each collection, Khrytsyna bridges data-driven forecasting with emotional artistry, proving that fashion’s future begins where imagination meets discipline.',
			url: 'https://wwd.com/shop/shop-fashion/pinterest-predicts-2025-trend-report-1236736734/',
			image: '/images/achievements/popup-images/wwd.png'
		}
	}
]

const Achievements = () => {
	return (
		<div
			className={'mt-[50px] md:mt-[100px] px-4 md:px-0'}
			id={'achievements'}
		>
			<ComponentArticle title={'Achievements'} />
			<div
				className='grid grid-cols-1 md:grid-cols-3 md:grid-rows-4 gap-5 md:max-w-[1348px] md:mx-auto md:max-h-[806px] md:h-[calc(100vh-150px)]
      '
			>
				{/* 1 */}
				<div className='md:col-start-1 md:col-end-3 md:row-start-1 md:row-end-2'>
					<AchievementCard {...items[0]} />
				</div>

				{/* 2 */}
				<div className='md:col-start-2 md:col-end-4 md:row-start-4 md:row-end-5'>
					<AchievementCard {...items[1]} />
				</div>

				{/* 5 */}
				<div className='md:col-start-1 md:col-end-2 md:row-start-2 md:row-end-3'>
					<AchievementCard {...items[4]} />
				</div>

				{/* 6 */}
				<div className='md:col-start-1 md:col-end-2 md:row-start-3 md:row-end-5'>
					<AchievementCard {...items[5]} />
				</div>

				{/* 3 */}
				<div className='md:col-start-2 md:col-end-3 md:row-start-2 md:row-end-4'>
					<AchievementCard {...items[2]} />
				</div>

				{/* 4 */}
				<div className='md:col-start-3 md:col-end-4 md:row-start-3 md:row-end-4'>
					<AchievementCard {...items[3]} />
				</div>

				{/* 7 */}
				<div className='md:col-start-3 md:col-end-4 md:row-start-1 md:row-end-3'>
					<AchievementCard {...items[6]} />
				</div>
			</div>
		</div>
	)
}

export default Achievements
