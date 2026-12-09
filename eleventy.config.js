import markdownIt from "markdown-it";

const md = markdownIt({ html: true, linkify: true });

export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/admin");
  eleventyConfig.addPassthroughCopy({ "src/root": "/" });

  eleventyConfig.addCollection("posts", (api) => api.getFilteredByGlob("src/blog/*.md"));
  eleventyConfig.addCollection("news", (api) => api.getFilteredByGlob("src/news/*.md"));

  const fmt = (d, opts) => new Date(d).toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
  eleventyConfig.addFilter("shortDate", (d) => fmt(d, { month: "short", year: "numeric" }));
  eleventyConfig.addFilter("longDate", (d) => fmt(d, { month: "long", day: "numeric", year: "numeric" }));
  eleventyConfig.addFilter("md", (s) => md.render(s || ""));

  // Photo crop settings from the editor, e.g. "landscape 50 40 1.15" (shape, left-right %, up-down %, zoom).
  const SHAPES = { portrait: "4 / 5", square: "1 / 1", landscape: "3 / 2", wide: "16 / 9" };
  eleventyConfig.addFilter("cropStyle", (value, fallback) => {
    const p = String(value || fallback || "portrait 50 50 1").trim().split(/\s+/);
    const n = (v, d, lo, hi) => { const x = parseFloat(v); return isNaN(x) ? d : Math.min(hi, Math.max(lo, x)); };
    const ratio = SHAPES[p[0]] || SHAPES.portrait;
    const x = n(p[1], 50, 0, 100), y = n(p[2], 50, 0, 100), z = n(p[3], 1, 1, 3);
    return { frame: `aspect-ratio: ${ratio}`, img: `object-position: ${x}% ${y}%; transform: scale(${z}); transform-origin: ${x}% ${y}%` };
  });

  return {
    dir: { input: "src", includes: "_includes", data: "_data", output: "_site" },
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk"
  };
}
