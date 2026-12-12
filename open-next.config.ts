// Cloudflare build settings (OpenNext). Every page is built in advance (at each deploy and by the daily rebuild in
// worker.ts), so the pages are read from the Worker's static files: no R2 bucket, nothing written at run time.
import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
