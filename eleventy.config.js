import markdownIt from "markdown-it";

export default function (eleventyConfig) {
  // Texte courant : **gras**, *italique*, retours à la ligne
  const md = markdownIt({ html: false, breaks: true });
  eleventyConfig.addFilter("md", (s) => md.renderInline(String(s ?? "")));
  eleventyConfig.addFilter("mdBloc", (s) => md.render(String(s ?? "")));

  // Fichiers copiés tels quels dans le site publié
  eleventyConfig.addPassthroughCopy({
    "src/style.css": "style.css",
    "src/avis.js": "avis.js",
    "src/images": "images",
  });

  // Pages de services, triées pour le menu (champ « ordre »)
  eleventyConfig.addCollection("services", (api) =>
    api.getFilteredByGlob("src/services/*.md").sort((a, b) => a.data.ordre - b.data.ordre)
  );

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
