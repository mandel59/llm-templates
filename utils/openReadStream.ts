import { createReadStream } from "node:fs";

export default function openReadStream(path: string) {
  if (path === "-") {
    return process.stdin;
  }
  return createReadStream(path);
}
