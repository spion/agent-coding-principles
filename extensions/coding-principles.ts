import { readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

const instructions = readFileSync(
  join(dirname(realpathSync(fileURLToPath(import.meta.url))), "..", "instructions.md"),
  "utf-8",
).trim();

export default function (pi: ExtensionAPI) {
  pi.on("before_agent_start", (event) => {
    event.systemPromptOptions.sections.coding_principles = instructions;
  });
}
