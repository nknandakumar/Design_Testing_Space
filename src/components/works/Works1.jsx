import React from 'react'
import Image from 'next/image'
import { Pointer } from "../ui/pointer"

const works1 = () => {
  return (
    <section className=' max-w-7xl mx-auto px-4 lg:px-10   ' >
       
        <div className='flex flex-col justify-start gap-16 items-center py-8 ' >
            {/* Work 1 */}
            <div className='flex flex-col  lg:flex-row justify-start items-start gap-4  ' >
               {/* Work 1 Info */} 
               <div className=' order-2 lg:order-1 flex flex-col justify-start items-start space-y-4 px-2 ' >
                   <h1 className='text-[48px] text-left leading-[48px] md:text-6xl md:leading-[1.05] font-bold text-[#CACACA] ' >Happy Bright Kids</h1>
                   <p className='text-[24px] md:text-2xl leading-[25px] md:leading-[24px] text-muted-foreground text-[#8F8F8F] ' >Website for a Kinder Garden</p>
               </div>
               {/* Work 1 Image*/}
               <div className='order-1 lg:order-2 flex flex-col justify-start items-start  ' >
                   <Image src="https://i.pinimg.com/1200x/5c/70/63/5c70630bae73fe1b87ede4cb4592d4fa.jpg" alt="hero-1" width={600} height={450} className="object-cover object-start p-2 rounded-4xl  " />
               </div>
        <Pointer />
            </div>
            {/* Works 2 */}
            <div className='flex flex-col md:flex-row  justify-start items-start ' >
               {/* Works Info */} 
               <div className='order-2 lg:order-1 flex flex-col justify-start items-start space-y-4 ' >
                   <h1 className='text-4xl text-left leading-[1.15] md:text-6xl md:leading-[1.05] font-bold text-[#CACACA] uppercase' >Happy Bright Kids</h1>
                   <p className='text-base md:text-2xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
               </div>
               {/* Works Image*/}
               <div className='order-1 lg:order-2 flex flex-col justify-start items-start ' >
                   <Image src="https://i.pinimg.com/1200x/5c/70/63/5c70630bae73fe1b87ede4cb4592d4fa.jpg" alt="hero-1" width={1260} height={500} className="object-cover object-start p-2 rounded-4xl  " />
               </div>
            </div>
            {/* Works 3 */}
            <div className='flex flex-col md:flex-row justify-start items-start ' >
               {/* Works Info */} 
               <div className='order-2 lg:order-1 flex flex-col justify-start items-start space-y-4 ' >
                   <h1 className='text-4xl text-left leading-[1.15] md:text-6xl md:leading-[1.05] font-bold text-[#CACACA] uppercase' >Happy Bright Kids</h1>
                   <p className='text-base md:text-2xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
               </div>
               {/* Works Image*/}
               <div className='order-1 lg:order-2 flex flex-col justify-start items-start space-y-4 ' >
                   <Image src="https://i.pinimg.com/1200x/5c/70/63/5c70630bae73fe1b87ede4cb4592d4fa.jpg" alt="hero-1" width={1260} height={500} className="object-cover object-start p-2 rounded-4xl  " />
               </div>
            </div>
            {/* Works 4 */}
            <div className='flex flex-col md:flex-row justify-start items-start ' >
               {/* Works Info */} 
               <div className='order-2 lg:order-1 flex flex-col justify-start items-start space-y-4 ' >
                   <h1 className='text-4xl text-left leading-[1.15] md:text-6xl md:leading-[1.05] font-bold text-[#CACACA] uppercase' >Happy Bright Kids</h1>
                   <p className='text-base md:text-2xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
               </div>
               {/* Works Image*/}
               <div className='order-1 lg:order-2 flex flex-col justify-start items-start space-y-4 ' >
                   <Image src="https://i.pinimg.com/1200x/5c/70/63/5c70630bae73fe1b87ede4cb4592d4fa.jpg" alt="hero-1" width={1260} height={500} className="object-cover object-start p-2 rounded-4xl  " />
               </div>
            </div>
        </div>
    </section>
  )
}

export default works1