import Link from 'next/link'
import Hero from '../../sections/Hero'
import Hero2 from '../../sections/Hero2'
import Hero3 from '../../sections/Hero3'
import Hero1p1 from '../../sections/Hero1p1'

export default function HeroesPage() {
  return (
    <div className="font-sans flex flex-col items-center min-h-screen gap-16 md:px-10 lg:px-20 overflow-x-hidden">
        <nav className="w-full max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-end gap-3">
        <Link href="/" className="px-3 py-2 rounded-md border">Home</Link>
        <Link href="/heroes" className="px-3 py-2 rounded-md border">Heroes</Link>
        <Link href="/works" className="px-3 py-2 rounded-md border">Works</Link>
      </nav>
      <Hero3 />
      <Hero1p1 />
      <Hero />
      <Hero2 />
    </div>
  )
}
