import Link from 'next/link'
import React from 'react'

export default function Header() {
  return (
    <header className="w-full border-b bg-white sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md bg-emerald-600 text-white flex items-center justify-center font-bold">ES</div>
          <div><div className="font-semibold">Exact Solution</div><div className="text-xs text-slate-500">International</div></div>
        </Link>

        <nav className="hidden md:flex gap-6 text-sm items-center">
          <a href="#services">Services</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <a className="px-4 py-2 rounded-md bg-emerald-600 text-white" href="#contact">Get a quote</a>
        </nav>
      </div>
    </header>
  )
}