import { Heading, LINK } from "@/components/brand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { QUESTIONS } from "@/lib/questions";
import { SITE } from "@/lib/site";

export function Questions() {
  return (
    <section id="questions" className="gutter section">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <Heading
          title="Before you start"
          line={
            <>
              Something else?{" "}
              <a href={`${SITE.repo}/issues`} className={LINK}>
                Ask on GitHub
              </a>
            </>
          }
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <Accordion>
          {QUESTIONS.map(({ ask, tell }) => (
            <AccordionItem key={ask}>
              <AccordionTrigger>{ask}</AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[66ch] leading-7">{tell}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
