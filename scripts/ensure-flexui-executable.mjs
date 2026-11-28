// npm (notably under Vercel and GitHub Actions) can install the platform
// package without the executable bit, which makes `flexui` fail with EACCES.
// Give it back before the build invokes the compiler.
import { chmodSync, existsSync, readdirSync } from "node:fs";
import path from "node:path";

if (process.platform !== "win32") {
  const modules = path.join(process.cwd(), "node_modules");
  if (existsSync(modules)) {
    for (const entry of readdirSync(modules)) {
      if (!entry.startsWith("flexui-cli-")) {
        continue;
      }
      const binary = path.join(modules, entry, "flexui");
      if (!existsSync(binary)) {
        continue;
      }
      try {
        chmodSync(binary, 0o755);
      } catch {
        // Read-only installs are fine as long as the bit is already set.
      }
    }
  }
}
