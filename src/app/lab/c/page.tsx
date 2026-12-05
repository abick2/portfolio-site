import { Big_Shoulders, Inter_Tight } from "next/font/google";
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

const poster = Big_Shoulders({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-c-poster",
});
const body = Inter_Tight({ subsets: ["latin"], variable: "--font-c-body" });

export const metadata = { title: "Lab C · Two Worlds" };

/**
 * Direction C, "Two Worlds". Poster-loud colour blocking: navy is defense,
 * rose is commercial, and the page is built from the two meeting. The thesis
 * is the layout, never a sentence.
 */
export default function LabC() {
  return (
    <div
      className={`${poster.variable} ${body.variable} min-h-screen overflow-x-clip bg-[#0b0b0f] text-white [font-family:var(--font-c-body)]`}
    >
      <Hero />
      <Route />
      <Numbers />
      <Builds />
      <Play />
      <Outro />
    </div>
  );
}

const POSTER =
  "[font-family:var(--font-c-poster)] font-[900] uppercase leading-[0.82] tracking-[-0.01em]";
const NAVY = "#14286b";
const ROSE = "#e5487f";
const VIOLET = "#7a3ff0";
const PAD = "px-4 sm:px-8 lg:px-12";
const TAG = "text-[11px] font-semibold tracking-[0.18em] uppercase";

function Hero() {
  const [first, ...rest] = profile.name.split(" ");
  return (
    <section className="relative grid min-h-[100svh] grid-rows-[auto_1fr_auto] overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 grid grid-cols-2">
        <div style={{ background: NAVY }} />
        <div style={{ background: ROSE }} />
      </div>

      <div className={`${PAD} ${TAG} relative flex justify-between pt-6`}>
        <span>{trackLabel.defense}</span>
        <span className="text-right">{trackLabel.commercial}</span>
      </div>

      <div className="relative flex items-center justify-center py-10">
        <img
          src={portrait}
          alt={`Portrait of ${profile.name}`}
          fetchPriority="high"
          className="h-[min(56svh,34rem)] w-auto rounded-full object-cover [aspect-ratio:3/4] ring-[10px] ring-[#0b0b0f]"
        />
      </div>

      <h1
        className={`${POSTER} relative px-2 pb-4 text-center text-[clamp(4rem,19.5vw,22rem)] mix-blend-difference sm:px-4`}
      >
        {first} <span className="block sm:inline">{rest.join(" ")}</span>
      </h1>
    </section>
  );
}

function Route() {
  return (
    <section className="relative">
      <div className={`${PAD} flex items-end justify-between pt-20 pb-8`}>
        <h2 className={`${POSTER} text-[clamp(3rem,9vw,8rem)]`}>The route</h2>
        <p className={`${TAG} hidden max-w-[22ch] text-right text-white/60 sm:block`}>
          In the order taken. Navy is defense, rose is commercial.
        </p>
      </div>

      {/* Desktop: two bands, the route zig-zags between them. */}
      <div className="relative hidden lg:block">
        <div className="grid grid-rows-2">
          <div className="h-56" style={{ background: NAVY }} />
          <div className="h-56" style={{ background: ROSE }} />
        </div>
        <svg
          aria-hidden="true"
          viewBox={`0 0 ${roles.length * 100} 448`}
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <polyline
            points={roles.map((r, i) => `${i * 100 + 50},${laneY(r.track)}`).join(" ")}
            fill="none"
            stroke="white"
            strokeWidth="6"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <ol
          className="absolute inset-0 grid"
          style={{ gridTemplateColumns: `repeat(${roles.length}, 1fr)` }}
        >
          {roles.map((r) => (
            <li key={r.id} className="relative">
              <span
                className="absolute left-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 bg-white"
                style={{ top: laneY(r.track), boxShadow: `0 0 0 6px ${VIOLET}` }}
              />
              <div
                className={`absolute inset-x-0 flex justify-center px-4 text-center ${r.track === "defense" ? "top-6" : "bottom-6"}`}
              >
                <Stop r={r} />
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Below lg: a stack of colour slabs. */}
      <ol className="lg:hidden">
        {roles.map((r) => (
          <li
            key={r.id}
            className={`${PAD} py-8`}
            style={{ background: r.track === "defense" ? NAVY : ROSE }}
          >
            <Stop r={r} left />
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Markers sit near the seam so the line never crosses a label: text lives in the outer half of each band. */
const laneY = (track: string) => (track === "defense" ? 176 : 272);

function Stop({ r, left = false }: { r: (typeof roles)[number]; left?: boolean }) {
  return (
    <div className={left ? "" : "max-w-[18rem]"}>
      <p className={`${TAG} text-white/70`}>{r.period}</p>
      <p className={`${POSTER} mt-1 text-[clamp(2rem,3.2vw,3rem)]`}>
        {r.org === "National Reconnaissance Office" ? "NRO" : r.org}
      </p>
      <p className="mt-1 text-[15px] font-medium">{r.title}</p>
    </div>
  );
}

function Numbers() {
  return (
    <section className={`${PAD} py-24`}>
      <h2 className={`${TAG} text-white/60`}>Outside the office</h2>
      <dl className="mt-6 grid grid-cols-1 gap-x-10 gap-y-4 sm:grid-cols-2">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className="flex items-end justify-between gap-4 border-b-2 border-white/15 pb-2"
          >
            <dd
              className={`${POSTER} text-[clamp(4.5rem,11vw,10rem)] tabular-nums`}
              style={{ color: [ROSE, "white", "#9db0ff", "white", ROSE][i] }}
            >
              {s.value}
            </dd>
            <dt className={`${TAG} pb-3 text-right text-white/70`}>{s.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Builds() {
  const fills = [NAVY, ROSE, VIOLET, "#f2efe8", NAVY];
  return (
    <section>
      <h2 className={`${PAD} ${POSTER} pb-8 text-[clamp(3rem,9vw,8rem)]`}>Built</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => {
          const light = fills[i] === "#f2efe8";
          return (
            <li key={p.slug} className={i === 0 ? "lg:col-span-2" : ""}>
              <Link
                href={`/projects/${p.slug}`}
                className={`group flex h-full flex-col p-6 lg:p-8 ${light ? "text-[#0b0b0f]" : ""}`}
                style={{ background: fills[i] }}
              >
                <div className="flex items-baseline justify-between">
                  <span className={`${TAG} opacity-70`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`${TAG} opacity-70`}>{p.year}</span>
                </div>
                <p className={`${POSTER} mt-4 text-[clamp(2.5rem,4.5vw,4.5rem)]`}>
                  {p.title}
                </p>
                <p className="mt-2 max-w-[38ch] text-[15px] opacity-85">{p.blurb}</p>
                <div className="mt-6 overflow-hidden rounded-xl bg-black/20">
                  {p.cover.src && (
                    <img
                      src={p.cover.src}
                      alt={p.cover.alt}
                      loading="lazy"
                      style={{ objectPosition: p.cover.position ?? "top" }}
                      className={`w-full object-cover transition duration-500 group-hover:scale-[1.04] ${i === 0 ? "aspect-[16/8]" : "aspect-[4/3]"}`}
                    />
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function Play() {
  return (
    <section className="pt-24">
      <h2 className={`${PAD} ${POSTER} pb-8 text-[clamp(3rem,9vw,8rem)]`}>Play</h2>
      <p className={`${PAD} -mt-4 max-w-[46ch] pb-10 text-lg text-white/75`}>
        {profile.about[0]}
      </p>
      <ul className="grid md:grid-cols-3">
        {playAreas.map((a) => (
          <li key={a.slug}>
            <Link
              href={`/play/${a.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden md:aspect-[2/3]"
            >
              {a.gallery[0]?.src && (
                <img
                  src={a.gallery[0].src}
                  alt={a.gallery[0].alt}
                  loading="lazy"
                  style={{ objectPosition: a.gallery[0].position }}
                  className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className={`${POSTER} text-[clamp(3.5rem,6vw,6rem)]`}>{a.title}</p>
                <p className="mt-2 flex items-baseline justify-between text-[15px]">
                  <span className="text-white/75">{a.heading}</span>
                  <span className="font-semibold tabular-nums" style={{ color: ROSE }}>
                    {a.evidence.value}
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Outro() {
  return (
    <footer className="grid md:grid-cols-2">
      <a
        href={`mailto:${profile.links.email}`}
        className={`${PAD} group block py-16`}
        style={{ background: ROSE }}
      >
        <p
          className={`${POSTER} text-[clamp(4rem,12vw,11rem)] transition-transform group-hover:translate-x-2`}
        >
          Say hi →
        </p>
        <p className="mt-4 text-lg font-medium break-all">{profile.links.email}</p>
      </a>
      <div
        className={`${PAD} flex flex-col justify-end gap-3 py-16`}
        style={{ background: NAVY }}
      >
        {(
          [
            ["GitHub", profile.links.github],
            ["LinkedIn", profile.links.linkedin],
            ["Strava", profile.links.strava],
          ] as const
        ).map(([label, href]) => (
          <ExternalLink
            key={label}
            href={href}
            className={`${POSTER} text-[clamp(2.5rem,5vw,4.5rem)] hover:text-[#ff9cc0]`}
          >
            {label}
          </ExternalLink>
        ))}
      </div>
    </footer>
  );
}
