import { spawnSync } from "node:child_process";

const apps = ["public-web", "admin-web", "student-web", "teacher-web", "student-mobile-web"];
const command = process.argv[2] ?? "typecheck";

if (command === "typecheck") {
  for (const app of apps) {
    console.log(`\n=== Typecheck ${app} ===`);
    const result = spawnSync("npm", ["run", "typecheck", "--prefix", `apps/${app}`], {
      stdio: "inherit",
      shell: true,
    });
    if (result.status !== 0) {
      console.error(`Typecheck failed for ${app}`);
      process.exit(result.status ?? 1);
    }
  }
  console.log("\nAll apps typechecked successfully.");
}
