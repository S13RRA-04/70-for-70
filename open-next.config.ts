import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";
import doShardedTagCache from "@opennextjs/cloudflare/overrides/tag-cache/do-sharded-tag-cache";
import memoryQueue from "@opennextjs/cloudflare/overrides/queue/memory-queue";

/**
 * Persistent Next data cache on Cloudflare: entries in R2, revalidateTag()
 * state in a sharded Durable Object (bindings in wrangler.jsonc). Every page is dynamic (the root
 * layout reads the host), so this caches unstable_cache data, not pages; the
 * memory queue only covers the rare background revalidation request.
 */
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
  tagCache: doShardedTagCache({ baseShardSize: 4 }),
  queue: memoryQueue,
});
