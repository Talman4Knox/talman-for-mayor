export default {
  layout: "post.njk",
  tags: "posts",
  permalink: (data) => `/blog/${data.page.fileSlug}/`
};
