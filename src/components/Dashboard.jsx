
import { useState } from 'react'
import { LogOut, UserRound, Quote } from 'lucide-react'

export default function Dashboard({ user, onLogout }) {
  const [imageError, setImageError] = useState(false)

  const name = user?.displayName || user?.email?.split('@')[0] || 'there'
  const initial = name.charAt(0).toUpperCase()

  return (
    <main className="relative z-10 mx-auto w-full max-w-3xl px-5 pt-28 pb-10">
      <div className="glass-card rounded-3xl p-6 sm:p-10">

        <div className="flex flex-col items-center text-center">

          {/* Profile picture with fallback initial */}
          <div className="mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-white/80 bg-[#0B2545] text-3xl font-bold text-white shadow-lg">
            {user?.photoURL && !imageError ? (
              <img
                src={user.photoURL}
                alt={initial}
                className="h-full w-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              initial
            )}
          </div>

          <p className="text-xs font-bold uppercase tracking-[.22em] text-slate-600">
            Your PinSpace profile
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-white">
            Welcome back, {name}!
          </h1>

          <p className="mt-2 text-sm text-slate-200">
            You are successfully logged in to PinSpace.
          </p>
        </div>

        {/* Profile Information */}
        <div className="mt-8 rounded-2xl border border-white/70 bg-white/45 p-5">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0B2545]">
            <UserRound size={18} /> Profile Information
          </h2>

          <div className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-900">Display name</p>
              <p className="mt-1 font-semibold">{name}</p>
            </div>

            <div>
              <p className="text-xs text-slate-900">Email address</p>
              <p className="mt-1 break-all font-semibold">{user?.email}</p>
            </div>
          </div>
        </div>

        {/* Motivational Quote */}
        <div className="mt-5 rounded-2xl bg-[#A5D8FF] p-6 text-center text-white shadow-lg">
          <Quote className="mx-auto mb-3 text-black" size={25} />
          <p className="text-xl font-semibold italic sm:text-2xl">
            “Stay hungry, stay foolish.”
          </p>
          <p className="mt-3 text-sm text-black">— Steve Jobs</p>
        </div>

        {/* Logout Button */}
        <button
          onClick={onLogout}
          className="mx-auto mt-7 flex items-center gap-2 rounded-full bg-[#0B2545] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#193e58]"
        >
          <LogOut size={17} /> Logout
        </button>

      </div>
    </main>
  )
}
