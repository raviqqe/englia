import { parse, string, transform, tuple, union, unknown } from "valibot";
import { cacheInitializer } from "@/main/edge/cache-initializer.js";

const [, , offset = 0] = parse(
  union([
    tuple([unknown(), unknown()]),
    tuple([unknown(), unknown(), transform(string(), Number)]),
  ]),
  process.argv,
);

await cacheInitializer.initialize({ offset });
