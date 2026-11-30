import { mkdir } from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

const tempDir = path.resolve(".langgraph-cli-tmp");
await mkdir(tempDir, { recursive: true });

// Keep the CLI's download temp files on the project drive so it can rename
// cloudflared into node_modules without crossing Windows volumes.
process.env.TMP = tempDir;
process.env.TEMP = tempDir;
process.env.TMPDIR = tempDir;

const cliPath = path.resolve(
  "node_modules/@langchain/langgraph-cli/dist/cli/cli.mjs",
);
const cli = spawn(process.execPath, [cliPath, "dev", ...process.argv.slice(2)], {
  stdio: "inherit",
  env: process.env,
});

cli.on("error", (error) => {
  console.error("Failed to start the LangGraph CLI:", error);
  process.exitCode = 1;
});

cli.on("exit", (code) => {
  process.exitCode = code ?? 1;
});
