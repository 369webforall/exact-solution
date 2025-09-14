import React from 'react'
import Image from 'next/image'

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-emerald-600 font-semibold">Exact Solution International</p>
          <h1 className="text-4xl md:text-5xl font-extrabold mt-4 leading-tight">We build reliable software and digital experiences</h1>
          <p className="mt-6 text-lg text-slate-600">Design, development and product engineering for startups and enterprises — web, mobile, and custom platforms.</p>
          <div className="mt-8 flex gap-4">
            <a className="inline-block px-5 py-3 rounded-md bg-emerald-600 text-white shadow" href="#contact">Get a quote</a>
            <a className="inline-block px-5 py-3 rounded-md border" href="#work">Our work</a>
          </div>
        </div>
        <div className="flex justify-center">
          <Image src="/hero.svg" alt="hero" width={900} height={600} />
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold">Services</h2>
          <p className="mt-2 text-slate-600">We offer end-to-end services including:</p>
          <ul className="mt-4 grid md:grid-cols-3 gap-4">
            <li className="p-4 border rounded">Web & SaaS Development</li>
            <li className="p-4 border rounded">Mobile Apps (iOS & Android)</li>
            <li className="p-4 border rounded">Custom Enterprise Software</li>
          </ul>
        </div>
      </section>

      <section id="work" className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-bold">Selected work</h2>
          <p className="mt-2 text-slate-600">Featured projects and case studies.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="rounded overflow-hidden border">
              <Image src="/work-1.svg" alt="work 1" width={800} height={500} />
              <div className="p-4"><h3 className="font-semibold">Project A</h3><p className="text-sm text-slate-600">A modern web platform with strong UX.</p></div>
            </div>
            <div className="rounded overflow-hidden border">
              <Image src="/work-2.svg" alt="work 2" width={800} height={500} />
              <div className="p-4"><h3 className="font-semibold">Project B</h3><p className="text-sm text-slate-600">Mobile app for operations and analytics.</p></div>
            </div>
            <div className="rounded overflow-hidden border">
              <Image src="/work-3.svg" alt="work 3" width={800} height={500} />
              <div className="p-4"><h3 className="font-semibold">Project C</h3><p className="text-sm text-slate-600">Enterprise automation tooling.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-gradient-to-r from-white to-slate-50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl font-bold">Contact</h2>
            <p className="mt-2 text-slate-600">Email: info@exactsolutionintl.com — Kathmandu, Nepal</p>
          </div>
          <form className="p-4 border rounded bg-white">
            <label className="block mb-2 text-sm">Name</label>
            <input className="w-full border rounded px-3 py-2" />
            <label className="block mb-2 mt-3 text-sm">Email</label>
            <input className="w-full border rounded px-3 py-2" />
            <label className="block mb-2 mt-3 text-sm">Message</label>
            <textarea className="w-full border rounded px-3 py-2" rows={4}></textarea>
            <div className="mt-4"><button className="px-4 py-2 rounded bg-emerald-600 text-white">Send</button></div>
          </form>
        </div>
      </section>
    </div>
  )
}