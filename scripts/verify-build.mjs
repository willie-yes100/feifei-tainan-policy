import { access, readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requiredFiles = [
  "dist/index.html",
  "dist/404.html",
  "dist/robots.txt",
  "dist/sitemap.xml",
  "dist/favicon.svg",
  "dist/assets/images/og/feifei-policy-og.jpg",
  "dist/assets/videos/hero/feifei-hero.mp4",
  "dist/assets/videos/technology/technology.mp4",
  "dist/assets/videos/agriculture/agriculture.mp4",
  "dist/assets/videos/welfare/welfare.mp4",
  "dist/assets/videos/family/family.mp4",
];

await Promise.all(requiredFiles.map((file) => access(resolve(root, file))));

const html = await readFile(resolve(root, "dist/index.html"), "utf8");
if (!html.includes("/feifei-tainan-policy/assets/")) {
  throw new Error("Built assets are not using the GitHub Pages base path.");
}

const policies = await readFile(resolve(root, "src/data/policies.ts"), "utf8");
const episodes = policies.match(/episode: "EP\d{2}"/g) ?? [];
if (episodes.length !== 8) {
  throw new Error(`Expected 8 policy episodes, found ${episodes.length}.`);
}

const sourceFiles = [
  "src/App.tsx",
  "src/components/VideoPlayer.tsx",
  "src/data/policies.ts",
];
for (const file of sourceFiles) {
  const contents = await readFile(resolve(root, file), "utf8");
  if (/(?:token|api[_-]?key|password)\s*[:=]\s*["'][^"']+["']/i.test(contents)) {
    throw new Error(`Potential credential-like value found in ${file}.`);
  }
}

const ogImage = await stat(
  resolve(root, "dist/assets/images/og/feifei-policy-og.jpg"),
);
if (ogImage.size < 10_000) {
  throw new Error("Open Graph image appears to be missing or invalid.");
}

process.stdout.write("Build verification passed.\n");
