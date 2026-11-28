import { Link } from "react-router-dom";
import { ArrowRight } from "../components/Icons.jsx";
import PageHeader from "../components/PageHeader.jsx";

const FACTS = [
  { label: "Location", value: "Kigali, Rwanda · Previously Tokyo, Japan" },
  { label: "Education", value: "Associate's degree in Civil Engineering, Japan" },
  { label: "Languages", value: "English, Japanese, Kinyarwanda" },
  { label: "Focus", value: "Laravel, React, APIs, databases, backend architecture" },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="I like understanding how things work — and making them work better."
        intro="I'm a full-stack developer who came to software from civil engineering. That background taught me to approach problems with structure, patience, and attention to detail."
      />

      <section className="py-16 sm:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="section-title mb-6">Background</h2>
            <p className="body-text mb-4">
              I studied civil engineering in Japan, where I learned to break complex problems into parts that can be designed, tested, and improved. I brought the same mindset into software development.
            </p>
            <p className="body-text mb-4">
              Since then I've built applications from scratch and worked on a live production system — integrating Stripe, restoring email and real-time updates, fixing difficult bugs, and talking directly with the client about what needed to change.
            </p>
            <p className="body-text">
              I'm most at home in the backend, but I enjoy the whole path from database to interface. Good software, to me, is software that people can rely on without thinking about it.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/projects" className="btn-primary">
                See my work <ArrowRight />
              </Link>
              <Link to="/hire" className="btn-outline">
                Stack, resume & experience <ArrowRight />
              </Link>
            </div>
          </div>

          <div className="card h-fit p-6 sm:p-8">
            <dl className="space-y-6">
              {FACTS.map(({ label, value }) => (
                <div key={label}>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
                  <dd className="mt-1 text-sm leading-6 text-paper">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-page flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="section-title">Looking for the details?</h2>
            <p className="body-text mt-2">My stack, resume, and recent experience are all on one page.</p>
          </div>
          <Link to="/hire" className="btn-primary">
            Hire me <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}
