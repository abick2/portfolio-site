import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Link from "next/link";
import ExternalLink from "@/components/ExternalLink";
import {
  playAreas,
  portrait,
  profile,
  projects,
  roles,
  stats,
  trackLabel,
} from "@/lab/data";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-a-display" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-a-mono" });

export const metadata = { title: "Lab A · Field Log" };

/**
 * Direction A, "Field Log". Dark, cartographic, data-forward: the career, the
 * runs and the trips are all routes, so the page reads like a survey map with
 * one signal colour.
 */
export default function LabA() {
  return (
    <div
      className={`${grotesk.variable} ${mono.variable} min-h-screen bg-[#0d0f0e] text-[#e9e7e1] [font-family:var(--font-a-display)] selection:bg-[#ff5b1f] selection:text-[#0d0f0e]`}
    >
      <Header />
      <Hero />
      <Route />
      <Builds />
      <OffDuty />
      <Contact />
    </div>
  );
}

const MONO = "[font-family:var(--font-a-mono)]";
const PAD = "px-4 sm:px-8 lg:px-12";

function Header() {
  return (
    <header
      className={`${MONO} ${PAD} flex h-14 items-center justify-between border-b border-white/10 text-[11px] tracking-[0.12em] uppercase`}
    >
      <span>AB / Field log</span>
      <span className="hidden text-[#8b8f8a] md:block">38.9072° N · 77.0369° W</span>
      <nav className="flex gap-5 text-[#8b8f8a]">
        <a href="#route" className="hover:text-[#e9e7e1]">
          Route
        </a>
        <a href="#builds" className="hover:text-[#e9e7e1]">
          Builds
        </a>
        <a href="#off-duty" className="hover:text-[#e9e7e1]">
          Off duty
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section className={`relative overflow-hidden ${PAD} pt-16 pb-10 lg:pt-24`}>
      <Contours className="pointer-events-none absolute inset-0 h-full w-full" />

      <div className="relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <h1 className="text-[clamp(3.5rem,13vw,12.5rem)] leading-[0.82] font-bold tracking-[-0.055em] uppercase lg:col-span-9">
          {first}
          <br />
          <span className="text-[#ff5b1f]">{rest.join(" ")}</span>
        </h1>

        <figure className="relative w-40 sm:w-52 lg:col-span-3 lg:ml-auto lg:w-full lg:max-w-64">
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            className="aspect-[4/5] w-full object-cover grayscale contrast-125"
          />
          <Ticks />
          <figcaption
            className={`${MONO} mt-2 text-[10px] tracking-[0.12em] text-[#8b8f8a] uppercase`}
          >
            Fig. 01 — Subject
          </figcaption>
        </figure>
      </div>

      <dl
        className={`${MONO} relative mt-14 grid grid-cols-2 border-t border-white/15 text-[11px] uppercase md:grid-cols-4`}
      >
        {[
          ["Base", "Washington, DC"],
          ["Now", `${roles[roles.length - 1].title}, NRO`],
          ["Range", "Defense ⇄ Commercial"],
          ["Discipline", "Engineering & strategy"],
        ].map(([k, v]) => (
          <div key={k} className="border-b border-white/15 py-4 pr-4 md:border-b-0">
            <dt className="tracking-[0.12em] text-[#8b8f8a]">{k}</dt>
            <dd className="mt-1.5 text-[13px] tracking-normal normal-case">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Corner registration ticks over the portrait. */
function Ticks() {
  const t = "absolute h-3 w-3 border-[#ff5b1f]";
  return (
    <>
      <span className={`${t} -top-1.5 -left-1.5 border-t border-l`} />
      <span className={`${t} -top-1.5 -right-1.5 border-t border-r`} />
      <span className={`${t} bottom-4 -left-1.5 border-b border-l`} />
      <span className={`${t} -right-1.5 bottom-4 border-r border-b`} />
    </>
  );
}

function SectionHead({ n, title, note }: { n: string; title: string; note?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-white/15 pt-4">
      <h2 className="flex items-baseline gap-4 text-[clamp(1.75rem,4vw,3.25rem)] font-medium tracking-[-0.03em]">
        <span className={`${MONO} text-[13px] text-[#ff5b1f]`}>{n}</span>
        {title}
      </h2>
      {note && (
        <span
          className={`${MONO} hidden text-[11px] tracking-[0.12em] text-[#8b8f8a] uppercase sm:block`}
        >
          {note}
        </span>
      )}
    </div>
  );
}

const ROW = 112;

function Route() {
  // Lane x positions inside the 64px route gutter.
  const x = (track: string) => (track === "defense" ? 14 : 50);
  return (
    <section id="route" className={`${PAD} py-20 lg:py-28`}>
      <SectionHead n="01" title="Route" note="Order of travel, not of importance" />

      <div
        className={`${MONO} mt-10 flex gap-6 pl-16 text-[10px] tracking-[0.12em] uppercase`}
      >
        <span className="text-[#8b8f8a]">◼ {trackLabel.defense}</span>
        <span className="text-[#ff5b1f]">◼ {trackLabel.commercial}</span>
      </div>

      <ol className="relative mt-6">
        <svg
          aria-hidden="true"
          className="absolute top-0 left-0"
          width="64"
          height={ROW * roles.length}
        >
          <line x1="14" x2="14" y1="0" y2="100%" stroke="white" strokeOpacity=".08" />
          <line x1="50" x2="50" y1="0" y2="100%" stroke="white" strokeOpacity=".08" />
          {roles.slice(1).map((r, i) => {
            const prev = roles[i];
            return (
              <path
                key={r.id}
                d={`M${x(prev.track)} ${i * ROW + ROW / 2} C ${x(prev.track)} ${(i + 1) * ROW}, ${x(r.track)} ${i * ROW + ROW / 2}, ${x(r.track)} ${(i + 1) * ROW + ROW / 2}`}
                fill="none"
                stroke="#e9e7e1"
                strokeWidth="1.5"
                strokeDasharray={prev.track === r.track ? undefined : "3 4"}
              />
            );
          })}
          {roles.map((r, i) => (
            <rect
              key={r.id}
              x={x(r.track) - 5}
              y={i * ROW + ROW / 2 - 5}
              width="10"
              height="10"
              fill={r.track === "defense" ? "#e9e7e1" : "#ff5b1f"}
            />
          ))}
        </svg>

        {roles.map((r, i) => (
          <li
            key={r.id}
            style={{ height: ROW }}
            className="grid grid-cols-[64px_1fr] items-center gap-x-6 border-b border-white/10 md:grid-cols-[64px_3rem_1fr_1fr_12rem]"
          >
            <span />
            <span className={`${MONO} hidden text-[11px] text-[#8b8f8a] md:block`}>
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[clamp(1.125rem,2.2vw,1.75rem)] font-medium tracking-[-0.02em]">
                {r.org}
              </p>
              <p className="mt-0.5 text-sm text-[#8b8f8a] md:hidden">
                {r.title} · {r.period}
              </p>
            </div>
            <p className="hidden text-[15px] text-[#c9c7c0] md:block">{r.title}</p>
            <p
              className={`${MONO} hidden text-right text-[12px] text-[#8b8f8a] md:block`}
            >
              {r.period}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Builds() {
  return (
    <section id="builds" className={`${PAD} pb-20 lg:pb-28`}>
      <SectionHead n="02" title="Builds" note={`${projects.length} entries`} />
      <ul className="mt-8">
        {projects.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="group grid grid-cols-[1fr_6rem] items-center gap-x-6 gap-y-2 border-b border-white/10 py-6 transition-colors hover:bg-white/[0.03] sm:grid-cols-[3rem_1fr_8rem] lg:grid-cols-[3rem_1.2fr_1fr_14rem]"
            >
              <span className={`${MONO} hidden text-[11px] text-[#8b8f8a] sm:block`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="text-[clamp(1.375rem,3vw,2.5rem)] font-medium tracking-[-0.03em] transition-colors group-hover:text-[#ff5b1f]">
                  {p.title}
                </p>
                <p className="mt-1 text-[15px] text-[#8b8f8a] lg:hidden">{p.blurb}</p>
              </div>
              <div className="hidden lg:block">
                <p className="text-[15px] text-[#c9c7c0]">{p.blurb}</p>
                <p
                  className={`${MONO} mt-2 text-[10px] tracking-[0.1em] text-[#8b8f8a] uppercase`}
                >
                  {p.tags.join(" / ")} · {p.year}
                </p>
              </div>
              <div className="aspect-[4/3] overflow-hidden bg-white/5">
                {p.cover.src && (
                  <img
                    src={p.cover.src}
                    alt=""
                    loading="lazy"
                    style={{ objectPosition: p.cover.position ?? "top" }}
                    className="h-full w-full object-cover opacity-70 grayscale transition duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:grayscale-0"
                  />
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OffDuty() {
  return (
    <section id="off-duty" className={`${PAD} pb-20 lg:pb-28`}>
      <SectionHead n="03" title="Off duty" note="Splits on file" />
      <p className="mt-8 max-w-[38ch] text-[clamp(1.125rem,1.6vw,1.375rem)] leading-snug text-[#c9c7c0]">
        {profile.about[0]}
      </p>

      <dl className="mt-12 grid grid-cols-2 border-t border-l border-white/15 sm:grid-cols-3 lg:grid-cols-5">
        {stats.map((s) => (
          <div key={s.label} className="border-r border-b border-white/15 p-4 lg:p-6">
            <dt
              className={`${MONO} text-[10px] tracking-[0.12em] text-[#8b8f8a] uppercase`}
            >
              {s.label}
            </dt>
            <dd
              className={`${MONO} mt-3 text-[clamp(1.5rem,3vw,2.5rem)] font-medium tracking-[-0.04em] tabular-nums`}
            >
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {playAreas.map((a) => (
          <Link key={a.slug} href={`/play/${a.slug}`} className="group">
            <div className="relative aspect-[3/4] overflow-hidden bg-white/5">
              {a.gallery[0]?.src && (
                <img
                  src={a.gallery[0].src}
                  alt={a.gallery[0].alt}
                  loading="lazy"
                  style={{ objectPosition: a.gallery[0].position }}
                  className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                />
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20">
                <p
                  className={`${MONO} text-[10px] tracking-[0.12em] text-[#ff5b1f] uppercase`}
                >
                  {a.heading}
                </p>
                <p className="mt-1 flex items-baseline justify-between text-2xl font-medium tracking-[-0.02em]">
                  {a.title}
                  <span className={`${MONO} text-lg tabular-nums`}>
                    {a.evidence.value}
                  </span>
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className={`${PAD} border-t border-white/15 pt-16 pb-10`}>
      <p className={`${MONO} text-[11px] tracking-[0.12em] text-[#8b8f8a] uppercase`}>
        04 — Transmit
      </p>
      <a
        href={`mailto:${profile.links.email}`}
        className="mt-4 block text-[clamp(1.5rem,5.5vw,5rem)] font-medium tracking-[-0.04em] break-all decoration-[#ff5b1f] decoration-2 underline-offset-[0.15em] hover:underline"
      >
        {profile.links.email}
      </a>
      <div
        className={`${MONO} mt-12 flex flex-wrap gap-6 text-[11px] tracking-[0.12em] text-[#8b8f8a] uppercase`}
      >
        <ExternalLink href={profile.links.github} className="hover:text-[#e9e7e1]">
          GitHub
        </ExternalLink>
        <ExternalLink href={profile.links.linkedin} className="hover:text-[#e9e7e1]">
          LinkedIn
        </ExternalLink>
        <ExternalLink href={profile.links.strava} className="hover:text-[#e9e7e1]">
          Strava
        </ExternalLink>
      </div>
    </footer>
  );
}

/** Procedural topo lines: a few irregular peaks, each ringed by contours. */
function Contours({ className }: { className?: string }) {
  const peaks = [
    { cx: 1180, cy: 160, rings: 14, step: 26, seed: 0.4 },
    { cx: 260, cy: 620, rings: 10, step: 30, seed: 2.1 },
    { cx: 820, cy: 760, rings: 8, step: 34, seed: 4.7 },
  ];
  const ring = (cx: number, cy: number, r: number, s: number, k: number) => {
    const pts: string[] = [];
    for (let i = 0; i <= 96; i++) {
      const t = (i / 96) * Math.PI * 2;
      const rr =
        r *
        (1 +
          0.14 * Math.sin(3 * t + s + k * 0.22) +
          0.07 * Math.sin(5 * t + s * 2 - k * 0.15));
      pts.push(
        `${(cx + rr * Math.cos(t)).toFixed(1)},${(cy + rr * 0.72 * Math.sin(t)).toFixed(1)}`,
      );
    }
    return `M${pts.join("L")}Z`;
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      {peaks.map((p) =>
        Array.from({ length: p.rings }, (_, k) => (
          <path
            key={`${p.cx}-${k}`}
            d={ring(p.cx, p.cy, 18 + k * p.step, p.seed, k)}
            fill="none"
            stroke={k % 5 === 4 ? "#ff5b1f" : "#e9e7e1"}
            strokeOpacity={k % 5 === 4 ? 0.35 : 0.07}
            strokeWidth="1"
          />
        )),
      )}
    </svg>
  );
}
