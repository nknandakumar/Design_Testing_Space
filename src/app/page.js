import Hero from "../sections/Hero"
import Hero2 from "../sections/Hero2"
import Hero3 from "../sections/Hero3"
import Hero1p1 from "../sections/Hero1p1"
export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center   min-h-screen  gap-16 md:px-10 lg:px-20 overflow-x-hidden  md:overflow-x-visible">
            <Hero3 />
            <Hero1p1 />
      <Hero />
      <Hero2 />

    </div>
  );
}
