import { FEATURES, GROUPS } from "@/lib/features";
import { QUESTIONS } from "@/lib/questions";
import { SITE } from "@/lib/site";

/** The site in plain text, for AI assistants (llmstxt.org). */
export function GET() {
  const features = GROUPS.map(({ id, name }) => {
    const list = FEATURES.filter(({ group }) => group === id).map((f) => `- [${f.name}](${SITE.url}/features/${f.slug}): ${[f.line, ...f.points, f.note].filter(Boolean).join(" ")}`);
    return `## ${name}\n\n${list.join("\n")}`;
  });
  const text = [
    `# ${SITE.name}`,
    `> ${SITE.description}`,
    `Start it with \`${SITE.command}\`. It is free, open source (MIT) and needs Node.js 22 or later, FFmpeg and Claude Code, signed in.`,
    ...features,
    `## Questions\n\n${QUESTIONS.map(({ ask, tell }) => `### ${ask}\n\n${tell}`).join("\n\n")}`,
    `## Links\n\n- [Source code](${SITE.repo})\n- [npm package](${SITE.npm})\n- [Guide](${SITE.repo}/blob/main/docs/GUIDE.md)`,
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
