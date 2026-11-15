import markdownIt from "markdown-it";

const md = markdownIt({ html: true, linkify: true });

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");

  eleventyConfig.addCollection("posts", (api) => api.getFilteredByGlob("src/blog/*.md"));
  eleventyConfig.addCollection("news", (api) => api.getFilteredByGlob("src/news/*.md"));

  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("shortDate", (d) => fmt(d, { month: "short", year: "numeric" }));
  eleventyConfig.addFilter("longDate", (d) => fmt(d, { month: "long", day: "numeric", year: "numeric" }));
  eleventyConfig.addFilter("md", (s) => md.render(s || ""));

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk"
  };
}
