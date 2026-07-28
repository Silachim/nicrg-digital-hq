import { execSync } from "node:child_process";

const checks = [
  {
    name: "TypeScript",
    command: "npx tsc --noEmit",
  },
  {
    name: "ESLint",
    command: "npx next lint",
  },
  {
    name: "Next Build",
    command: "npm run build",
  },
];

console.log("\nNICRG Project Health Check\n");

checks.forEach((check) => {
  try {
    console.log(`Checking ${check.name}...`);
    execSync(check.command, { stdio: "inherit" });
    console.log(`✔ ${check.name} Passed\n`);
  } catch {
    console.log(`✖ ${check.name} Failed\n`);
  }
});

console.log("Health check completed.");