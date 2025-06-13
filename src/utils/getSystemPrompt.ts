import { readFileSync } from "node:fs";
import consola from "consola";

export function getSystemPrompt(): string {
  try {
    return readFileSync("conventions/llms-txt.md", "utf-8");
  } catch (error) {
    consola.error("Failed to read conventions/llms-txt.md:", error);
    throw error;
  }
}
