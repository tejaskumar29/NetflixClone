import { useEffect, useMemo, useState } from 'react'

function NetflixWordmark() {
  return (
    <div className="select-none text-[22px] font-extrabold tracking-[0.14em] text-[#E50914]">
      NETFLIX
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const bg = useMemo(
    () =>
      scrolled
        ? 'bg-neutral-950/95 backdrop-blur supports-[backdrop-filter]:bg-neutral-950/75'
        : 'bg-gradient-to-b from-black/80 to-transparent',
    [scrolled],
  )

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors ${bg}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <NetflixWordmark />
        <button
          type="button"
          className="rounded bg-[#E50914] px-4 py-1.5 text-sm font-semibold text-white hover:bg-[#f6121d] active:bg-[#cc0812]"
        >
          Sign In
        </button>
      </div>
    </header>
  )
}

