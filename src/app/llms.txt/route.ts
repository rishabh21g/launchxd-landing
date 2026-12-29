import { CHECKED, COMPARISONS } from "@/lib/compare";
import { COMING, FEATURES, GROUPS } from "@/lib/features";
import { GUIDES } from "@/lib/guides";
import { BUYING, FREE, LICENCE, OWN_PLAN, PLANS, PRO } from "@/lib/pricing";
import { QUESTIONS } from "@/lib/questions";
import { RELEASED } from "@/lib/release";
import { SITE } from "@/lib/site";

/** The site in plain text, for AI assistants (llmstxt.org). */
export function GET() {
  const features = GROUPS.map(({ id, name }) => {
    const list = FEATURES.filter(({ group }) => group === id).map((f) => `- [${f.name}](${SITE.url}/features/${f.slug}): ${[f.line, ...f.points, f.note].filter(Boolean).join(" ")}`);
    return `## ${name}\n\n${list.join("\n")}`;
  });
  const guides = GUIDES.map((g) => `- [${g.name}](${SITE.url}/guides/${g.slug}): ${g.answer}`).join("\n");
  const comparisons = COMPARISONS.map(({ name, products, rows }) => {
    const row = (cells: readonly string[]) => `| ${cells.join(" | ")} |`;
    const table = [row(["", ...products.map((p) => p.name)]), row(["---", ...products.map(() => "---")]), ...rows.map((r) => row([r.about, ...r.cells]))];
    return `## Compared with other ${name.toLowerCase()} (${CHECKED})\n\n${table.join("\n")}\n\n${products.map((p) => `- Pick ${p.name} when: ${p.pick}`).join("\n")}`;
  });
  const text = [
    `# ${SITE.name}`,
    `> ${SITE.description}`,
    `Start it with \`${SITE.command}\`. It ${RELEASED ? "" : "is free, open source (MIT) and "}needs Node.js 22 or later, FFmpeg and Claude Code, signed in. On a Mac, \`${SITE.macCommand}\` installs it as an app.`,
    ...(RELEASED ? [`## Pricing\n\n- Free, $${FREE.price}: ${FREE.has.join("; ")}.\n- Pro: ${PRO.join("; ")}.\n${PLANS.map(({ name, price, per, note }) => `- Pro, ${name.toLowerCase()}: $${price} ${per}${note ? `, ${note}` : ""}.`).join("\n")}\n\n${BUYING} ${OWN_PLAN}\n\n${LICENCE}`] : []),
    ...features,
    `## Guides\n\n${guides}`,
    ...(COMING.length ? [`## Coming in the next version, not available yet\n\n${COMING.map((f) => `- ${f.name}: ${f.line}`).join("\n")}`] : []),
    ...comparisons,
    `## Questions\n\n${QUESTIONS.map(({ ask, tell }) => `### ${ask}\n\n${tell}`).join("\n\n")}`,
    `## Links\n\n- [${RELEASED ? "Source code of the agents, and of versions up to 0.15.0" : "Source code"}](${SITE.repo})\n- [npm package](${SITE.npm})\n- [Guide](${SITE.repo}/blob/main/docs/GUIDE.md)`,
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
