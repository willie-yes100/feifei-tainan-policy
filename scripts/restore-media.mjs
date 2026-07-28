import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import {
  mkdir,
  open,
  readdir,
  rename,
  rm,
  stat,
} from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

const media = [
  {
    key: "hero",
    output: "public/assets/videos/hero/feifei-hero.mp4",
    bytes: 4_785_876,
    sha256: "905a7278ffa9cc387ca47b2e313566615933e3b78780e85c0f8e367cae8d2f85",
  },
  {
    key: "technology",
    output: "public/assets/videos/technology/technology.mp4",
    bytes: 6_628_572,
    sha256: "de2526f0f3cdd83dd702efe57cede9bb3639fd15a1bf78ca81ccfaa056aff69f",
  },
  {
    key: "agriculture",
    output: "public/assets/videos/agriculture/agriculture.mp4",
    bytes: 7_905_898,
    sha256: "a577306a4380c47c07ec962837b42251656e794513a8b97c7be93452e972801f",
  },
  {
    key: "welfare",
    output: "public/assets/videos/welfare/welfare.mp4",
    bytes: 19_103_285,
    sha256: "8dbaf168be00d2f9dc741daf7062c04224a906a42237860bfa46f835d2017b43",
  },
  {
    key: "family",
    output: "public/assets/videos/family/family.mp4",
    bytes: 28_109_976,
    sha256: "c007cbf0e1f89f7302842889be10c447bb6c9b9085aca50d09797b488621e484",
  },
];

async function digest(filePath) {
  const hash = createHash("sha256");
  const stream = createReadStream(filePath);
  for await (const chunk of stream) hash.update(chunk);
  return hash.digest("hex");
}

async function isValid(filePath, item) {
  try {
    const fileStat = await stat(filePath);
    return fileStat.size === item.bytes && (await digest(filePath)) === item.sha256;
  } catch {
    return false;
  }
}

for (const item of media) {
  const outputPath = path.join(projectRoot, item.output);
  if (await isValid(outputPath, item)) continue;

  const chunkDir = path.join(projectRoot, ".media-chunks", item.key);
  const parts = (await readdir(chunkDir))
    .filter((name) => name.startsWith("part-"))
    .sort();

  if (!parts.length) {
    throw new Error(`找不到 ${item.key} 的媒體分段`);
  }

  await mkdir(path.dirname(outputPath), { recursive: true });
  const temporaryPath = `${outputPath}.tmp`;
  await rm(temporaryPath, { force: true });
  const output = await open(temporaryPath, "w");

  try {
    for (const part of parts) {
      const input = await open(path.join(chunkDir, part), "r");
      try {
        for await (const chunk of input.createReadStream()) {
          await output.write(chunk);
        }
      } finally {
        await input.close();
      }
    }
  } finally {
    await output.close();
  }

  if (!(await isValid(temporaryPath, item))) {
    await rm(temporaryPath, { force: true });
    throw new Error(`${item.key} 媒體還原後驗證失敗`);
  }

  await rename(temporaryPath, outputPath);
  console.log(`Restored ${item.output}`);
}
