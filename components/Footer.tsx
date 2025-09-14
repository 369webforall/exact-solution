import React from 'react'

export default function Footer() {
  return (
    <footer className="border-t py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h5 className="font-semibold">Exact Solution International</h5>
          <p className="text-slate-500 text-sm">Kathmandu, Nepal • info@exactsolutionintl.com</p>
        </div>
        <div className="text-sm text-slate-600">© {new Date().getFullYear()} Exact Solution International</div>
      </div>
    </footer>
  )
}