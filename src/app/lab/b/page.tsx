import { Bricolage_Grotesque } from "next/font/google";
import Link from "next/link";
import ExternalLink from "@/components/ExternalLink";
import { playAreas, portrait, profile, projects, roles, stats } from "@/lab/data";

const font = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  variable: "--font-b",
});

export const metadata = { title: "Lab B · Bento" };

/**
 * Direction B, "Bento". The whole home is one wall of tiles: work, builds,
 * numbers and photos side by side at equal weight, each a teaser that links to
 * its detail page. Navy and rose carry over from C as the two worlds.
 */

const NAVY = "#14286b";
const ROSE = "#e5487f";
const INK = "#121316";

const TILE = "relative overflow-hidden rounded-[1.75rem]";
const LABEL = "text-[11px] font-semibold tracking-[0.14em] uppercase";
const HOVER =
  "transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-20px_rgba(0,0,0,0.35)]";

const proj = (slug: string) => projects.find((p) => p.slug === slug) ?? projects[0];
const play = (slug: string) => playAreas.find((p) => p.slug === slug) ?? playAreas[0];
const stat = (label: string) => stats.find((s) => s.label === label)?.value ?? "—";

export default function LabB() {
  const [first, ...rest] = profile.name.split(" ");
  const now = roles[roles.length - 1];

  return (
    <div
      className={`${font.variable} min-h-screen bg-[#e9eaec] p-3 text-[#121316] [font-family:var(--font-b)] sm:p-4 lg:p-5`}
    >
      <style>{`
        @keyframes b-drift-a { 0%,100% { translate: 0 0 } 50% { translate: 22% 18% } }
        @keyframes b-drift-b { 0%,100% { translate: 0 0 } 50% { translate: -20% -14% } }
      `}</style>

      <main className="mx-auto grid max-w-[100rem] auto-rows-[9.5rem] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[11rem] lg:auto-rows-[8.25rem] lg:grid-cols-12 lg:gap-4">
        {/* Name. Two colours drift into each other behind it. */}
        <section
          className={`${TILE} col-span-2 row-span-3 flex flex-col justify-end p-6 text-white lg:col-[1/8] lg:row-[1/4] lg:p-9`}
          style={{ background: INK }}
        >
          <div aria-hidden="true" className="absolute inset-0 opacity-90 blur-[60px]">
            <div
              className="absolute -top-1/4 -left-[10%] h-[90%] w-[60%] rounded-full motion-safe:animate-[b-drift-a_14s_ease-in-out_infinite]"
              style={{ background: NAVY }}
            />
            <div
              className="absolute -right-[10%] -bottom-1/3 h-[90%] w-[60%] rounded-full mix-blend-screen motion-safe:animate-[b-drift-b_17s_ease-in-out_infinite]"
              style={{ background: ROSE }}
            />
          </div>
          <p className={`${LABEL} relative text-white/70`}>{profile.role}</p>
          <h1 className="relative mt-3 text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.84] font-[800] tracking-[-0.045em] [font-variation-settings:'wdth'_85]">
            {first}
            <br />
            {rest.join(" ")}
          </h1>
        </section>

        <figure
          className={`${TILE} col-span-1 row-span-2 bg-[#d8d6d2] lg:col-[8/11] lg:row-[1/5]`}
        >
          <img
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            fetchPriority="high"
            className="h-full w-full object-cover object-[50%_25%]"
          />
        </figure>

        <section
          className={`${TILE} col-span-1 row-span-1 flex flex-col justify-between bg-white p-5 lg:col-[11/13] lg:row-[1/3]`}
        >
          <p className={`${LABEL} flex items-center gap-2 text-[#5c6168]`}>
            <span className="h-2 w-2 rounded-full bg-[#22c55e]" />
            Now
          </p>
          <div>
            <p className="text-[clamp(1rem,1.5vw,1.375rem)] leading-tight font-[650] tracking-[-0.02em]">
              {now.title}
            </p>
            <p className="mt-1 text-sm text-[#5c6168]">
              National Reconnaissance Office
            </p>
          </div>
        </section>

        <section
          className={`${TILE} col-span-1 row-span-1 flex flex-col justify-between p-5 text-white lg:col-[11/13] lg:row-[3/5]`}
          style={{ background: ROSE }}
        >
          <p className={LABEL}>Based in</p>
          <p className="text-[clamp(2.25rem,3.6vw,3.5rem)] leading-[0.85] font-[800] tracking-[-0.04em]">
            Wash&shy;ington, DC
          </p>
        </section>

        <RouteTile />

        <a
          href={`mailto:${profile.links.email}`}
          className={`${TILE} ${HOVER} col-span-2 row-span-1 flex items-center justify-between gap-4 bg-white p-5 lg:col-[8/13] lg:row-[5/6] lg:px-7`}
        >
          <div className="min-w-0">
            <p className={`${LABEL} text-[#5c6168]`}>Say hi</p>
            <p className="mt-1 truncate text-[clamp(1.125rem,1.8vw,1.625rem)] font-[650] tracking-[-0.02em]">
              {profile.links.email}
            </p>
          </div>
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#121316] text-xl text-white">
            →
          </span>
        </a>

        {/* Builds, numbers and photos, interleaved so no world sits in its own block. */}
        <ProjectTile
          slug="venture-portfolio"
          className="col-span-2 row-span-2 lg:col-[1/7] lg:row-[6/9]"
        />
        <StatTile
          value={stat("Countries")}
          label="Countries visited"
          bg={NAVY}
          className="lg:col-[7/10] lg:row-[6/8]"
        />
        <PhotoTile
          slug="travel"
          className="col-span-1 row-span-2 lg:col-[10/13] lg:row-[6/9]"
        />
        <StatTile
          value={stat("Mile")}
          label="Mile"
          bg="#fff"
          dark
          className="lg:col-[7/10] lg:row-[8/9]"
        />

        <PhotoTile
          slug="running"
          className="col-span-1 row-span-2 lg:col-[1/4] lg:row-[9/12]"
        />
        <StatTile
          value={stat("Half marathon")}
          label="Half marathon"
          bg={ROSE}
          className="lg:col-[4/7] lg:row-[9/10]"
        />
        <StatTile
          value={stat("Marathon")}
          label="Marathon · Marine Corps"
          bg={INK}
          className="lg:col-[7/10] lg:row-[9/10]"
        />
        <ProjectTile
          slug="racing-drone"
          className="col-span-1 row-span-2 lg:col-[10/13] lg:row-[9/12]"
        />
        <ProjectTile
          slug="triathlon-training"
          className="col-span-2 row-span-2 lg:col-[4/10] lg:row-[10/12]"
        />

        <ProjectTile
          slug="blacksburg-road-coverage"
          className="col-span-2 row-span-2 lg:col-[1/6] lg:row-[12/15]"
        />
        <PhotoTile
          slug="triathlon"
          className="col-span-2 row-span-2 lg:col-[6/10] lg:row-[12/15]"
        />
        <StatTile
          value={stat("Olympic tri")}
          label="Olympic triathlon"
          bg="#fff"
          dark
          className="lg:col-[10/13] lg:row-[12/13]"
        />
        <ProjectTile
          slug="gaggia-classic-mods"
          className="col-span-2 row-span-2 lg:col-[10/13] lg:row-[13/15]"
        />

        <nav
          aria-label="Elsewhere"
          className={`${TILE} col-span-2 row-span-1 flex flex-wrap items-center justify-between gap-4 p-5 text-white lg:col-[1/13] lg:row-[15/16] lg:px-8`}
          style={{ background: INK }}
        >
          <p className="text-[clamp(1.25rem,2vw,1.75rem)] font-[700] tracking-[-0.02em]">
            Elsewhere
          </p>
          <ul className="flex gap-2">
            {(
              [
                ["GitHub", profile.links.github],
                ["LinkedIn", profile.links.linkedin],
                ["Strava", profile.links.strava],
              ] as const
            ).map(([label, href]) => (
              <li key={label}>
                <ExternalLink
                  href={href}
                  className="inline-flex h-11 items-center gap-1 rounded-full bg-white/10 px-5 text-sm font-[600] transition-colors hover:bg-white hover:text-[#121316]"
                >
                  {label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}

/** The career as a small two-lane line: defense on top, commercial below. */
function RouteTile() {
  const y = (track: string) => (track === "defense" ? 30 : 70);
  return (
    <section
      className={`${TILE} col-span-2 row-span-2 flex flex-col bg-white p-5 lg:col-[1/8] lg:row-[4/6] lg:p-7`}
    >
      <div className="flex items-baseline justify-between">
        <h2 className="text-[clamp(1.25rem,2vw,1.75rem)] font-[700] tracking-[-0.02em]">
          The route
        </h2>
        <p className={`${LABEL} flex gap-4`}>
          <span style={{ color: NAVY }}>● Defense</span>
          <span style={{ color: ROSE }}>● Commercial</span>
        </p>
      </div>
      <div className="relative mt-2 flex-1">
        <svg
          aria-hidden="true"
          viewBox="0 0 400 100"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <polyline
            points={roles.map((r, i) => `${i * 100 + 50},${y(r.track)}`).join(" ")}
            fill="none"
            stroke="#121316"
            strokeOpacity=".2"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol className="absolute inset-0 grid grid-cols-4">
          {roles.map((r) => (
            <li key={r.id} className="relative">
              <span
                className="absolute left-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ring-white"
                style={{
                  top: `${y(r.track)}%`,
                  background: r.track === "defense" ? NAVY : ROSE,
                }}
              />
              <div
                className={`absolute inset-x-0 px-1 text-center ${r.track === "defense" ? "bottom-[78%]" : "top-[82%]"}`}
              >
                <p className="truncate text-[13px] font-[700] sm:text-[15px]">
                  {r.org === "National Reconnaissance Office" ? "NRO" : r.org}
                </p>
                <p className="hidden truncate text-[12px] text-[#5c6168] sm:block">
                  {r.period}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function StatTile({
  value,
  label,
  bg,
  dark = false,
  className,
}: {
  value: string;
  label: string;
  bg: string;
  dark?: boolean;
  className: string;
}) {
  return (
    <section
      className={`${TILE} col-span-1 row-span-1 flex flex-col justify-between p-5 ${dark ? "text-[#121316]" : "text-white"} ${className}`}
      style={{ background: bg }}
    >
      <p className={`${LABEL} ${dark ? "text-[#5c6168]" : "opacity-75"}`}>{label}</p>
      <p className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.9] font-[800] tracking-[-0.015em] tabular-nums [font-variation-settings:'wdth'_80]">
        {value}
      </p>
    </section>
  );
}

function ProjectTile({ slug, className }: { slug: string; className: string }) {
  const p = proj(slug);
  const shot = p.links?.length;
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`${TILE} ${HOVER} group block bg-[#d8d6d2] ${className}`}
    >
      {p.cover.src && (
        <img
          src={p.cover.src}
          alt={p.cover.alt}
          loading="lazy"
          style={{ objectPosition: p.cover.position ?? (shot ? "top" : "center") }}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      )}
      <div className="absolute inset-x-2 bottom-2 flex items-end justify-between gap-3 rounded-[1.25rem] bg-white/90 px-4 py-3 backdrop-blur-md">
        <div className="min-w-0">
          <p className="truncate text-[15px] font-[700] tracking-[-0.01em]">
            {p.title}
          </p>
          <p className="hidden truncate text-[13px] text-[#5c6168] sm:block">
            {p.blurb}
          </p>
        </div>
        <span className="shrink-0 text-[12px] text-[#5c6168] tabular-nums">
          {p.year}
        </span>
      </div>
    </Link>
  );
}

function PhotoTile({ slug, className }: { slug: string; className: string }) {
  const a = play(slug);
  const img = a.gallery[0];
  return (
    <Link
      href={`/play/${a.slug}`}
      className={`${TILE} ${HOVER} group block bg-[#d8d6d2] ${className}`}
    >
      {img?.src && (
        <img
          src={img.src}
          alt={img.alt}
          loading="lazy"
          style={{ objectPosition: img.position }}
          className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className={`${LABEL} opacity-80`}>{a.heading}</p>
        <p className="mt-1 text-[clamp(1.5rem,2.4vw,2.25rem)] leading-none font-[750] tracking-[-0.03em]">
          {a.title}
        </p>
      </div>
    </Link>
  );
}
