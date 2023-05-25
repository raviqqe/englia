"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GET = void 0;
var onerpc_1 = require("onerpc");
var zod_1 = require("zod");
var utilities_js_1 = require("@/app/utilities.js");
var server_js_1 = require("@/main/server.js");
exports.GET = (0, onerpc_1.query)(zod_1.z.string(), zod_1.z.array(zod_1.z.string()), function (word) { return server_js_1.similarWordLister.list(word); }, {
    headers: utilities_js_1.queryRouteHeaders,
    path: "/api/similar-words",
});
