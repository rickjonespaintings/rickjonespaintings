// Applies to every plain page in this folder: src/pages/about.md is served at /about/.
export default {
  layout: "layouts/page.njk",
  permalink: (data) => `/${data.page.fileSlug}/`,
};
