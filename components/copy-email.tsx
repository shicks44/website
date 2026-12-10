"use client"

import { useState } from "react"
import { Copy } from "lucide-react"
import { email } from "@/lib/profile"

export function CopyEmail() {
  const [status, setStatus] = useState("")
  return (
    <div className="copy">
      <button className="text-link" type="button" onClick={async () => {
        try {
          await navigator.clipboard.writeText(email)
          setStatus("Email copied")
        } catch {
          setStatus("Copy unavailable. The email address is above.")
        }
      }}><Copy size={15} aria-hidden="true" /> Copy email</button>
      <span role="status">{status}</span>
    </div>
  )
}
