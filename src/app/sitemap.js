"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
var words_json_js_1 = require("@/../data/words.json.js");
var configuration_json_1 = require("@/configuration.json");
var lastModified = new Date();
exports.default = (function () {
    return __spreadArray([
        "/about",
        "/definition",
        "/synonym",
        "/example",
        "/history",
        "/list",
        "/flashcard",
        "/profile"
    ], words_json_js_1.default.map(function (word) { return "/definition/".concat(encodeURIComponent(word)); }), true).map(function (path) { return ({
        lastModified: lastModified,
        url: new URL(path, "https://".concat(configuration_json_1.default.domain)).toString(),
    }); });
});
