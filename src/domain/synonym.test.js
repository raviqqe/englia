"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vitest_1 = require("vitest");
var synonym_js_1 = require("./synonym.js");
(0, vitest_1.describe)(synonym_js_1.normalizeSynonymSimilarities.name, function () {
    (0, vitest_1.it)("normalizes nothing", function () {
        (0, vitest_1.expect)((0, synonym_js_1.normalizeSynonymSimilarities)([])).toEqual([]);
    });
    (0, vitest_1.it)("normalizes a similarity", function () {
        (0, vitest_1.expect)((0, synonym_js_1.normalizeSynonymSimilarities)([{ similarity: 0.5, word: "" }])).toEqual([{ similarity: 0, word: "" }]);
    });
    (0, vitest_1.it)("normalizes similarities", function () {
        (0, vitest_1.expect)((0, synonym_js_1.normalizeSynonymSimilarities)([
            { similarity: 2, word: "foo" },
            { similarity: 1, word: "bar" },
            { similarity: 0, word: "baz" },
        ])).toEqual([
            { similarity: 1, word: "foo" },
            { similarity: 0.5, word: "bar" },
            { similarity: 0, word: "baz" },
        ]);
    });
});
