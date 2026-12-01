// Applies to every demo in this folder, so the content files need no layout/permalink.
export default {
  layout: "layouts/demo.njk",
  permalink: (data) => `/demos/${data.page.fileSlug}/`,
};
