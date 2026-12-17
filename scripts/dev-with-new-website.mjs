import { spawn } from "node:child_process";
import { join } from "node:path";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const next = join(root, "node_modules", "next", "dist", "bin", "next");
let stopping = false;
const processes = [
  { name: "old website", cwd: root, port: "3000" },
  { name: "new website", cwd: join(root, "new attolearn-site"), port: "3001" },
].map(({ name, cwd, port }) => {
  const child = spawn(process.execPath, [next, "dev", "-p", port], { cwd, stdio: "inherit", env: name === "new website" ? { ...process.env, ATTO_PREVIEW_DIST_DIR: ".next-preview" } : process.env });
  child.on("exit", (code) => {
    if (code && !stopping) {
      console.error(`${name} stopped with exit code ${code}. Stop other dev servers, then restart npm run dev from either website folder.`);
      process.exitCode = code;
      stop();
    }
  });
  return child;
});

function stop() {
  if (stopping) return;
  stopping = true;
  for (const child of processes) if (child.exitCode === null) child.kill();
}
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
