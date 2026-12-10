import type { MetadataRoute } from "next"
import { projects } from "@/lib/projects"
import { siteUrl } from "@/lib/profile"

export default function sitemap(): MetadataRoute.Sitemap {
  return [siteUrl, ...projects.map(project => siteUrl + "/projects/" + project.id)].map(url => ({ url }))
}
