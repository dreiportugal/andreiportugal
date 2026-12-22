import { Carousel } from "@/components/carousel";
import { Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { TechChip } from "@/components/tech-chip";
import { profile, projects, type Project } from "@/lib/resume";

const ask = (subject: string) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(subject)}`;

function Slide({ p }: { p: Project }) {
  return (
    <article className="grid h-full gap-5 p-5 sm:grid-cols-[1fr_1.1fr] sm:gap-6 sm:p-6">
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <span className="grid size-10 flex-none place-items-center rounded-xl border border-line bg-accent-soft">
            <Icon name={p.icon} className="size-5 text-brand-text" />
          </span>
          <p className="text-xs text-subtle">
            {p.role}
            {p.period && ` · ${p.period}`}
          </p>
        </div>
        <h3 className="mt-4 text-lg font-semibold tracking-[-0.025em]">{p.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{p.blurb}</p>
        <ul className="mb-5 mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {p.tech.slice(0, 5).map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        {p.url ? (
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-auto h-9 w-fit px-4"
            aria-label={`${p.title} live demo`}
          >
            Live demo <Icon name="arrow-right-up-linear" className="size-3.5" />
          </a>
        ) : (
          <a
            href={ask(`Demo request: ${p.title}`)}
            className="btn btn-primary mt-auto h-9 w-fit px-4"
            aria-label={`Request a demo of the ${p.title} by email`}
          >
            Request a demo <Icon name="arrow-right-linear" className="size-3.5" />
          </a>
        )}
      </div>
      <ol className="space-y-3 border-line max-sm:border-t max-sm:pt-5 sm:border-l sm:pl-6">
        {p.highlights.slice(0, 3).map((h, n) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-muted">
            <span className="font-mono text-xs leading-6 text-subtle">0{n + 1}</span>
            {h}
          </li>
        ))}
      </ol>
    </article>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      label="Work"
      title="Systems I build at work."
      sub="Internal tools used every day by the teams I work with. The code is private, so I demo them on request."
    >
      <Carousel
        label="Work systems"
        names={projects.map((p) => p.title)}
        icons={{
          prev: <Icon name="alt-arrow-left-linear" />,
          next: <Icon name="alt-arrow-right-linear" />,
        }}
      >
        {projects.map((p) => (
          <Slide key={p.id} p={p} />
        ))}
      </Carousel>
    </Section>
  );
}
