export const origin = "https://www.mayaalopez.com";

export const routeSeo = {
  "/": {
    title: "Maya Lopez | North Central New Jersey Realtor | Turpin Realtors",
    description: "Work with Maya Lopez of Turpin Realtors for buying, selling, and real estate guidance in North Central New Jersey, Morris County, Randolph, and nearby communities.",
  },
  "/book": {
    title: "Book a Real Estate Consultation | Maya Lopez Realtor",
    description: "Schedule a free 15-minute call with Maya Lopez to discuss buying, selling, or relocating in North Central New Jersey.",
  },
  "/buy": {
    title: "Buy a Home in North Central New Jersey | Maya Lopez",
    description: "Get personal home-buying guidance from Maya Lopez for Morris County, Randolph, Mendham, and communities across North Central New Jersey.",
  },
  "/sell": {
    title: "Sell Your North Central New Jersey Home | Maya Lopez",
    description: "Start with a thoughtful home-value and selling-strategy review from Maya Lopez of Turpin Realtors in North Central New Jersey.",
  },
  "/relocate": {
    title: "Relocating to North Central New Jersey | Maya Lopez",
    description: "Explore towns, priorities, timing, and the home-buying process with local relocation guidance from Maya Lopez of Turpin Realtors.",
  },
  "/areas/randolph": {
    title: "Randolph NJ Realtor and Real Estate Guidance | Maya Lopez",
    description: "Work with Randolph resident and Turpin Realtors Sales Associate Maya Lopez for personalized buying and selling guidance in Randolph, New Jersey.",
  },
  "/areas/mendham": {
    title: "Mendham NJ Realtor and Real Estate Guidance | Maya Lopez",
    description: "Get buyer and seller guidance in Mendham, New Jersey from Maya Lopez, a Turpin Realtors Sales Associate serving Morris County.",
  },
  "/areas/morris-county": {
    title: "Morris County NJ Realtor | Maya Lopez, Turpin Realtors",
    description: "Maya Lopez provides personal buyer, seller, and relocation guidance across Morris County and North Central New Jersey.",
  },
  "/faq": {
    title: "North Central New Jersey Real Estate FAQ | Maya Lopez",
    description: "Answers to common questions about buying, selling, consultations, home values, and working with Maya Lopez in North Central New Jersey.",
  },
};

const agentSchema = {
  "@context": "https://schema.org",
  "@type": ["Person", "RealEstateAgent"],
  name: "Maya A. Lopez",
  jobTitle: "Sales Associate",
  telephone: "+1-201-787-4636",
  identifier: { "@type": "PropertyValue", name: "New Jersey Real Estate License", value: "1970960" },
  areaServed: ["Morris County", "Essex County", "Randolph", "Mendham", "North Central New Jersey"],
  worksFor: { "@type": "Organization", name: "Turpin Realtors", url: "https://mayaalopez.turpinrealtors.com/" },
  sameAs: ["https://mayaalopez.turpinrealtors.com/", "https://www.forbesglobalproperties.com/agents/maya-a-lopez", "https://www.instagram.com/mayawithturpin"],
  url: `${origin}/`,
};

export function applyMetadata(pathname, faqItems = []) {
  const path = pathname.replace(/\/$/, "") || "/";
  const seo = routeSeo[path] || routeSeo["/"];
  document.title = seo.title;
  const setMeta = (selector, attr, value) => {
    let element = document.querySelector(selector);
    if (!element) { element = document.createElement("meta"); document.head.appendChild(element); }
    Object.entries(attr).forEach(([key, val]) => element.setAttribute(key, val));
    element.setAttribute("content", value);
  };
  setMeta('meta[name="description"]', { name: "description" }, seo.description);
  setMeta('meta[property="og:title"]', { property: "og:title" }, seo.title);
  setMeta('meta[property="og:description"]', { property: "og:description" }, seo.description);
  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
  canonical.href = `${origin}${path === "/" ? "/" : path}`;
  let schema = document.querySelector('#route-schema');
  if (!schema) { schema = document.createElement("script"); schema.type = "application/ld+json"; schema.id = "route-schema"; document.head.appendChild(schema); }
  const graph = [agentSchema, { "@type": "WebPage", "@id": canonical.href, url: canonical.href, name: seo.title, description: seo.description, about: { "@type": "Person", name: "Maya A. Lopez" } }];
  if (faqItems.length) graph.push({ "@type": "FAQPage", mainEntity: faqItems.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
  schema.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
}
