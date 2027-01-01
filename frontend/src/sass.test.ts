/// <reference types="node" />

import { strict as assert } from "assert";
import path from "path";

const { preprocess } = require("../svelte.config.js");

describe("Svelte Sass preprocessing", () => {
  it("compiles SCSS and tracks the shared theme", async () => {
    const result = await preprocess.style({
      content: ".example { color: red; &:hover { color: blue; } }",
      attributes: { lang: "scss" },
      filename: path.resolve("src/screens/signin/signin.svelte"),
    });

    assert.match(result.code, /\.example:hover/);
    assert.ok(result.map);
    assert.ok(
      result.dependencies.includes(path.resolve("src/theme/util.scss")),
    );
  });

  it("reports invalid SCSS", async () => {
    await assert.rejects(
      preprocess.style({
        content: ".example { color: ;",
        attributes: { lang: "scss" },
        filename: path.resolve("src/screens/signin/signin.svelte"),
      }),
    );
  });
});
