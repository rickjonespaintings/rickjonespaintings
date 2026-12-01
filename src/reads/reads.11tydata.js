// Applies to every short read in this folder, so the content files need no layout/permalink.
export default {
  layout: "layouts/read.njk",
  permalink: (data) => `/reads/${data.page.fileSlug}/`,
};
