import { Camera } from 'lucide-react'

export default function Navbar({ onLogin, user }) {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 text-white sm:px-8">
        <a href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
          <span className="rounded-xl bg-white/15 p-2 backdrop-blur"><Camera size={21} /></span>
          PinSpace
        </a>
        <div className="hidden items-center gap-8 text-sm font-medium text-white/90 md:flex">
          <a className="transition hover:text-white" href="#home">Home</a>
          <a className="transition hover:text-white" href="#about">About</a>
          <a className="transition hover:text-white" href="#services">Services</a>
          <a className="transition hover:text-white" href="#contact">Contact</a>
        </div>
        {!user && <button onClick={onLogin} className="rounded-full border border-white/70 bg-white/10 px-6 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-white hover:text-slate-900">Login</button>}
      </nav>
    </header>
  )
}