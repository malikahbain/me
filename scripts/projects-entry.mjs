// GitHub Pages serves /projects/ from a directory index on direct visits.
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const output = process.argv[2];
mkdirSync(join(output, "projects"), { recursive: true });
copyFileSync(join(output, "index.html"), join(output, "projects", "index.html"));
