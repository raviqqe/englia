"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deserializeSynonyms = exports.serializeSynonyms = exports.normalizeSynonymSimilarities = exports.validateSynonym = void 0;
var json_js_1 = require("@raviqqe/hidash/json.js");
var promise_js_1 = require("@raviqqe/hidash/promise.js");
var stream_js_1 = require("@raviqqe/hidash/stream.js");
var zod_1 = require("zod");
var synonymType = zod_1.z.object({ similarity: zod_1.z.number(), word: zod_1.z.string() });
var validateSynonym = function (synonym) {
    return synonymType.parse(synonym);
};
exports.validateSynonym = validateSynonym;
var normalizeSynonymSimilarities = function (synonyms) {
    if (!synonyms.length) {
        return synonyms;
    }
    var similarities = synonyms.map(function (_a) {
        var similarity = _a.similarity;
        return similarity;
    });
    var minimum = Math.min.apply(Math, similarities);
    var unit = Math.max.apply(Math, similarities) - minimum;
    return synonyms.map(function (_a) {
        var similarity = _a.similarity, rest = __rest(_a, ["similarity"]);
        return (__assign(__assign({}, rest), { similarity: unit && (similarity - minimum) / unit }));
    });
};
exports.normalizeSynonymSimilarities = normalizeSynonymSimilarities;
var serializeSynonyms = function (synonyms) {
    return (0, stream_js_1.toByteStream)((0, stream_js_1.toStream)((0, json_js_1.stringifyLines)(synonyms)));
};
exports.serializeSynonyms = serializeSynonyms;
var deserializeSynonyms = function (stream) {
    return (0, promise_js_1.map)((0, json_js_1.parseLines)((0, stream_js_1.toIterable)((0, stream_js_1.toStringStream)(stream))), exports.validateSynonym);
};
exports.deserializeSynonyms = deserializeSynonyms;
