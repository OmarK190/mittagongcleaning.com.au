import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const readJson = (path) =>
  JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));

test("Hosting explicitly selects the Mittagong site in the POC project", () => {
  const { hosting } = readJson("../firebase.json");
  const { projects } = readJson("../.firebaserc");
  assert.equal(projects.default, "cs-poc-4kt26ylb6uuk57eohlvvxge");
  assert.equal(hosting.site, "mittagong-cleaning");
  assert.deepEqual(hosting.rewrites, [
    {
      source: "**",
      run: {
        serviceId: "mittagongcleaning",
        region: "australia-southeast1",
      },
    },
  ]);
});

test("Hosting serves no static files ahead of the Cloud Run rewrite", () => {
  const { hosting } = readJson("../firebase.json");
  assert.equal(hosting.public, "firebase-public");
  assert.ok(hosting.ignore.includes("**/.*"));
  assert.deepEqual(
    readdirSync(new URL("../firebase-public/", import.meta.url)),
    [".gitkeep"],
  );
});
