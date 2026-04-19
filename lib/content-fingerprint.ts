import { createHash } from "node:crypto";
import type { SiteContent } from "./content-schema";

/** Stable short key so client providers can remount when server content changes. */
export function contentFingerprint(content: SiteContent): string {
  return createHash("sha256")
    .update(JSON.stringify(content))
    .digest("hex")
    .slice(0, 16);
}
