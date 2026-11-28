import { Link } from "react-router-dom";
import { ArrowRight } from "../components/Icons.jsx";
import PageHeader from "../components/PageHeader.jsx";
import { experience, skills } from "../content.js";

const EMAIL = "bricealibyilingiro@gmail.com";

const BRIEF = [
  { label: "Focus", value: "Laravel, PHP, Node.js, and React — backend-leaning full-stack work." },
  { label: "Experience", value: "Production systems, MERN apps, and workflow automation." },
  { label: "Location", value: "Based in Kigali, Rwanda — working with clients remotely." },
  { label: "Resume", value: "One-page PDF with the full history and toolkit." },
];

export default function Hire() {
  return (
    <>
      <PageHeader
        eyebrow="Hire me"
        title="Hire me. I build, fix, and keep software reliable."
        intro="Open to Laravel, full-stack, and backend work. Here's the short version: what I know, what I've done, and how to reach me."
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="card p-7 sm:p-10">
            <p className="eyebrow mb-4">The short version</p>
            <h2 className="section-title mb-5">Full-stack developer, strongest in the backend.</h2>
            <p className="body-text">
              I take projects from scratch to production, restore functionality that has stopped working, and add features without disrupting what already runs. I care about clean APIs, reliable databases, and interfaces that people can actually use.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="btn-primary">
                Email me <ArrowRight />
              </a>
              <a href="/Brice-Resume.pdf" target="_blank" rel="noreferrer" className="btn-outline">
                View resume
              </a>
            </div>
          </div>

          <div className="card h-fit p-7 sm:p-10">
            <dl className="space-y-6">
              {BRIEF.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-paper">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-page">
          <p className="eyebrow mb-3">Tech stack</p>
          <h2 className="section-title mb-10">Tools I can start with.</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {skills.map(({ title, items }) => (
              <div key={title} className="card p-6">
                <h3 className="text-lg font-semibold">{title}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16 sm:py-20">
        <div className="container-page">
          <p className="eyebrow mb-3">Experience</p>
          <h2 className="section-title mb-8">Recent chapters.</h2>
          <div className="divide-y divide-line">
            {experience.slice(0, 3).map(({ year, title, text }) => (
              <div key={`${year}-${title}`} className="grid gap-2 py-5 sm:grid-cols-[5rem_1fr]">
                <span className="text-sm font-semibold text-accent">{year}</span>
                <div>
                  <h3 className="font-semibold text-paper">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to="/about" className="text-link mt-6">
            More about my background <ArrowRight />
          </Link>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="section-title">Have something in mind?</h2>
            <p className="body-text mt-2">Tell me what you're building or what's broken.</p>
          </div>
          <a href={`mailto:${EMAIL}`} className="btn-primary">
            Start a conversation <ArrowRight />
          </a>
        </div>
      </section>
    </>
  );
}
