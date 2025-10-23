import Image from "next/image";
import CardSwap, { Card } from "../components/CardSwap";
const Hero = () => {
    return (
        <section className="w-full py-96 ">
            <div className="max-w-7xl h-[600px]   mx-auto px-6 lg:px-10 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-2 items-center justify-center gap-10 md:gap-20">
                <div className="flex flex-col  gap-8">
                    <h1 className="text-4xl md:text-6xl font-bold">Websites That Turn Visitors Into Clients <span className="text-lime-400">.</span> </h1>
                    <p className="text-lg md:text-xl text-muted-foreground">We design conversion-focused websites for ambitious businesses ready to scale. Clean code, stunning visuals, measurable results.</p>
                   <div className=" hidden lg:flex flex-col sm:flex-row gap-3">
                            {/* Primary */}
                            <button className="group inline-flex items-center justify-between gap-4 rounded-xl bg-black text-white px-5 py-4 shadow-sm w-full sm:w-auto">
                                <span className="font-medium">Get Free Consultation</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-lime-400 text-black transition-transform group-hover:translate-x-0.5">↗</span>
                            </button>

                            {/* Secondary */}
                            <button className="inline-flex items-center justify-between gap-10 rounded-xl border px-5 py-4 bg-card text-foreground w-full sm:w-auto">
                                <span className="font-medium">View Our Work</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-muted text-foreground/70">↗</span>
                            </button>
                        </div>  
                </div>

                <div className="relative    h-[100px]  md:h-[300px] lg:h-[400px]   ">
                    <CardSwap
                        
                        cardDistance={60}
                        verticalDistance={50}
                        delay={3000}
                        pauseOnHover={false}
                        
                    >
                        <Card>
                        <Image src="https://i.pinimg.com/1200x/5c/70/63/5c70630bae73fe1b87ede4cb4592d4fa.jpg" alt="hero-1" width={500} height={500}  className="object-cover object-start p-2 h-full w-full "  />
                        </Card>
                        <Card>
                        <Image src="https://i.pinimg.com/736x/2d/cd/db/2dcddb1071a1f8d9abe7978afc5c3971.jpg" alt="hero-2" width={500} height={500} className="object-cover object-start p-2 h-full w-full " />
                        </Card>
                        <Card>
                        <Image src="https://i.pinimg.com/1200x/65/f3/65/65f36527e06d0a57c96c75f432b26d1c.jpg" alt="hero-1" width={500} height={500} className="object-cover object-start  p-2 h-full w-full " />
                        </Card>
                          <Card>
                        <Image src="https://i.pinimg.com/1200x/65/f3/65/65f36527e06d0a57c96c75f432b26d1c.jpg" alt="hero-1" width={500} height={500} className="object-cover object-start  p-2 h-full w-full " />
                        </Card>
                          <Card>
                        <Image src="https://i.pinimg.com/1200x/65/f3/65/65f36527e06d0a57c96c75f432b26d1c.jpg" alt="hero-1" width={500} height={500} className="object-cover object-start  p-2 h-full w-full " />
                        </Card>
                       
                    </CardSwap>
                </div>
                 <div className="flex lg:hidden flex-col mt-52 sm:flex-row gap-3">
                            {/* Primary */}
                            <button className="group inline-flex items-center justify-between gap-4 rounded-xl bg-black text-white px-5 py-4 shadow-sm w-full sm:w-auto">
                                <span className="font-medium">Get Free Consultation</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-lime-400 text-black transition-transform group-hover:translate-x-0.5">↗</span>
                            </button>

                            {/* Secondary */}
                            <button className="inline-flex items-center justify-between gap-10 rounded-xl border px-5 py-4 bg-card text-foreground w-full sm:w-auto">
                                <span className="font-medium">View Our Work</span>
                                <span className="grid place-items-center h-7 w-7 rounded-md bg-muted text-foreground/70">↗</span>
                            </button>
                        </div>  
            </div>
        </section>
    )
}

export default Hero