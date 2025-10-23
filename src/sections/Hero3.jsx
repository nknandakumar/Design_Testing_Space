import React from 'react'
import CardSwapLeft, { Card as CardLeft } from "../components/CardSwapLeft";
const Hero3 = () => {
    return (
        <section className="w-full">
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-20">
                {/* Grid: left content (headline + visual), right sidebar (showreel + copy + CTAs) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    {/* Left column */}
                    <div className="lg:col-span-7">
                        {/* Headline */}
                        <h1 className="text-4xl leading-[1.15] md:text-6xl md:leading-[1.05] font-bold">Smart AI Automation for Growing Brands.</h1>

                        {/* Visual (large) */}
                        <div className="  relative mt-8 sm:mt-10 h-[150px] sm:h-[340px] lg:h-[420px] w-full  rounded-2xl mb-40 ">
                            <CardSwapLeft
                                width={450}
                                height={250}
                                cardDistance={60}
                                verticalDistance={70}
                                delay={5000}
                                pauseOnHover
                                skewAmount={6}
                            >
                                <CardLeft />
                                <CardLeft />
                                <CardLeft />
                            </CardSwapLeft>
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="lg:col-span-5  flex flex-col gap-6 mt-6 lg:mt-0">
            

                        {/* Supporting copy */}
                        <p className="text-base md:text-2xl text-muted-foreground">Sadewa help you create custom AI agents and assistants to boost productivity and unlock new growth across every team.</p>

                        {/* CTAs */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            {/* Primary */}
                            <button className="group inline-flex items-center justify-between gap-4 rounded-xl bg-black text-white px-5 py-4 shadow-sm w-full sm:w-auto">
                                <span className="font-medium">Get Free Consultation</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-lime-400 text-black transition-transform group-hover:translate-x-0.5">↗</span>
                            </button>

                            {/* Secondary */}
                            <button className="inline-flex items-center justify-between gap-10 rounded-xl border px-5 py-4 bg-card text-foreground w-full sm:w-auto">
                                <span className="font-medium">Work with us</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-muted text-foreground/70">↗</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero3