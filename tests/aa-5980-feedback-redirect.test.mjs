import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const config = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8").replace(/\s+/g, " ");

test("AA-5980: attolearn.com/feedback opens the Feedback & Help form, tagged as the website", () => {
  assert.match(config, /source: "\/feedback", destination: "https:\/\/al\.attolearn\.com\/feedback\?source=website", permanent: false/);
});

test("AA-5980: a /feedback link that already names its source keeps it, and that rule comes first", () => {
  const keep = config.indexOf('source: "/feedback", has: [{ type: "query", key: "source" }], destination: "https://al.attolearn.com/feedback", permanent: false');
  const tag = config.indexOf('destination: "https://al.attolearn.com/feedback?source=website"');
  assert.ok(keep > 0 && tag > keep);
});
