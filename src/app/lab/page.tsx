import Link from "next/link";

export const metadata = { title: "Lab" };

const directions = [
  {
    href: "/lab/a",
    name: "A · Field Log",
    note: "Dark, cartographic, data-forward. One signal orange.",
  },
  {
    href: "/lab/b",
    name: "B · Bento",
    note: "One wall of tiles: work, builds, numbers and photos at equal weight.",
  },
  {
    href: "/lab/c",
    name: "C · Two Worlds",
    note: "Poster colour blocking. Navy meets rose, loud numerals.",
  },
];

/** Index of the design experiments on this branch. */
export default function Lab() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="t-section">Design lab</h1>
      <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
        {directions.map((d) => (
          <li key={d.href}>
            <Link href={d.href} className="block py-5 hover:underline">
              <span className="t-title block">{d.name}</span>
              <span className="t-small">{d.note}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/" className="block py-5 hover:underline">
            <span className="t-title block">Current site</span>
            <span className="t-small">The gallery hang, for comparison.</span>
          </Link>
        </li>
      </ul>
    </div>
  );
}
