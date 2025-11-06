import React from 'react'

const Work = () => {
  return (
    <main className="min-h-screen bg-[#0b0b0b] text-white">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10">
        <header className="pt-6 sm:pt-8 lg:pt-10">
          <div className="w-full h-28 sm:h-36 lg:h-44 rounded-xl bg-neutral-900 ring-1 ring-white/10 overflow-hidden">
            <div className="h-full w-full bg-[radial-gradient(120%_120%_at_0%_0%,#1f1f1f_0%,#0b0b0b_60%)]" />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">We Helped Midnight Redesign Their Site for Series A After Raising €5M</h1>
              <p className="mt-4 max-w-2xl text-neutral-300 sm:text-lg">A new site and design system that aligns with their Series A momentum — fast, confident, and product-first. Built for storytelling and speed.</p>
            </div>
            <div className="md:col-span-4">
              <div className="grid grid-cols-2 gap-6 text-sm sm:text-base">
                <div>
                  <div className="text-neutral-400">Role</div>
                  <div className="mt-1">Design • Dev</div>
                </div>
                <div>
                  <div className="text-neutral-400">Timeline</div>
                  <div className="mt-1">12 Weeks</div>
                </div>
                <div>
                  <div className="text-neutral-400">Industry</div>
                  <div className="mt-1">Fintech • SaaS</div>
                </div>
                <div>
                  <div className="text-neutral-400">Link</div>
                  <div className="mt-1 text-blue-400">Visit site →</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <section className="mt-10 sm:mt-12 lg:mt-14">
          <div className="w-full h-56 sm:h-80 lg:h-[520px] rounded-xl bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 md:grid-cols-12">
          <div className="md:col-span-7 h-72 sm:h-96 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="md:col-span-5 grid grid-rows-2 gap-4">
            <div className="h-36 sm:h-44 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
            <div className="h-36 sm:h-44 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          </div>
        </section>

        <section className="mt-6 sm:mt-8">
          <div className="w-full h-52 sm:h-72 lg:h-[420px] rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-6 sm:mt-8">
          <div className="w-full h-60 sm:h-80 lg:h-[520px] rounded-xl bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
          <div className="h-44 sm:h-56 rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-6 sm:mt-8">
          <div className="w-full h-60 sm:h-72 lg:h-[420px] rounded-lg bg-neutral-800/60 ring-1 ring-white/10" />
        </section>

        <section className="mt-12 sm:mt-16">
          <h2 className="text-xl font-semibold">More Projects</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="h-40 sm:h-48 rounded-xl ring-1 ring-white/10 bg-neutral-900" />
            <div className="h-40 sm:h-48 rounded-xl ring-1 ring-white/10 bg-neutral-900" />
          </div>
        </section>
      </div>
    </main>
  )
}

export default Work