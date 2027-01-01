const path = require("path");
const { fileURLToPath, pathToFileURL } = require("url");
const sass = require("sass");
const preprocess = require("svelte-preprocess");

module.exports = {
  preprocess: preprocess({
    sourceMap: true,
    scss: async ({ content, filename }) => {
      const url = filename && pathToFileURL(path.resolve(filename));
      const result = await sass.compileStringAsync(
        `@use "util.scss" as *;\n${content}`,
        {
          url,
          loadPaths: [path.join(__dirname, "src/theme")],
          sourceMap: true,
        },
      );

      return {
        code: result.css,
        map: result.sourceMap,
        dependencies: result.loadedUrls
          .filter(
            (loaded) =>
              loaded.protocol === "file:" && loaded.href !== url?.href,
          )
          .map(fileURLToPath),
      };
    },
  }),
};
