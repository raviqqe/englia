"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = void 0;
var onerpc_1 = require("onerpc");
var zod_1 = require("zod");
var utilities_js_1 = require("@/app/utilities.js");
var server_js_1 = require("@/main/server.js");
exports.GET = (0, onerpc_1.query)(zod_1.z.string(), 
// We skip validation because this object is built from scratch by a Wiktionary
// parser and known to be safe.
function (data) { return data; }, function (word) { return server_js_1.dictionaryService.search(word); }, {
    headers: utilities_js_1.queryRouteHeaders,
    path: "/api/definitions",
});
