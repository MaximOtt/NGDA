import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Ohne extra Cache-Speicher: die Seiten sind statisch, das reicht.
export default defineCloudflareConfig({});
