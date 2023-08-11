import { list } from "@vercel/blob";

const [, , prefix] = process.argv;

// eslint-disable-next-line no-console
console.log({ prefix });

for (const { url } of (await list({ limit: 10, prefix })).blobs) {
  // eslint-disable-next-line no-console
  console.log(url);
}
