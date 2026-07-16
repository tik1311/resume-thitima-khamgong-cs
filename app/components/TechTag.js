import {
  SiPython,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiPrisma,
  SiSupabase,
  SiPostgresql,
  SiTailwindcss,
  SiRadixui,
  SiHuggingface,
} from "react-icons/si";
import { LuDatabase } from "react-icons/lu";

// Ordered keyword → brand-logo lookup. First match wins, so more specific
// keys (e.g. "postgres") must come before broader ones (e.g. "sql").
const BRAND_ICONS = [
  ["next", SiNextdotjs],
  ["react", SiReact],
  ["typescript", SiTypescript],
  ["javascript", SiJavascript],
  ["python", SiPython],
  ["prisma", SiPrisma],
  ["supabase", SiSupabase],
  ["postgres", SiPostgresql],
  ["tailwind", SiTailwindcss],
  ["radix", SiRadixui],
  ["hugging", SiHuggingface],
  ["sql", LuDatabase],
];

export function techIcon(label) {
  const lower = label.toLowerCase();
  const found = BRAND_ICONS.find(([key]) => lower.includes(key));
  return found ? found[1] : null;
}

export default function TechTag({ label }) {
  const Icon = techIcon(label);
  return (
    <span className="tag">
      {Icon && <Icon className="tag-ico" aria-hidden="true" />}
      {label}
    </span>
  );
}
