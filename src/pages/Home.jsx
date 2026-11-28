import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Code, GitHub, LinkedIn, Mail, Send } from "../components/Icons.jsx";
import { projects, socials } from "../content.js";
import portrait from "../assets/portrait-cutout.webp";

const SOCIAL_ICONS = {
  GitHub,
  LinkedIn,
  Email: Mail,
};

const SERVICES = [
  {
    title: "Backend & APIs",
    text: "Laravel, PHP, and Node.js — authentication, payments, REST APIs, and the logic behind the interface.",
  },
  {
    title: "Full-stack apps",
    text: "React frontends connected to clean, maintainable backends and SQL databases.",
  },
  {
    title: "Production support",
    text: "Debugging live systems, improving reliability, and shipping changes without breaking what works.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden text-paper">
        {/* Hero backdrop, faded at the bottom so it melts into the shared page background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,var(--color-surface-raised)_0%,var(--color-ink)_70%)]" />
          <div className="absolute -right-[30%] -top-[5%] h-[130%] w-[75%] rounded-full bg-gradient-to-br from-surface-raised/40 to-transparent" />
        </div>

        <div className="container-page grid items-center gap-8 py-16 sm:py-20 lg:grid-cols-[35%_65%]">
          {/* Portrait */}
          <div className="order-2 flex items-end justify-center lg:order-1">
            <img
              src={portrait}
              alt="Portrait of Brice Ali Byiringiro"
              width={655}
              height={941}
              fetchPriority="high"
              className="block max-h-[45svh] w-full max-w-[280px] object-contain object-bottom sm:max-w-[320px] lg:max-h-[70svh] lg:max-w-[400px]"
            />
          </div>

          {/* Hero content */}
          <div className="order-1 lg:order-2 lg:pl-12">
            <p className="mb-5 text-xl font-normal text-muted sm:text-2xl lg:text-[38px]">
              Hello, I'm
            </p>

            <h1 className="mb-3 text-balance text-[clamp(2.5rem,4.6vw,5rem)] font-extrabold leading-[1.12] tracking-[-0.045em]">
              Brice Ali <span className="text-accent">Byiringiro</span>
            </h1>

            <h2 className="text-[clamp(1.5rem,3.2vw,3.375rem)] font-medium tracking-tight text-muted">
              Full-stack developer
            </h2>

            <p className="my-8 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl lg:my-10 lg:border-l-[5px] lg:border-accent lg:pl-5">
              I solve the problem first. Then I ship the right fix.
            </p>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                View projects <Code className="h-5 w-5" />
              </Link>
              <Link to="/contact" className="btn-outline">
                Get in touch <Send className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-muted">
              <span>Started my career in Tokyo, Japan, now based in Kigali, Rwanda</span>
              <div className="flex items-center gap-2">
                {socials.map(({ label, href }) => {
                  const Icon = SOCIAL_ICONS[label];

                  return (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted no-underline transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Soft divider instead of a hard border at the hero's bottom edge */}
      <div aria-hidden="true" className="container-page">
        <div className="h-px bg-gradient-to-r from-transparent via-line to-transparent" />
      </div>

      <section className="py-20">
        <div className="container-page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow mb-3">Selected work</p>
              <h2 className="section-title">A few things I've built.</h2>
            </div>
            <Link to="/projects" className="text-link">
              All projects <ArrowRight />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <Link key={project.id} to="/projects" className="card group flex flex-col p-6 no-underline transition-colors hover:border-muted">
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-xs font-medium uppercase tracking-wider text-muted">{project.label}</span>
                  <ArrowUpRight className="h-4 w-4 text-muted transition-colors group-hover:text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-paper">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-page">
          <p className="eyebrow mb-3">What I do</p>
          <h2 className="section-title mb-10">Simple, focused work.</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {SERVICES.map(({ title, text }, index) => (
              <div key={title} className="card p-6">
                <span className="text-xs font-semibold text-accent">0{index + 1}</span>
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="section-title">Have something in mind?</h2>
            <p className="body-text mt-2">I'd love to hear about it.</p>
          </div>
          <Link to="/contact" className="btn-primary">
            Let's talk <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
