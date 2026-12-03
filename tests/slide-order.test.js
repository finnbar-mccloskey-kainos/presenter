import assert from "node:assert/strict";
import test from "node:test";
import { compareSlidePaths } from "../src/lib/slide-order.ts";

test("preserves alphabetical ordering for flat decks", () => {
    const paths = ["03-example2.astro", "01-title.astro", "03-example.astro", "02-agenda.astro"];
    assert.deepEqual([...paths].sort(compareSlidePaths), [...paths].sort((a, b) => a.localeCompare(b)));
});

test("orders nested sections depth-first with numbering restarted in each folder", () => {
    const paths = [
        "03-questions.astro",
        "02-section/03-section/02-deeper/01-example.astro",
        "02-section/02-test.astro",
        "02-section/03-section/01-test.astro",
        "01-title.astro",
        "02-section/01-test.astro",
        "02-section/04-summary.astro",
    ];
    assert.deepEqual(paths.sort(compareSlidePaths), [
        "01-title.astro",
        "02-section/01-test.astro",
        "02-section/02-test.astro",
        "02-section/03-section/01-test.astro",
        "02-section/03-section/02-deeper/01-example.astro",
        "02-section/04-summary.astro",
        "03-questions.astro",
    ]);
});

test("compares sibling names rather than whole paths", () => {
    const siblings = ["02-section", "02-section-extra.astro", "02-section.astro"]
        .sort((a, b) => a.localeCompare(b));
    const paths = [
        "02-section/02-test.astro",
        "02-section-extra.astro",
        "02-section/01-test.astro",
        "02-section.astro",
    ];
    assert.deepEqual(paths.sort(compareSlidePaths), siblings.flatMap((name) =>
        name === "02-section"
            ? ["02-section/01-test.astro", "02-section/02-test.astro"]
            : [name],
    ));
});
