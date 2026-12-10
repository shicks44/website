import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight } from "lucide-react"
import { CopyEmail } from "@/components/copy-email"
import { EdfDiagram } from "@/components/edf-diagram"
import { FlowField } from "@/components/flow-field"
import { featuredProject, projects } from "@/lib/projects"
import { email, experience, github, linkedIn, resume } from "@/lib/profile"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
}

const capabilities = [
  { title: "Mechanical design", description: "SolidWorks, AutoCAD, mechanical drawings, pneumatics and fabrication.", project: "end-effector", link: "Rear Disk End Effector" },
  { title: "Instrumentation & controls", description: "Arduino, ESP32, sensor integration, data acquisition and experimental testing.", project: "edf-thrust-stand", link: "EDF Thrust Test Stand" },
  { title: "Programming & AI", description: "MATLAB data analysis, Python, PyTorch and model evaluation against a baseline.", project: "electricity-demand-forecasting", link: "Electricity Demand Forecasting" },
]

export default function HomePage() {
  return (
    <main id="main" className="home-flow">
      <section className="hero" aria-labelledby="hero-title">
        <div className="shell hero-inner">
          <div className="hero-copy">
            <h1 id="hero-title">Shawn Hicks</h1>
            <p className="hero-role">Mechanical Engineering<br className="hero-break" /> &amp; Artificial Intelligence</p>
            <p className="hero-intro">I study at Western University. My projects range from a rig that measures ducted-fan thrust to a wearable that turns a hockey whistle into a vibration alert.</p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View projects <ArrowDown size={16} aria-hidden="true" /></a>
              <a className="button secondary" href={resume} download>Download resume <ArrowDownToLine size={16} aria-hidden="true" /></a>
              <a className="text-link hero-contact" href="#connect">Contact <ArrowUpRight size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-image">
              <Image src="/images/profile.png" alt="Shawn Hicks" fill loading="eager" fetchPriority="high" sizes="(max-width: 640px) 62vw, (max-width: 1050px) 30vw, 352px" />
            </div>
          </figure>
          <div className="hero-meta"><span>Western University · Class of 2028</span><span>Mississauga, Ontario</span></div>
        </div>
        <div className="shell airflow-study">
          <div className="ambient-flow" aria-hidden="true" />
          <FlowField />
        </div>
      </section>

      <section className="shell section work" id="work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
        </div>
        <article className="feature">
          <Link className="feature-figure" tabIndex={-1} aria-hidden="true" href={"/projects/" + featuredProject.id}><EdfDiagram /></Link>
          <div className="feature-copy">
            <p className="eyebrow accent">Propulsion testing</p>
            <h3><Link href={"/projects/" + featuredProject.id}>{featuredProject.title} <ArrowUpRight aria-hidden="true" /></Link></h3>
            <p>{featuredProject.summary}</p>
            <dl className="feature-facts">
              <div><dt>Fan diameter</dt><dd>90 mm</dd></div>
              <div><dt>Development status</dt><dd>In progress</dd></div>
            </dl>
            <Link href={"/projects/" + featuredProject.id} className="text-link">View test stand <ArrowRight size={17} aria-hidden="true" /></Link>
          </div>
        </article>

        <div className="project-index">
          {projects.filter(project => project.id !== featuredProject.id).map(project => (
            <article key={project.id}>
              <Link className="project-row" href={"/projects/" + project.id}>
                <div className={`project-thumb ${project.id}`}>
                  {project.images[0] ? (
                    <Image src={project.images[0].src} alt="" fill sizes="(max-width: 640px) 30vw, 260px" />
                  ) : (
                    <span className="project-result" aria-hidden="true"><strong>{project.facts?.[0]?.[1]}</strong><span>{project.facts?.[0]?.[0]}</span></span>
                  )}
                </div>
                <div className="project-row-copy">
                  <p className="eyebrow">{project.tags.slice(0, 2).join(" / ")}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                </div>
                <ArrowUpRight className="project-arrow" size={22} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-band" id="experience" aria-labelledby="experience-title">
        <div className="shell section experience-layout">
          <div>
            <h2 id="experience-title">Experience</h2>
            <a className="text-link" href={resume} download>Download resume <ArrowDownToLine size={16} aria-hidden="true" /></a>
          </div>
          <div className="experience-entries">
            {experience.map(job => (
              <article key={job.company} className="job">
                <p className="eyebrow accent">{job.field}</p>
                <h3>{job.company}</h3>
                <p className="job-role">{job.role} <span className="job-period">· {job.period}</span></p>
                <p>{job.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section about" id="about" aria-labelledby="about-title">
        <div className="about-intro">
          <h2 id="about-title">About me</h2>
          <div>
            <p>I expect to graduate in April 2028. I’m interested in propulsion, automotive systems and robotics, especially the sensors and test fixtures that let me measure how a design performs.</p>
            <p>I play goalie in hockey and also play golf and volleyball. In the shop, I weld, 3D-print parts and experiment with electronics.</p>
          </div>
        </div>
        <h3 className="capabilities-heading">Tools and projects</h3>
        <div className="capabilities">
          {capabilities.map(item => (
            <div key={item.title}>
              <h4>{item.title}</h4><p>{item.description}</p>
              <Link className="text-link" href={"/projects/" + item.project}>{item.link} <ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          ))}
        </div>
      </section>

      <footer id="connect" className="contact" aria-labelledby="contact-title">
        <div className="shell section">
          <div className="contact-layout">
            <div>
              <h2 id="contact-title">Contact</h2>
              <p>Email me about internships in mechanical design, experimental testing or automation.</p>
              <a className="contact-email" href={"mailto:" + email}>{email} <ArrowUpRight size={20} aria-hidden="true" /></a>
              <CopyEmail />
            </div>
            <ul className="contact-links">
              <li><a href={linkedIn}>LinkedIn <ArrowUpRight size={17} aria-hidden="true" /></a></li>
              <li><a href={github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></a></li>
              <li><a href="tel:+16479140329">647-914-0329 <ArrowUpRight size={17} aria-hidden="true" /></a></li>
              <li><a href={resume} download>Resume PDF <ArrowDownToLine size={17} aria-hidden="true" /></a></li>
            </ul>
          </div>
          <p className="footer-note">Shawn Hicks · Mississauga, Ontario, Canada</p>
        </div>
      </footer>
    </main>
  )
}
