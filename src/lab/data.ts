/**
 * Everything the /lab experiments read, pulled from the real data files so no
 * direction invents a number.
 */
import { bestTime, running, triathlon } from "@/data/athletics";
import { roles, trackLabel } from "@/data/experience";
import { playAreas } from "@/data/play";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { countries } from "@/data/travel";

export { playAreas, profile, projects, roles, trackLabel };

export const portrait = "/images/portrait/profile_pic.jpg";

export const stats = [
  { value: String(countries.length), label: "Countries" },
  { value: bestTime(running, "Marathon"), label: "Marathon" },
  { value: bestTime(running, "Half marathon"), label: "Half marathon" },
  { value: bestTime(triathlon, "Olympic"), label: "Olympic tri" },
  { value: bestTime(running, "Mile"), label: "Mile" },
];

/** First year of each period, for big numerals. */
export const roleYear = (period: string) => period.match(/\d{4}/)?.[0] ?? "";
