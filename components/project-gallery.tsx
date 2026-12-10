"use client"

import Image from "next/image"
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react"
import { useRef, useState } from "react"
import type { ProjectImage } from "@/lib/projects"

export function ProjectGallery({ images }: { images: ProjectImage[] }) {
  const [selected, setSelected] = useState<number | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const image = selected === null ? null : images[selected]

  function step(direction: number) {
    setSelected(index => ((index ?? 0) + direction + images.length) % images.length)
  }

  return (
    <section className="gallery" aria-label="Project gallery">
      {images.map((item, index) => (
        <figure key={item.src}>
          <button type="button" className={item.contain ? "gallery-image contain" : "gallery-image"}
            aria-label={`Enlarge image ${index + 1}: ${item.alt}`}
            onClick={event => {
              opener.current = event.currentTarget
              setSelected(index)
              dialog.current?.showModal()
            }}>
            <Image src={item.src} alt={item.alt} fill loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : "auto"} sizes={index === 0 ? "(max-width: 1440px) 89vw, 1280px" : "(max-width: 320px) 45vw, (max-width: 1440px) 43vw, 630px"} />
            <span className="zoom-icon"><Maximize2 size={18} aria-hidden="true" /></span>
          </button>
          <figcaption>{item.caption ?? item.alt}</figcaption>
        </figure>
      ))}
      <dialog ref={dialog} aria-label="Enlarged project photograph" onClose={() => { setSelected(null); opener.current?.focus() }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault()
            step(event.key === "ArrowLeft" ? -1 : 1)
          }
        }}>
        <div className="dialog-toolbar">
          <span aria-live="polite">{(selected ?? 0) + 1} / {images.length}</span>
          <button type="button" aria-label="Close enlarged image" autoFocus onClick={() => dialog.current?.close()}><X size={23} /></button>
        </div>
        <div className="enlarged-image">{image && <Image src={image.src} alt={image.alt} fill sizes="90vw" loading="eager" />}</div>
        <div className="dialog-controls">
          <button type="button" aria-label="Previous image" onClick={() => step(-1)}><ArrowLeft size={22} /></button>
          <p>{image?.caption ?? image?.alt}</p>
          <button type="button" aria-label="Next image" onClick={() => step(1)}><ArrowRight size={22} /></button>
        </div>
      </dialog>
    </section>
  )
}
