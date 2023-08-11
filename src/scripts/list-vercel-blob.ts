import { list } from "@vercel/blob";

const [, , prefix] = process.argv;

console.log({ prefix });

for (const { url } of (await list({ limit: 10, prefix })).blobs) {
  console.log(url);
}
