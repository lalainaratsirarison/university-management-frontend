import { spawnSync } from "node:child_process";

const apps = ["public-web", "admin-web", "student-web", "teacher-web", "student-mobile-web"];

for (const app of apps) {
  console.log(`\n=== Building ${app} ===`);
  const result = spawnSync("npm", ["run", "build", "--prefix", `apps/${app}`], {
    stdio: "inherit",
    shell: true,
  });
  if (result.status !== 0) {
    console.error(`Build failed for ${app}`);
    process.exit(result.status ?? 1);
  }
}
console.log("\nAll apps built successfully.");
