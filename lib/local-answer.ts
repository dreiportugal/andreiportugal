import { education, profile, projects, repos, security, techGroups } from "./resume";

// Offline fallback used when no AI key is configured or the provider fails.
// Matches the question to a resume topic and answers from the structured data.
// General questions need the AI model, so they get an honest "unavailable" reply.

const project = (id: string) => projects.find((p) => p.id === id)!;
const bullets = (items: string[]) => items.map((i) => `- ${i}`).join("\n");

const work = (id: string) => {
  const p = project(id);
  return `${p.title} (${p.role}, ${p.period}):\n${bullets(p.highlights)}`;
};

const repo = (id: string) => {
  const r = repos.find((x) => x.id === id)!;
  const links = [r.live && `Live demo: ${r.live}`, `Code: https://github.com/${r.repo}`].filter(Boolean);
  return [`${r.name}: ${r.blurb}`, bullets(r.points), `Tech: ${r.tech.join(", ")}`, ...links]
    .filter(Boolean)
    .join("\n");
};

type Topic = { keys: RegExp; answer: () => string };

// Names that can only mean one of Andrei's projects.
const named: Topic[] = [
  { keys: /\bfused\b|train of thoughts/, answer: () => repo("fused") },
  { keys: /\bkahel\b/, answer: () => repo("kahel") },
  { keys: /casa ?crumb/, answer: () => repo("casacrumb") },
  { keys: /brain ?box|\babout review\b|\breview (app|site|project|library)/, answer: () => repo("review") },
  { keys: /store management|\bpos (app|system|terminal)/, answer: () => repo("store") },
  { keys: /inventory (system|project)/, answer: () => work("inventory") },
  { keys: /awareness (reporting|platform)|reporting platform/, answer: () => work("awareness") },
  { keys: /monitoring system/, answer: () => work("monitoring") },
];

// Everyday words, only trusted when the question is clearly about Andrei.
const topics: Topic[] = [
  {
    keys: /hobb|interest|dota|\bgam(e|es|ing)\b|basketball|music|free time|outside work|for fun/,
    answer: () =>
      `Outside of work Andrei plays computer games (especially Dota 2), plays basketball and listens to music.
On the tech side he is into automation and digging deeper into how AI will evolve in the future.`,
  },
  { keys: /inventory|stock|forecast/, answer: () => work("inventory") },
  { keys: /awareness|insider|survey|encrypt/, answer: () => work("awareness") },
  { keys: /monitoring|\bmaps?\b|leaflet|livewire|threat/, answer: () => work("monitoring") },
  {
    keys: /\bai\b|llm|ollama|\brag\b|vector|assistant|machine learning/,
    answer: () =>
      `Andrei builds AI features on self-hosted Ollama models:\n- Fused: his own private, offline AI tutor for Windows that answers from your files and checks your English.\n- Inventory system: keyword + pgvector search with links to source records.\n- Monitoring system: similarity search limited to records each user may see, with citation checks and prompt logging.`,
  },
  {
    keys: /secur|\bauth|\botp\b|sign.?in|rbac|rate limit/,
    answer: () =>
      `Security is a recurring theme in Andrei's work:\n${bullets([
        ...security,
        "AES-256-GCM encryption and SHA-256 integrity checks for sensitive reports",
        "PostgreSQL row-level security per office, strict Content Security Policy",
      ])}`,
  },
  {
    keys: /project|portfolio|built|build|made|demo/,
    answer: () =>
      `Personal projects:\n${bullets(repos.map((r) => `${r.name} (${r.kind})`))}\nAt work:\n${bullets(
        projects.map((p) => `${p.title} (${p.role})`),
      )}`,
  },
  {
    keys: /stack|skill|tech|language|framework|tools?\b|\buse|know/,
    answer: () =>
      `Andrei mainly works with React, Next.js, TypeScript, Node.js and PostgreSQL.\n${techGroups
        .map((g) => `- ${g.label}: ${g.items.map((i) => i.name).join(", ")}`)
        .join("\n")}`,
  },
  {
    keys: /educat|school|degree|universit|college|study|studied|graduat/,
    answer: () => `${education.degree} — ${education.school}, ${education.years}.`,
  },
  {
    keys: /contact|email|hire|reach|linkedin|github/,
    answer: () =>
      `You can reach Andrei at ${profile.email}. GitHub: ${profile.github} · LinkedIn: ${profile.linkedin}.`,
  },
  {
    keys: /experience|work|job|year|who|about|summary|background|resume/,
    answer: () =>
      `${profile.summary} ${profile.focus}\nAt work he has built:\n${bullets(
        projects.map((p) => `${p.role}, ${p.title}`),
      )}`,
  },
];

const ABOUT_ANDREI = /\b(andrei|ronald|portugal|he|his|him|your|resume|portfolio)\b|\b(do|did|have|are) you\b/;

export function localAnswer(question: string): string {
  const q = question.toLowerCase().trim();
  const aboutAndrei = ABOUT_ANDREI.test(q) || q.split(/\s+/).length <= 2;
  const hit = named.find((t) => t.keys.test(q)) ?? (aboutAndrei ? topics.find((t) => t.keys.test(q)) : undefined);
  return hit
    ? hit.answer()
    : "I can't answer general questions right now because the AI model is unavailable. I can still tell you about Andrei's projects, stack and experience.";
}
