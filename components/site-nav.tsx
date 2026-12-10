"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ArrowDownToLine } from "lucide-react"
import { resume } from "@/lib/profile"

const sections = [["work", "Projects"], ["experience", "Experience"], ["about", "About"], ["connect", "Contact"]]

export function SiteNav() {
  const pathname = usePathname()
  const [active, setActive] = useState("")
  const menu = useRef<HTMLDetailsElement>(null)
  const isHome = pathname === "/"

  useEffect(() => {
    if (!isHome) return
    const targets = sections.flatMap(([id]) => document.getElementById(id) ?? [])
    let frame = 0
    const update = () => {
      frame = 0
      const readingLine = Math.min(220, window.innerHeight / 3)
      const visible = targets.filter(target => target.getBoundingClientRect().top < readingLine).at(-1)
      setActive(visible?.id ?? "")
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    update()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [isHome])

  function links() {
    return sections.map(([id, label]) => (
      <Link key={id} onClick={() => { if (menu.current) menu.current.open = false }} href={isHome ? "#" + id : "/#" + id}
        aria-current={(isHome ? active === id : id === "work") ? "location" : undefined}>
        {label}
      </Link>
    ))
  }

  return (
    <header className="site-header">
      <nav className="shell nav" aria-label="Main navigation">
        <Link href="/" className="wordmark"><span aria-hidden="true">SH</span>Shawn Hicks</Link>
        <div className="nav-links">{links()}</div>
        <a className="nav-resume" href={resume} download>Resume <ArrowDownToLine size={15} aria-hidden="true" /></a>
        <details ref={menu} className="mobile-nav" onKeyDown={event => {
          if (event.key === "Escape" && menu.current?.open) {
            menu.current.open = false
            menu.current.querySelector("summary")?.focus()
          }
        }}>
          <summary>Menu</summary>
          <div>{links()}</div>
        </details>
      </nav>
    </header>
  )
}
