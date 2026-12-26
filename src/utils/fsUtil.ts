import * as fs from "fs/promises";
import { resolve, join } from "path";

export const OUTPUT_DIR_PATH = resolve("src/output");

export async function ensureDirExists(): Promise<void> {
  await fs.mkdir(OUTPUT_DIR_PATH, { recursive: true });
}

export async function writeFile(fileName: string, content: string): Promise<void> {
  await fs.writeFile(join(OUTPUT_DIR_PATH, fileName), content);
}

export async function readFile(path: string): Promise<string> {
  return fs.readFile(path, "utf8");
}