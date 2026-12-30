// Eleventy configuration for the Cybil's Angels website.
// Content lives in src/_data (editable in Pages CMS) and the page templates in src/.

import { readFileSync } from "node:fs";

export default function (eleventyConfig) {
  // When "hiring" is off in site settings, the Careers pages, job forms and
  // interview guide are left out of the site completely.
  const site = JSON.parse(readFileSync("src/_data/site.json", "utf8"));
  if (!site.hiring) {
    eleventyConfig.ignores.add("src/careers.njk");
    eleventyConfig.ignores.add("src/careers/**");
    eleventyConfig.ignores.add("src/team/**");
  }

  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/uploads": "uploads" });
  eleventyConfig.addPassthroughCopy({ "src/favicon.svg": "favicon.svg" });

  // "(519) 555-0142" -> "tel:+15195550142"
  eleventyConfig.addFilter("telHref", (phone = "") => {
    const digits = String(phone).replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
    return `tel:+1${digits}`;
  });

  eleventyConfig.addFilter("year", () => new Date().getFullYear());
  eleventyConfig.addFilter("isoDate", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("json", (v) => JSON.stringify(v));
  eleventyConfig.addFilter("absoluteUrl", (path = "/", base = "") => new URL(path, base).href);
  eleventyConfig.addFilter("openOnly", (items = []) => items.filter((i) => i.open !== false));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    templateFormats: ["njk", "md"],
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
