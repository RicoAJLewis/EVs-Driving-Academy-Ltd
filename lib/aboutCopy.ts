import { readFile } from "fs/promises";
import path from "path";
function normalizeAboutCopy(content: string) {
  return content
    .replaceAll("\u00e2\u20ac\u2122", "'")
    .replaceAll("\u00e2\u20ac\u0153", '"')
    .replaceAll("\u00e2\u20ac\u009d", '"')
    .replaceAll("\u00e2\u20ac\u201d", "-")
    .replaceAll("\u00e2\u20ac\u201c", "-");
}

export async function getAboutParagraphs() {
  const aboutFilePath = path.join(process.cwd(), "about section", "about.txt");
  const rawCopy = await readFile(aboutFilePath, "utf8");
  const normalizedCopy = normalizeAboutCopy(rawCopy).trim();
  const paragraphs = normalizedCopy
    .split(/\r?\n\s*\r?\n/)
    .map((paragraph) => paragraph.replace(/\s+/g, " ").trim())
    .filter(Boolean);

  if (paragraphs[0]?.toLowerCase().startsWith("about ev")) {
    return paragraphs.slice(1);
  }

  return paragraphs;
}
