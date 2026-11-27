import { CASE_STUDIES } from "@/components/caseStudiesData";

const SITE = "https://www.supersonicmails.com";

/** Served at /sitemap.xml. Submitted in Google Search Console. */
export default function sitemap() {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/dfy", priority: 0.9, changeFrequency: "weekly" },
    { path: "/privacy-policy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];
  const cases = CASE_STUDIES.map((c) => ({
    path: `/case-studies/${c.slug}`,
    priority: 0.7,
    changeFrequency: "monthly",
  }));

  return [...pages, ...cases].map(({ path, ...rest }) => ({
    url: `${SITE}${path}`,
    lastModified: new Date(),
    ...rest,
  }));
}
