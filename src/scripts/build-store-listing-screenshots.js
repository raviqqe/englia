"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var promises_1 = require("node:fs/promises");
var screenshots_json_js_1 = require("@/../screenshots.json.js");
var configuration_json_1 = require("@/configuration.json");
var screenshot_capturer_js_1 = require("@/infrastructure/screenshot-capturer.js");
for (var _i = 0, _a = Object.entries(screenshots_json_js_1.default.storeListing.platforms); _i < _a.length; _i++) {
    var _b = _a[_i], platform = _b[0], sizes = _b[1].sizes;
    for (var _c = 0, sizes_1 = sizes; _c < sizes_1.length; _c++) {
        var options = sizes_1[_c];
        var directory = "asset/screenshots/".concat(platform, "/").concat(options.width, "x").concat(options.height);
        var capturer = new screenshot_capturer_js_1.ScreenshotCapturer(configuration_json_1.default.domain, directory);
        await (0, promises_1.mkdir)(directory, { recursive: true });
        await (0, promises_1.rmdir)(directory, { recursive: true });
        for (var _d = 0, _e = screenshots_json_js_1.default.storeListing.urls; _d < _e.length; _d++) {
            var path = _e[_d];
            await capturer.capture(path +
                "?" +
                new URLSearchParams({
                    width: options.device.width.toString(),
                }).toString(), options);
        }
    }
}
