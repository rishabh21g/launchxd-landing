import { Heading } from "@/components/brand";
import { AGENTS } from "@/lib/agents";
import { RELEASED, today } from "@/lib/release";
import { SITE } from "@/lib/site";

export function Agents() {
  return (
    <section id="agents" className="gutter section">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <Heading title={`${RELEASED ? "Eleven" : "Eight"} agents, one crew`} line="They work together on a film. Or call one by name, in Claude Code, Codex or Cursor." className="lg:sticky lg:top-28 lg:self-start" />
        <ul>
          {today(AGENTS).map(({ name, skill, job }) => (
            <li key={skill} className="not-last:border-b">
              <a
                href={`${SITE.repo}/tree/main/skills/${skill}`}
                className="focus-ring -mx-3 grid gap-x-6 gap-y-1 rounded-lg px-3 py-4 transition-colors duration-(--motion-press) hover:bg-fill sm:grid-cols-[9rem_minmax(0,1fr)_auto] sm:items-baseline"
              >
                <span className="font-serif text-xl leading-6">{name}</span>
                <span className="text-sm text-muted-foreground">{job}</span>
                <code className="font-mono text-xs text-muted-foreground max-sm:hidden">/{skill}</code>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
