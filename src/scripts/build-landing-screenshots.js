"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var promises_1 = require("node:fs/promises");
var screenshots_json_js_1 = require("@/../screenshots.json.js");
var configuration_json_1 = require("@/configuration.json");
var screenshot_capturer_js_1 = require("@/infrastructure/screenshot-capturer.js");
for (var _i = 0, _a = Object.entries(screenshots_json_js_1.default.landing.sizes); _i < _a.length; _i++) {
    var _b = _a[_i], platform = _b[0], options = _b[1];
    var directory = "asset/screenshots/landing/".concat(platform);
    var capturer = new screenshot_capturer_js_1.ScreenshotCapturer(configuration_json_1.default.domain, directory);
    await (0, promises_1.mkdir)(directory, { recursive: true });
    await (0, promises_1.rmdir)(directory, { recursive: true });
    for (var _c = 0, _d = screenshots_json_js_1.default.landing.urls; _c < _d.length; _c++) {
        var path = _d[_c];
        await capturer.capture(path, options);
    }
}
