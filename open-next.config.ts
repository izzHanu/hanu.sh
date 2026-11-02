import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page is prerendered and nothing revalidates, so the build output is the
// whole cache and no KV or R2 is needed.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
