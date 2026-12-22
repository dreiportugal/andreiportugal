import type { StaticImageData } from "next/image";
import brainbox from "@/assets/projects/brainbox.webp";
import casacrumb from "@/assets/projects/casacrumb.webp";
import fusedDark from "@/assets/projects/fused-dark.webp";
import fusedLight from "@/assets/projects/fused-light.webp";
import kahel from "@/assets/projects/kahel.webp";
import { Carousel } from "@/components/carousel";
import { BrandIcon, Icon } from "@/components/icon";
import { Section } from "@/components/section-head";
import { TechChip } from "@/components/tech-chip";
import { Thumb } from "@/components/thumb";
import type { SolarIconName } from "@/lib/icons.generated";
import { profile, repos, type Repo } from "@/lib/resume";

const SHOTS: Record<string, { light: StaticImageData; dark?: StaticImageData }> = {
  fused: { light: fusedLight, dark: fusedDark },
  kahel: { light: kahel },
  casacrumb: { light: casacrumb },
  brainbox: { light: brainbox },
};
const NO_SHOT: Record<string, { icon: SolarIconName; note: string }> = {
  store: { icon: "cart-large-2-bold-duotone", note: "In progress, preview soon" },
};

const LANG = { TypeScript: "#3178c6", JavaScript: "#d4b830", Python: "#3776ab" } as const;

function Demo({ r }: { r: Repo }) {
  const href = r.live ?? r.video;
  if (!href) {
    return (
      <span className="inline-flex h-9 items-center rounded-[10px] border border-dashed border-line-strong px-4 text-sm text-subtle">
        Demo soon
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary h-9 px-4"
      aria-label={r.live ? `${r.name} live demo` : `Watch the ${r.name} demo video`}
    >
      {r.live ? "Live demo" : "Watch demo"}
      <Icon name={r.live ? "arrow-right-up-linear" : "play-bold"} className="size-3.5" />
    </a>
  );
}

function Slide({ r }: { r: Repo }) {
  const shot = SHOTS[r.id];
  return (
    <article className="grid h-full content-start gap-5 p-4 sm:grid-cols-[1fr_1.1fr] sm:content-stretch sm:gap-6 sm:p-5">
      <div className="sm:self-center">
        <Thumb
          alt={shot ? `${r.name} screenshot` : ""}
          light={shot?.light}
          dark={shot?.dark}
          icon={NO_SHOT[r.id]?.icon ?? "code-square-bold-duotone"}
          note={NO_SHOT[r.id]?.note ?? "See the code on GitHub"}
          containOn={r.id === "kahel" ? "#120d0a" : undefined}
          className="aspect-[16/10] rounded-lg border"
        />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-semibold tracking-[-0.025em]">{r.name}</h3>
          {r.featured && <span className="mark text-xs font-medium">Featured</span>}
          {r.live && (
            <span className="ml-auto flex flex-none items-center gap-1.5 text-xs text-muted">
              <span className="dot" /> Live
            </span>
          )}
        </div>
        <p className="mt-1 flex items-center gap-2 text-xs text-subtle">
          <span className="size-2 flex-none rounded-full" style={{ background: LANG[r.language] }} aria-hidden="true" />
          {r.language} · {r.kind.replace(" · live", "")}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">{r.blurb}</p>
        <ul className="mb-5 mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {r.tech.map((t) => (
            <TechChip key={t} name={t} />
          ))}
        </ul>
        <div className="mt-auto flex items-center gap-4 text-sm font-medium">
          <Demo r={r} />
          <a
            href={`https://github.com/${r.repo}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-muted hover:text-fg"
            aria-label={`${r.name} source code on GitHub`}
          >
            Code <Icon name="arrow-right-up-linear" className="size-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export function Repos() {
  return (
    <Section
      id="projects"
      label="Projects"
      title="Things I've built on my own."
      sub="Public on GitHub. Try the demos, or read the code."
      action={
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
          <BrandIcon name="github" className="size-4 text-fg!" /> All repositories
        </a>
      }
    >
      <Carousel
        label="Personal projects"
        names={repos.map((r) => r.name)}
        icons={{
          prev: <Icon name="alt-arrow-left-linear" />,
          next: <Icon name="alt-arrow-right-linear" />,
        }}
      >
        {repos.map((r) => (
          <Slide key={r.id} r={r} />
        ))}
      </Carousel>
    </Section>
  );
}
