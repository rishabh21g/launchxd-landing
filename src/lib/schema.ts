import { FEATURES, type Feature } from "./features";
import { GUIDES, WRITTEN, type Guide } from "./guides";
import { FREE, PLANS } from "./pricing";
import { QUESTIONS } from "./questions";
import { RELEASED } from "./release";
import { SITE } from "./site";

const ID = { app: `${SITE.url}/#app`, site: `${SITE.url}/#site`, author: `${SITE.url}/#author` };
const graph = (...items: object[]) => ({ "@context": "https://schema.org", "@graph": items });
const crumbs = (...pages: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [[SITE.name, ""], ...pages].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE.url}${path}` })),
});

const offer = (price: number, more?: object) => ({ "@type": "Offer", price: String(price), priceCurrency: "USD", ...more });
/** Before Pro all of it is free, under MIT. After, there is a free part and three ways to pay, and the licence has no page of its own to link to. */
const terms = () =>
  RELEASED
    ? {
        offers: [
          offer(FREE.price, { name: "Free", description: `${FREE.has.join(". ")}.` }),
          ...PLANS.map(({ name, price, per, note, every }) =>
            offer(price, {
              name: `Pro, ${name.toLowerCase()}`,
              description: `$${price} ${per}${note ? `, ${note}` : ""}.`,
              ...(every && { priceSpecification: { "@type": "UnitPriceSpecification", price: String(price), priceCurrency: "USD", referenceQuantity: { "@type": "QuantitativeValue", value: "1", unitCode: every } } }),
            }),
          ),
        ],
      }
    : { license: `${SITE.repo}/blob/main/LICENSE`, isAccessibleForFree: true, offers: offer(0) };

export const homeSchema = () =>
  graph(
    {
      "@type": "SoftwareApplication",
      "@id": ID.app,
      name: SITE.name,
      description: SITE.description,
      url: SITE.url,
      image: `${SITE.url}/opengraph-image`,
      applicationCategory: "MultimediaApplication",
      applicationSubCategory: "AI video editor",
      operatingSystem: "macOS, Linux",
      softwareRequirements: "Node.js 22 or later, FFmpeg, Claude Code",
      ...terms(),
      featureList: FEATURES.map(({ name }) => name),
      author: { "@id": ID.author },
      sameAs: [SITE.repo, SITE.npm],
    },
    { "@type": "Person", "@id": ID.author, name: "rishabh21g", url: "https://github.com/rishabh21g" },
    { "@type": "WebSite", "@id": ID.site, name: SITE.name, url: SITE.url, about: { "@id": ID.app } },
    { "@type": "FAQPage", mainEntity: QUESTIONS.map(({ ask, tell }) => ({ "@type": "Question", name: ask, acceptedAnswer: { "@type": "Answer", text: tell } })) },
  );

export const featuresSchema = () =>
  graph(
    {
      "@type": "ItemList",
      name: `Everything ${SITE.name} can do`,
      itemListElement: FEATURES.map(({ slug, name }, i) => ({ "@type": "ListItem", position: i + 1, name, url: `${SITE.url}/features/${slug}` })),
    },
    crumbs(["Features", "/features"]),
  );

export const compareSchema = ({ title, description }: { title: string; description: string }) =>
  graph(
    { "@type": "WebPage", name: title, description, url: `${SITE.url}/compare`, isPartOf: { "@id": ID.site }, about: { "@id": ID.app } },
    crumbs(["Compare", "/compare"]),
  );

export const featureSchema = ({ slug, name, line, points }: Feature) =>
  graph(
    { "@type": "WebPage", name, description: [line, ...points].join(" "), url: `${SITE.url}/features/${slug}`, isPartOf: { "@id": ID.site }, about: { "@id": ID.app } },
    crumbs(["Features", "/features"], [name, `/features/${slug}`]),
  );

export const guidesSchema = () =>
  graph(
    {
      "@type": "ItemList",
      name: `${SITE.name} guides`,
      itemListElement: GUIDES.map(({ slug, name }, i) => ({ "@type": "ListItem", position: i + 1, name, url: `${SITE.url}/guides/${slug}` })),
    },
    crumbs(["Guides", "/guides"]),
  );

export const guideSchema = ({ slug, name, description, asks }: Guide) =>
  graph(
    {
      "@type": "Article",
      headline: name,
      description,
      url: `${SITE.url}/guides/${slug}`,
      mainEntityOfPage: `${SITE.url}/guides/${slug}`,
      image: `${SITE.url}/guides/${slug}/opengraph-image`,
      datePublished: WRITTEN,
      dateModified: WRITTEN,
      inLanguage: "en",
      author: { "@type": "Person", "@id": ID.author, name: "rishabh21g", url: "https://github.com/rishabh21g" },
      isPartOf: { "@id": ID.site },
      about: { "@id": ID.app },
    },
    { "@type": "FAQPage", mainEntity: asks.map(({ ask, tell }) => ({ "@type": "Question", name: ask, acceptedAnswer: { "@type": "Answer", text: tell } })) },
    crumbs(["Guides", "/guides"], [name, `/guides/${slug}`]),
  );
