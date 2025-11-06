import React from 'react'

const work1 = () => {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="pt-6 sm:pt-8 lg:pt-10">


          <div className="mt-6 sm:mt-10">
            <h1 className="text-5xl leading-[0.95] font-black tracking-tight sm:text-7xl lg:text-8xl">ARJUNA</h1>
            <p className="mt-4 max-w-2xl text-neutral-300 sm:text-lg">
              A clean and minimal visual identity for a product studio, built around fine geometric grids and bold, dynamic canvases.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4 sm:text-base">
            <div>
              <div className="text-neutral-400">Role</div>
              <div className="mt-1 text-white">Design</div>
            </div>
            <div>
              <div className="text-neutral-400">Timeline</div>
              <div className="mt-1 text-white">3 Months</div>
            </div>
            <div>
              <div className="text-neutral-400">Services</div>
              <div className="mt-1 text-white">Identity • Branding</div>
            </div>
            <div>
              <div className="text-neutral-400">Link</div>
              <div className="mt-1 text-red-400">Live website →</div>
            </div>
          </div>
        </header>

        {/* Hero media */}
        <section className="mt-8 sm:mt-10 lg:mt-12">
          <div className="w-full h-56 sm:h-80 lg:h-[520px] rounded-xl bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        {/* Three-tile gallery */}
        <section className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-3">
          <div className="h-64 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-48 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-48 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        {/* Story blocks */}
        <section className="mt-10 grid grid-cols-1 gap-8 lg:mt-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-xl font-semibold">Challenges</h2>
            <p className="mt-3 text-neutral-300">
              Arjuna is a digital design practice with a diverse portfolio spanning product and identity. The brand needed a system that felt
              bold yet restrained — capable of living in grayscale and color, and grounded in modular grid logic.
            </p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-neutral-300">
              We established a strong typographic voice with a grid-based headline style paired with crisp body copy. A flexible block system
              supports case studies, motion treatments, and content-heavy pages without losing the minimal character.
            </p>
            <p className="mt-4 text-neutral-300">
              The result is a toolkit that scales from pitch decks to the live website and collateral while remaining unmistakably Arjuna.
            </p>
          </div>
        </section>

        {/* Orange feature image */}
        <section className="mt-8 sm:mt-10 lg:mt-12">
          <div className="w-full h-60 sm:h-80 lg:h-[560px] overflow-hidden rounded-xl bg-[#ff4e00] ring-1 ring-white/10" />
        </section>

        {/* Results metrics */}
        <section className="mt-10 lg:mt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-neutral-300">
              Arjuna’s site now reflects the solid and brave — helping the team deliver a consistent identity across media with new digital spotlights.
            </p>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-6 sm:gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold sm:text-4xl">3x</div>
              <div className="mt-1 text-sm text-neutral-400">Inquiries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold sm:text-4xl">2x</div>
              <div className="mt-1 text-sm text-neutral-400">Lead quality</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold sm:text-4xl">4</div>
              <div className="mt-1 text-sm text-neutral-400">New case studies</div>
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="mt-10 lg:mt-16">
          <div className="rounded-2xl bg-neutral-900/60 p-5 ring-1 ring-white/10 sm:p-6 lg:p-8">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 shrink-0 rounded-full bg-neutral-800 ring-1 ring-white/10" />
              <div>
                <div className="text-red-400 text-2xl leading-none">“</div>
                <p className="-mt-1 text-neutral-200">
                  Working with Nakula felt personal. The process was smooth, the design was stunning, and everything had meaning.
                </p>
                <div className="mt-3 text-sm text-neutral-400">Diana S., Product Lead</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default work1