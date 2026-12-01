import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

// The order topics appear in on the Short reads and Start here pages.
// Keep in step with the "topic" choices in .pages.yml.
const TOPICS = [
  "Getting started",
  "Supplies",
  "Planning & composition",
  "Color",
  "Aerial perspective",
  "Techniques",
  "Finishing & framing",
  "The art business",
];

const num = (v) => {
  const n = Number(v);
  return v === "" || v === null || v === undefined || Number.isNaN(n) ? 9999 : n;
};
const byOrderThenTitle = (a, b) =>
  num(a.data.order) - num(b.data.order) ||
  String(a.data.title || "").localeCompare(String(b.data.title || ""));
const topicIndex = (item) => {
  const i = TOPICS.indexOf(item.data.topic);
  return i === -1 ? TOPICS.length : i;
};
const byTopicThenOrder = (a, b) => topicIndex(a) - topicIndex(b) || byOrderThenTitle(a, b);
const isLevel = (item, level) =>
  String(item.data.level || "Beginner").toLowerCase() === level.toLowerCase();

// Turn a YouTube or Vimeo page address into an embeddable one; anything else gives "".
function videoEmbed(url) {
  if (!url || typeof url !== "string") return "";
  let u;
  try {
    u = new URL(url.trim());
  } catch {
    return "";
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return "";
  const host = u.hostname.replace(/^(www|m)\./, "");
  let id;
  if (host === "youtu.be") {
    id = u.pathname.split("/")[1];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v");
    else id = (u.pathname.match(/^\/(?:embed|shorts|live)\/([\w-]+)/) || [])[1];
  }
  if (id && /^[\w-]{6,20}$/.test(id)) return `https://www.youtube-nocookie.com/embed/${id}`;
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const m = u.pathname.match(/\/(\d{6,})(?:\/|$)/);
    if (m) return `https://player.vimeo.com/video/${m[1]}?dnt=1`;
  }
  return "";
}

export default function (eleventyConfig) {
  // published: false  ->  the file is not built and is in no collection.
  eleventyConfig.addPreprocessor("unpublished", "md", (data) => {
    if (data.published === false || String(data.published).toLowerCase() === "false") return false;
  });

  // Images: every <img src="/media/..."> becomes resized webp + jpeg.
  // Originals in src/media are never copied to the output.
  eleventyConfig.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"],
    widths: [480, 900, 1600],
    urlPath: "/img/",
    failOnError: false,
    sharpJpegOptions: { quality: 80, mozjpeg: true },
    sharpWebpOptions: { quality: 78 },
    htmlOptions: {
      imgAttributes: {
        loading: "lazy",
        decoding: "async",
        sizes: "(min-width: 72em) 1100px, 100vw",
      },
      pictureAttributes: {},
    },
  });

  // Rewrites every root-relative URL (/reads/, /img/..., /files/...) to sit under the path prefix.
  eleventyConfig.addPlugin(HtmlBasePlugin);

  eleventyConfig.addPassthroughCopy({ "src/files": "files" });
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });

  eleventyConfig.addGlobalData("topics", TOPICS);

  eleventyConfig.addCollection("reads", (api) =>
    api.getFilteredByGlob("src/reads/*.md").sort(byOrderThenTitle)
  );
  // The reading sequence: topic order, then order, then title.
  eleventyConfig.addCollection("readsSequence", (api) =>
    api.getFilteredByGlob("src/reads/*.md").sort(byTopicThenOrder)
  );
  eleventyConfig.addCollection("readsByTopic", (api) => {
    const all = api.getFilteredByGlob("src/reads/*.md").sort(byTopicThenOrder);
    const groups = TOPICS.map((topic) => ({ topic, items: [] }));
    const other = { topic: "Other", items: [] };
    for (const item of all) (groups[TOPICS.indexOf(item.data.topic)] || other).items.push(item);
    return [...groups, other].filter((g) => g.items.length);
  });
  eleventyConfig.addCollection("beginnerReads", (api) =>
    api
      .getFilteredByGlob("src/reads/*.md")
      .filter((i) => isLevel(i, "Beginner"))
      .sort(byTopicThenOrder)
  );
  eleventyConfig.addCollection("advancedReads", (api) =>
    api
      .getFilteredByGlob("src/reads/*.md")
      .filter((i) => isLevel(i, "Advanced"))
      .sort(byTopicThenOrder)
  );
  eleventyConfig.addCollection("aerialReads", (api) =>
    api
      .getFilteredByGlob("src/reads/*.md")
      .filter((i) => i.data.topic === "Aerial perspective")
      .sort(byTopicThenOrder)
  );
  eleventyConfig.addCollection("demos", (api) =>
    api.getFilteredByGlob("src/demos/*.md").sort(byOrderThenTitle)
  );

  eleventyConfig.addFilter("videoEmbed", videoEmbed);
  eleventyConfig.addFilter("slug", (s) =>
    String(s || "")
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
  );
  eleventyConfig.addFilter("neighbours", (list, url) => {
    const i = (list || []).findIndex((item) => item.url === url);
    if (i === -1) return {};
    return { prev: list[i - 1], next: list[i + 1] };
  });
  eleventyConfig.addFilter("isCurrent", (link, url) => {
    if (!link || !url) return false;
    return link === "/" ? url === "/" : String(url).startsWith(link);
  });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    // Overridden by the --pathprefix command-line flag when that is given.
    pathPrefix: process.env.PATH_PREFIX || "/",
    // Editors write plain markdown; do not treat {{ }} in their text as template code.
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    templateFormats: ["md", "njk"],
  };
}
