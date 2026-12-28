import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

const vite = fileURLToPath(new URL("../node_modules/vite/bin/vite.js", import.meta.url));
const portals = [
  { app: "admin-web", base: "/" },
  { app: "student-web", base: "/portail-etudiant/" },
  { app: "teacher-web", base: "/portail-enseignant/" },
];

const servers = portals.map(({ app, base }) => {
  const cwd = fileURLToPath(new URL("../apps/" + app, import.meta.url));
  const env = { ...process.env, PORTAL_BASE: base };
  return spawn(process.execPath, [vite], { cwd, env, stdio: "inherit" });
});

let stopping = false;
function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  for (const server of servers) server.kill();
}

for (const server of servers) {
  server.on("error", (error) => {
    console.error(error);
    stop(1);
  });
  server.on("exit", (code) => stop(code || 1));
}
for (const signal of ["SIGINT", "SIGTERM", "SIGHUP"]) process.on(signal, () => stop(0));

// npm ne transmet pas SIGTERM au-delà de son shell : la disparition du parent vaut arrêt.
const parent = process.ppid;
setInterval(() => {
  if (process.ppid !== parent) stop(0);
}, 500).unref();
