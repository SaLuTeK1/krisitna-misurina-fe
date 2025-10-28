import LocaleSwitcher from './locale-switcher'

export default function Header() {
        return (
                <header className='flex items-center justify-between border-b border-black/10 bg-white px-6 py-4'>
                        <span className='text-lg font-semibold uppercase tracking-widest text-gray-900'>
                                KRISTINA MISURINA
                        </span>
                        <LocaleSwitcher />
                </header>
        )
}
