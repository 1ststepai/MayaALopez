import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { origin, routeSeo } from "../src/seo.js";

const templatePath = join("dist", "index.html");
const template = await readFile(templatePath, "utf8");
const facts = {
  "/": "Maya A. Lopez is a Turpin Realtors Sales Associate serving buyers, sellers, homeowners, and relocating families across Morris County and North Central New Jersey.",
  "/book": "Schedule a free 15-minute real estate strategy call with Maya Lopez to discuss your goals, timing, and next step.",
  "/buy": "Maya helps North Central New Jersey buyers clarify priorities, compare communities, prepare offers, and navigate transaction milestones.",
  "/sell": "Maya helps North Central New Jersey sellers consider property value, preparation, positioning, timing, offers, and transaction milestones.",
  "/relocate": "Maya helps relocating families compare North Central New Jersey communities, organize their home search, and plan the transaction process.",
  "/areas/randolph": "Maya is a Randolph resident providing personal buyer and seller guidance in Randolph, New Jersey.",
  "/areas/mendham": "Maya is a Turpin Realtors Sales Associate providing buyer and seller guidance in Mendham and surrounding Morris County communities.",
  "/areas/morris-county": "Maya resides in Morris County and serves buyers, sellers, homeowners, and relocating families throughout the county.",
  "/faq": "Answers about Maya Lopez's service areas, consultations, buyer and seller representation, home-value reviews, license, and verified professional profiles.",
};

const faqEntities = [
  ["What areas does Maya Lopez serve?", "Maya serves buyers, sellers, homeowners, and relocating families across Morris County, Essex County, Randolph, Mendham, and surrounding North Central New Jersey communities."],
  ["Can Maya help both buyers and sellers?", "Yes. Maya's public Turpin transaction archive includes buyer-side, listing-side, residential, and commercial representation."],
  ["What happens during the free 15-minute call?", "The call is an opportunity to discuss your goals, timing, questions, and the most useful next step for your buying, selling, or relocation plans."],
  ["How do I request a home-value review?", "Use the website contact form or call Maya directly at 201-787-4636."],
];

for (const [route, seo] of Object.entries(routeSeo)) {
  const canonical = `${origin}${route === "/" ? "/" : route}`;
  const staticBody = `<main aria-label="Page summary"><h1>${seo.title.split(" | ")[0]}</h1><p>${facts[route]}</p><p>Maya A. Lopez · Turpin Realtors · NJ License 1970960 · 201-787-4636</p></main>`;
  const graph = [{ "@type": "WebPage", "@id": canonical, url: canonical, name: seo.title, description: seo.description }];
  if (route === "/faq") graph.push({ "@type": "FAQPage", mainEntity: faqEntities.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  const routeSchema = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${seo.title}</title>`)
    .replace(/<meta name="description" content=".*?"\s*\/?>/, `<meta name="description" content="${seo.description}" />`)
    .replace(/<meta property="og:title" content=".*?"\s*\/?>/, `<meta property="og:title" content="${seo.title}" />`)
    .replace(/<meta property="og:description" content=".*?"\s*\/?>/, `<meta property="og:description" content="${seo.description}" />`)
    .replace("</head>", `<link rel="canonical" href="${canonical}" /><script type="application/ld+json">${routeSchema}</script></head>`)
    .replace('<div id="root"></div>', `<div id="root">${staticBody}</div>`);
  const output = route === "/" ? templatePath : join("dist", route.slice(1), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html);
}
