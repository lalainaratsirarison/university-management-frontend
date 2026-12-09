// Build séquentiel de toutes les apps (remplace npm workspaces, incompatible avec un disque exFAT)
import { execSync } from "node:child_process";

const apps = ["apps/public-web", "apps/admin-web", "apps/student-web", "apps/teacher-web"];
for (const app of apps) {
  console.log(`\n>>> Building ${app}...`);
  execSync(`npm run build`, { cwd: app, stdio: "inherit" });
}
console.log("\nAll apps built.");
