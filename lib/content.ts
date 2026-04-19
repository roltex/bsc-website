import { promises as fs } from "fs";
import path from "path";
import { siteContentSchema, type SiteContent } from "./content-schema";

const CONTENT_FILE = path.join(process.cwd(), "data", "content.json");

export async function getContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_FILE, "utf-8");
  const data = JSON.parse(raw) as unknown;
  return siteContentSchema.parse(data);
}

export function parseContent(data: unknown): SiteContent {
  return siteContentSchema.parse(data);
}

export async function saveContent(content: SiteContent): Promise<void> {
  siteContentSchema.parse(content);
  const tmp = `${CONTENT_FILE}.${process.pid}.tmp`;
  const json = JSON.stringify(content, null, 2);
  await fs.writeFile(tmp, json, "utf-8");
  await fs.rename(tmp, CONTENT_FILE);
}
