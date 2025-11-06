import React from 'react'
import Image from 'next/image'


import { Pointer } from '../ui/pointer'
const Works2 = () => {
    return (
        <section className="max-w-7xl mx-auto text-center px-4 lg:px-10  py-16 ">

            {/* Heading */}
            <div className='flex flex-col justify-start gap-16 items-center py-8 ' >
                <h1 className='text-4xl text-left leading-[1.15] md:text-6xl text-[#CACACA] md:leading-[1.05] font-bold uppercase' >Latest Works...</h1>
            </div>

            {/* Works */}
            <div className="grid grid-cols-1 md:grid-cols-2 pt-8  gap-16 mb-20 ">
                {/* Work Card */}
                <div className='flex flex-col justify-start gap-4 items-center  ' >
                    {/*Image*/}
                    <div className="w-full p-2">
                        <div className="relative rounded-4xl overflow-hidden group">
                            <Image src="https://i.pinimg.com/736x/e0/3d/c0/e03dc0d86331dfde0b45e3050ede1489.jpg" alt="" width={1560} height={600} className="object-cover object-center w-full h-auto" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black/55 via-black/20 to-transparent backdrop-blur-[2px] [mask-image:radial-gradient(120%_100%_at_50%_100%,#000_60%,transparent_100%)] opacity-100 transition-opacity duration-300 ease-out group-hover:opacity-0" />
                        </div>
                    </div>
                    {/*Content*/}
                    <div className=' flex flex-col justify-start items-start space-y-4 pl-2' >
                        <h1 className='text-2xl text-left leading-[1] md:text-5xl md:leading-[1] font-semibold text-[#CACACA] ' >Happy Bright Kids</h1>
                        <p className='text-base text-left md:text-xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
                    </div>
                    <Pointer
                        label="View "
                        buttonBg="#044F0B"
                        buttonTextColor="#FFFFFF"
                        buttonBorderColor="#82DA03"
                        buttonBorderWidth={3}
                        svgFill="#044F0B"
                        svgStroke="#82DA03"
                        svgStrokeWidth={2}
                    />
                </div>


                {/* Work Card */}
                <div className='flex flex-col justify-start gap-4 items-center  ' >
                    {/*Image*/}
                    <div className="w-full p-2">
                        <div className="relative rounded-4xl overflow-hidden group">
                            <Image src="https://i.pinimg.com/1200x/02/5a/1e/025a1e0c28bac2448bb3a28ae37502b8.jpg" alt="" width={1560} height={600} className="object-cover object-center w-full h-auto" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black/55 via-black/20 to-transparent backdrop-blur-[2px] [mask-image:radial-gradient(120%_100%_at_50%_100%,#000_60%,transparent_100%)] opacity-100 transition-opacity duration-300 ease-out group-hover:opacity-0" />
                        </div>
                    </div>
                    {/*Content*/}
                    <div className=' flex flex-col justify-start items-start space-y-4 pl-2' >
                        <h1 className='text-2xl text-left leading-[1] md:text-5xl md:leading-[1] font-semibold text-[#CACACA] ' >Creative Abacus</h1>
                        <p className='text-base text-left md:text-xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
                    </div>
                    <Pointer
                        label="View "
                        buttonBg="#5394ED"
                        buttonTextColor="#090909ff"
                        buttonBorderColor="#000000ff"
                        buttonBorderWidth={3}
                        svgFill="#5394ED"
                        svgStroke="#000000"
                        svgStrokeWidth={2}
                    />
                </div>
                {/* Work Card */}
                <div className='flex flex-col justify-start gap-4 items-center  ' >
                    {/*Image*/}
                    <div className="w-full p-2">
                        <div className="relative rounded-4xl overflow-hidden group">
                            <Image src="https://i.pinimg.com/1200x/02/5a/1e/025a1e0c28bac2448bb3a28ae37502b8.jpg" alt="" width={1560} height={600} className="object-cover object-center w-full h-auto" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black/55 via-black/20 to-transparent backdrop-blur-[2px] [mask-image:radial-gradient(120%_100%_at_50%_100%,#000_60%,transparent_100%)] opacity-100 transition-opacity duration-300 ease-out group-hover:opacity-0" />
                        </div>
                    </div>
                    {/*Content*/}
                    <div className=' flex flex-col justify-start items-start space-y-4 pl-2' >
                        <h1 className='text-2xl text-left leading-[1] md:text-5xl md:leading-[1] font-semibold text-[#CACACA] ' >Creative Abacus</h1>
                        <p className='text-base text-left md:text-xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
                    </div>
                    <Pointer
                        label="View "
                        buttonBg="#5394ED"
                        buttonTextColor="#090909ff"
                        buttonBorderColor="#000000ff"
                        buttonBorderWidth={3}
                        svgFill="#5394ED"
                        svgStroke="#000000"
                        svgStrokeWidth={2}
                    />
                </div>

                {/* Work Card */}
                <div className='flex flex-col justify-start gap-4 items-center  ' >
                    {/*Image*/}
                    <div className="w-full p-2">
                        <div className="relative rounded-4xl overflow-hidden group">
                            <Image src="https://i.pinimg.com/736x/e0/3d/c0/e03dc0d86331dfde0b45e3050ede1489.jpg" alt="" width={1560} height={600} className="object-cover object-center w-full h-auto" />
                            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[32%] bg-gradient-to-t from-black/55 via-black/20 to-transparent backdrop-blur-[2px] [mask-image:radial-gradient(120%_100%_at_50%_100%,#000_60%,transparent_100%)] opacity-100 transition-opacity duration-300 ease-out group-hover:opacity-0" />
                        </div>
                    </div>
                    {/*Content*/}
                    <div className=' flex flex-col justify-start items-start space-y-4 pl-2' >
                        <h1 className='text-2xl text-left leading-[1] md:text-5xl md:leading-[1] font-semibold text-[#CACACA] ' >Happy Bright Kids</h1>
                        <p className='text-base text-left md:text-xl text-muted-foreground text-[#8F8F8F] ' >Custom websites engineered for performance. We blend strategic design with flawless development to help you dominate your market.</p>
                    </div>
                    <Pointer
                        label="View "
                        buttonBg="#044F0B"
                        buttonTextColor="#FFFFFF"
                        buttonBorderColor="#82DA03"
                        buttonBorderWidth={3}
                        svgFill="#044F0B"
                        svgStroke="#82DA03"
                        svgStrokeWidth={2}
                    />
                </div>
            </div>

            {/* See more works button*/}
            <span
                className="w-ful rounded-full h-[56px] px-8 py-4 text-base font-semibold text-white bg-[] border-[3px] border-[] hover:bg-[#FF4925] hover:text-[#000000] transition-all duration-300 ease-in-out"
           
            >
                See More Works
            </span>

        </section>
    )
}

export default Works2