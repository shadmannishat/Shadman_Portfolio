// Builds tw.css (the site's Tailwind styles) from the class names used in the pages.
// GitHub rebuilds it automatically when the pages change (.github/workflows/styles.yml).
module.exports = { content: ['./index.html', './blog-post.html'], theme: { extend: {} }, plugins: [] };
