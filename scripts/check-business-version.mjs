import { readFileSync } from "node:fs";

const manifest = JSON.parse(
  readFileSync(new URL("../data/business-version.json", import.meta.url), "utf8"),
);
const semver = /^\d+\.\d+\.\d+$/;

if (!semver.test(manifest.businessVersion)) {
  throw new Error("businessVersion must use semantic versioning (MAJOR.MINOR.PATCH).");
}

if (
  manifest.websiteSyncedVersion !== null &&
  !semver.test(manifest.websiteSyncedVersion)
) {
  throw new Error("websiteSyncedVersion must be null or a semantic version.");
}

if (!["pending", "synchronized"].includes(manifest.syncStatus)) {
  throw new Error('syncStatus must be either "pending" or "synchronized".');
}

if (
  manifest.syncStatus === "synchronized" &&
  manifest.websiteSyncedVersion !== manifest.businessVersion
) {
  throw new Error(
    "A synchronized website must match the canonical businessVersion.",
  );
}

if (
  manifest.syncStatus === "pending" &&
  manifest.websiteSyncedVersion === manifest.businessVersion
) {
  throw new Error(
    "A website already on the current version should not remain marked pending.",
  );
}

console.log(
  "Business baseline v" + manifest.businessVersion + "; website sync: " + manifest.syncStatus,
);
