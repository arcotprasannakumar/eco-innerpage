const fs = require("node:fs");
const path = require("node:path");

// Vite (v8+) runs `exec("net use")` during Windows path optimization. In some
// locked-down environments, creating stdout/stderr pipes fails with EPERM,
// which prevents Vite from starting at all. This patch swaps that call for a
// temp-file redirect fallback that avoids pipes.

const target = path.join(
  process.cwd(),
  "node_modules",
  "vite",
  "dist",
  "node",
  "chunks",
  "node.js"
);

if (!fs.existsSync(target)) {
  process.exit(0);
}

const src = fs.readFileSync(target, "utf8");
if (src.includes("vite-net-use-") || src.includes("PATCHED: net use")) {
  process.exit(0);
}

const needle = '\texec("net use", (error, stdout) => {';
const start = src.indexOf(needle);
if (start === -1) {
  console.warn("[patch-vite] Could not find net use exec block; skipping.");
  process.exit(0);
}

// Find the end of the `exec(...);` block (the first line that starts with "\t});").
const end = src.indexOf("\t});\n", start);
if (end === -1) {
  console.warn("[patch-vite] Could not find end of net use exec block; skipping.");
  process.exit(0);
}

const replacement =
  '\t// PATCHED: net use without pipes (EPERM workaround)\n' +
  "\tconst applyNetUse = (stdout) => {\n" +
  '\t\tconst lines = stdout.split("\\n");\n' +
  "\t\tfor (const line of lines) {\n" +
  "\t\t\tconst m = parseNetUseRE.exec(line);\n" +
  "\t\t\tif (m) windowsNetworkMap.set(m[2], m[1]);\n" +
  "\t\t}\n" +
  "\t\tif (windowsNetworkMap.size === 0) safeRealpathSync = fs.realpathSync.native;\n" +
  "\t\telse safeRealpathSync = windowsMappedRealpathSync;\n" +
  "\t};\n" +
  "\ttry {\n" +
  '\t\texec("net use", (error, stdout) => {\n' +
  "\t\t\tif (error) return;\n" +
  "\t\t\tapplyNetUse(stdout);\n" +
  "\t\t});\n" +
  "\t\treturn;\n" +
  "\t} catch {\n" +
  "\t}\n" +
  "\ttry {\n" +
  '\t\tconst tmpFile = path.join(os.tmpdir(), `vite-net-use-${process.pid}-${Date.now()}.txt`);\n' +
  '\t\tconst shell = process.env.ComSpec || "cmd.exe";\n' +
  '\t\tchildProcess.spawnSync(shell, ["/d", "/s", "/c", `net use > "${tmpFile}"`], { stdio: "ignore", windowsHide: true });\n' +
  '\t\tconst stdout = fs.readFileSync(tmpFile, "utf8");\n' +
  "\t\ttry {\n" +
  "\t\t\tfs.unlinkSync(tmpFile);\n" +
  "\t\t} catch {\n" +
  "\t\t}\n" +
  "\t\tapplyNetUse(stdout);\n" +
  "\t} catch {\n" +
  "\t\tsafeRealpathSync = fs.realpathSync.native;\n" +
  "\t}\n";

const patched = src.slice(0, start) + replacement + src.slice(end + "\t});\n".length);
fs.writeFileSync(target, patched, "utf8");
console.log("[patch-vite] Patched Vite Windows realpath helper.");

