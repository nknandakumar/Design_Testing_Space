import Link from 'next/link'
import Works1 from '../../components/works/Works1'
import Works2 from '../../components/works/Works2'
import Works from '../../components/works/Works'
import Work from '../../components/works/Work1'
export default function WorksPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 bg-[#0A0A0A] ">
        <nav className="w-full max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-end gap-3">
        <Link href="/" className="px-3 py-2 rounded-md border">Home</Link>
        <Link href="/heroes" className="px-3 py-2 rounded-md border">Heroes</Link>
        <Link href="/works" className="px-3 py-2 rounded-md border">Works</Link>
      </nav>
       <div className='flex flex-row justify-start lg:justify-center  items-center ' >
            <h1 className='text-4xl text-left leading-[1.15] md:text-6xl text-[#CACACA] md:leading-[1.05] font-bold uppercase' >Latest Works</h1>
        </div  >
      <Works1 />
      <Works2 />
      <Works />
      <Work />
    </div>
  )
}
