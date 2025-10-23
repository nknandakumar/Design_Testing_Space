import React from 'react'

const Hero2 = () => {
  return (
 <section className=" ">
    <div className="flex flex-col gap-6 justify-center items-center text-center max-w-5xl h-[100vh] ">
        <h1 className="text-4xl md:text-6xl leading-[1.2] font-GS ">Web designer crafting purposeful online presence</h1>
        <p className="text-lg md:text-xl max-w-2xl text-muted-foreground font-GS text-[16px] leading-[20px] ">Premium web experiences that capture attention, build trust, and convert visitors into loyal customers.</p>
        <div className='flex gap-4 justify-center items-center '>
            <button className="px-5 py-2 rounded-md bg-primary cursor-pointer text-primary-foreground">start Project</button>
            <button className="bg-transparent hover:bg-primary  cursor-pointer text-primary font-semibold hover:text-black py-2 px-4 border border-primary hover:border-transparent rounded">View Our Work</button>
        </div>
    </div>
 </section>
  )
}

export default Hero2