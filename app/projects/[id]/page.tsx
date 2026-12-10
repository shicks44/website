import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { EdfDiagram } from "@/components/edf-diagram"
import { ProjectGallery } from "@/components/project-gallery"
import { projects, projectsById } from "@/lib/projects"

type Props = { params: Promise<{ id: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const project = projectsById[id]
  if (!project) notFound()
  const path = "/projects/" + project.id
  const image = project.images[0]
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: path },
    openGraph: {
      title: project.title + " | Shawn Hicks",
      url: path,
      description: project.summary,
      ...(image && { images: [{ url: image.src, alt: image.alt }] }),
    },
  }
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params
  const project = projectsById[id]
  if (!project) notFound()
  const following = projects[(projects.indexOf(project) + 1) % projects.length]

  return (
    <main id="main" className="shell case-study">
      <header className="case-header">
        <Link href="/#work" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
        <p className="eyebrow accent">{project.tags.join(" / ")}</p>
        <h1>{project.title}</h1>
        <p className="case-summary">{project.summary}</p>
        <div className="case-actions">
          <a className="text-link" href="#engineering-details">Jump to design details <ArrowDown size={16} aria-hidden="true" /></a>
          {project.github && <a className="text-link" href={project.github}>View code on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>}
        </div>
        <dl className="case-facts">
          {([["Context", project.context], ["Status", project.status], ...(project.facts ?? [])]).map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </header>

      {project.images.length ? <ProjectGallery images={project.images} /> : project.id === "edf-thrust-stand" ? (
        <figure className="case-diagram">
          <EdfDiagram />
          <figcaption>Conceptual diagram of the measurement path from the fan to Arduino and MATLAB.</figcaption>
        </figure>
      ) : null}

      <div className="case-body" id="engineering-details">
        <div className="case-story">
          <section><h2>Overview</h2><p>{project.description}</p></section>
          <section><h2>Engineering challenge</h2><p>{project.challenge}</p></section>
          <section><h2>Design and development</h2><p>{project.approach}</p></section>
          {project.configuration && (
            <section>
              <h2>System configuration</h2>
              <dl className="case-config">
                {project.configuration.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}
              </dl>
            </section>
          )}
          <section><h2>Outcome</h2><p>{project.outcome}</p></section>
        </div>
        <aside className="case-sidebar">
          <h2>My contributions</h2>
          <ul>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <h2>Tools and methods</h2>
          <p>{project.tools.join(" · ")}</p>
        </aside>
      </div>

      <nav className="next-project" aria-label="Related case studies">
        <Link className="text-link" href="/#work"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
        <Link href={"/projects/" + following.id}><span className="eyebrow">Next project</span><strong>{following.title} <ArrowRight size={20} aria-hidden="true" /></strong></Link>
      </nav>
    </main>
  )
}
