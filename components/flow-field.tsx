"use client"

import { useEffect, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"

const fieldWidth = 1000
const fieldHeight = 520
const columns = 80

export function FlowField() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const surface = canvas.current
    const hero = surface?.closest("section")
    const context = surface?.getContext("2d")
    if (!surface || !hero || !context) return

    const motion = matchMedia("(prefers-reduced-motion: reduce)")
    const pointer = matchMedia("(pointer: fine)")
    let frame = 0
    let visible = false
    let time = 0
    let last = 0
    let strength = 0
    let targetStrength = 0
    let x = 650
    let y = 250
    let targetX = x
    let targetY = y
    let spacing = 15
    let count = 17
    let palette: CanvasGradient

    function resize() {
      const bounds = surface!.getBoundingClientRect()
      const compact = bounds.width < 660 || !pointer.matches
      const ratio = Math.min(devicePixelRatio, compact ? 1.2 : 1.5)
      surface!.width = Math.max(1, Math.round(bounds.width * ratio))
      surface!.height = Math.max(1, Math.round(bounds.height * ratio))
      context!.setTransform(surface!.width / fieldWidth, 0, 0, surface!.height / fieldHeight, 0, 0)
      palette = context!.createLinearGradient(0, 0, fieldWidth, 0)
      palette.addColorStop(0, "rgba(131, 157, 144, 0)")
      palette.addColorStop(.22, "rgba(131, 157, 144, .2)")
      palette.addColorStop(.67, "rgba(200, 176, 131, .46)")
      palette.addColorStop(1, "rgba(147, 172, 155, .09)")
      spacing = compact ? 24 : 15
      count = compact ? 10 : 17
    }

    function height(px: number, seed: number) {
      const midline = 248 - (px - 480) * .14 + 15 * Math.sin(px / 260)
      const spread = Math.exp(-(((px - 565) / 164) ** 2)) * 65 * Math.tanh(seed / 26)
      const wake = Math.sin(px * .012 - time * 1.25 + seed * .023) * 6 * Math.exp(-Math.abs(seed) / 135)
      const distance = midline + seed - y
      const disturbance = Math.exp(-(((px - x) / 135) ** 2 + (distance / 115) ** 2))
      return midline + seed + spread + wake + disturbance * strength * 20 * Math.tanh(distance / 36)
    }

    function draw(timestamp: number) {
      const ctx = context!
      const elapsed = last ? Math.min(timestamp - last, 34) : 0
      last = timestamp
      time += elapsed * .001
      const damping = 1 - Math.exp(-elapsed / 140)
      x += (targetX - x) * damping
      y += (targetY - y) * damping
      strength += (targetStrength - strength) * damping
      ctx.clearRect(0, 0, fieldWidth, fieldHeight)
      ctx.lineWidth = .9
      ctx.strokeStyle = palette
      ctx.beginPath()
      for (let row = -count; row <= count; row++) {
        const seed = (row + .5) * spacing
        ctx.moveTo(0, height(0, seed))
        for (let column = 1; column <= columns; column++) {
          const px = column * fieldWidth / columns
          ctx.lineTo(px, height(px, seed))
        }
      }
      ctx.stroke()
      ctx.beginPath()
      ctx.strokeStyle = "rgba(236, 191, 126, .62)"
      ctx.lineWidth = 1.35
      for (let row = -count + 2; row <= count - 2; row += 3) {
        const seed = (row + .5) * spacing
        const start = 280 + (((row + count) * 137 + time * 65) % 760)
        ctx.moveTo(start, height(start, seed))
        for (let step = 1; step <= 6; step++) {
          const px = start + step * 6
          ctx.lineTo(px, height(px, seed))
        }
      }
      ctx.stroke()
      surface!.dataset.running = "true"
      frame = requestAnimationFrame(draw)
    }

    function schedule() {
      cancelAnimationFrame(frame)
      last = 0
      delete surface!.dataset.running
      if (!paused && !motion.matches && !document.hidden && visible) frame = requestAnimationFrame(draw)
    }

    const move = (event: PointerEvent) => {
      if (!pointer.matches || event.pointerType === "touch") return
      const bounds = surface.getBoundingClientRect()
      targetX = (event.clientX - bounds.left) / bounds.width * fieldWidth
      targetY = (event.clientY - bounds.top) / bounds.height * fieldHeight
      targetStrength = 1
    }
    const reset = () => { targetStrength = 0 }
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule() })
    const dimensions = new ResizeObserver(() => { resize(); schedule() })
    resize()
    intersection.observe(surface)
    dimensions.observe(surface)
    motion.addEventListener("change", schedule)
    document.addEventListener("visibilitychange", schedule)
    hero.addEventListener("pointermove", move as EventListener, { passive: true })
    hero.addEventListener("pointerleave", reset)

    return () => {
      cancelAnimationFrame(frame)
      delete surface.dataset.running
      intersection.disconnect()
      dimensions.disconnect()
      motion.removeEventListener("change", schedule)
      document.removeEventListener("visibilitychange", schedule)
      hero.removeEventListener("pointermove", move as EventListener)
      hero.removeEventListener("pointerleave", reset)
    }
  }, [paused])

  return (
    <>
      <div className="flow-backdrop" aria-hidden="true"><canvas ref={canvas} /></div>
      <button type="button" className="flow-toggle" data-paused={paused} onClick={() => setPaused(!paused)}>
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
        {paused ? "Play airflow" : "Pause airflow"}
      </button>
    </>
  )
}
