import { ImageResponse } from "next/og"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const alt = "Shawn Hicks, Mechanical Engineering and Artificial Intelligence at Western University"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpenGraphImage() {
  const portrait = await readFile(join(process.cwd(), "public/images/profile.png"))
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", height: "100%", padding: 72, background: "#20251f", color: "#f1f0e7" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 660, gap: 16 }}>
          <span style={{ fontSize: 24, color: "#edbb7d" }}>ENGINEERING PORTFOLIO</span>
          <span style={{ fontSize: 101, letterSpacing: -6, fontWeight: 700 }}>Shawn Hicks</span>
          <span style={{ fontSize: 36 }}>Mechanical Engineering &amp; Artificial Intelligence</span>
          <span style={{ fontSize: 24, color: "#c0c7bd", marginTop: 8 }}>Western University · Class of 2028</span>
        </div>
        {/* ImageResponse renders its image directly rather than using the browser image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${portrait.toString("base64")}`} alt="" width={314} height={354} style={{ objectFit: "cover" }} />
      </div>
    ),
    size,
  )
}
