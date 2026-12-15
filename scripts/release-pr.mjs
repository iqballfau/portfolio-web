/* =========================================================
   npm run release:pr [-- --dry-run] [--branch <name>] [--base <name>] [--title "<text>"]
   1. checks: on the branch, branch is not the base, working tree clean,
      remote "origin" on GitHub, gh installed and able to reach the repo;
   2. npm run build (must not change any file), npm run verify,
      npm run check:upwork-terms;
   3. git push -u origin <branch>  (never --force, never to the base);
   4. opens a DRAFT pull request <branch> → <base>, or, if one is open,
      updates its description and prints its status and checks.
   It never merges. gh's own login is used; no token is read or printed.
   GitHub is called through `gh api` (REST), which works without GraphQL.
   --dry-run runs the checks, build and tests and prints what would be
   pushed and sent, without pushing or touching the pull request.
   ========================================================= */
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const args = process.argv.slice(2);
const opt = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const DRY = args.includes("--dry-run");
const BRANCH = opt("branch", "content/case-studies");
const BASE = opt("base", "main");
const TITLE = opt("title", `Konten: studi kasus dan penyelarasan Upwork (${BRANCH})`);

const log = (...a) => console.log("[release:pr]", ...a);
function stop(msg) {
  console.error(`[release:pr] STOP: ${msg}`);
  process.exit(1);
}
function run(cmd, cmdArgs, { capture = false, allowFail = false } = {}) {
  const r = spawnSync(cmd, cmdArgs, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: capture ? ["ignore", "pipe", "pipe"] : "inherit",
  });
  if (r.error && !allowFail) stop(`${cmd} not available (${r.error.code})`);
  if (r.status !== 0 && !allowFail) stop(`${cmd} ${cmdArgs.join(" ")} failed (exit ${r.status})${capture ? `\n${r.stderr || r.stdout}` : ""}`);
  return { ok: r.status === 0, out: (r.stdout || "").trim(), err: (r.stderr || "").trim() };
}
const git = (...a) => run("git", a, { capture: true }).out;
const gh = (...a) => run("gh", a, { capture: true, allowFail: true });

/* ---------- 1. Preconditions ---------- */
const current = git("rev-parse", "--abbrev-ref", "HEAD");
if (current !== BRANCH) stop(`checked-out branch is "${current}", expected "${BRANCH}" (use --branch)`);
if (BRANCH === BASE || ["main", "master"].includes(BRANCH)) stop(`refusing to release from "${BRANCH}"`);
if (git("status", "--porcelain")) stop("working tree is not clean: commit or stash first");

const remote = run("git", ["remote", "get-url", "origin"], { capture: true, allowFail: true });
if (!remote.ok) stop('no git remote "origin"');
const m = /github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?\/?$/.exec(remote.out);
if (!m) stop("origin is not a GitHub repository");
const [, OWNER, REPO] = m;
const REPO_API = `repos/${OWNER}/${REPO}`;

const ghVersion = gh("--version");
let ghReady = false;
if (!ghVersion.ok) {
  if (!DRY) stop("GitHub CLI (gh) is not installed: https://cli.github.com, then `gh auth login`");
  log("gh not installed (dry run continues)");
} else {
  const probe = gh("api", REPO_API, "--jq", ".full_name");
  ghReady = probe.ok;
  if (!ghReady && !DRY) stop(`gh cannot access ${OWNER}/${REPO}: run \`gh auth login\` (${probe.err.split("\n")[0]})`);
  log(ghReady ? `gh can access ${OWNER}/${REPO}` : `gh cannot access ${OWNER}/${REPO} (dry run continues)`);
}

/* ---------- 2. Build, verify, Upwork terms ---------- */
log("npm run build");
run("npm", ["run", "build", "--silent"]);
if (git("status", "--porcelain")) stop("the build changed files: commit the build output first");

log("npm run verify");
const verify = run("npm", ["run", "verify", "--silent"], { capture: true, allowFail: true });
const verifyLine = verify.out.split("\n").filter((l) => /checks passed/.test(l)).pop() || "(no summary)";
const verifyWarnings = verify.out.split("\n").filter((l) => l.includes("⚠")).map((l) => l.trim());
if (!verify.ok) {
  console.log(verify.out.split("\n").filter((l) => l.includes("✗")).join("\n"));
  stop(`verify failed: ${verifyLine}`);
}
log(verifyLine);

log("npm run check:upwork-terms");
const terms = run("npm", ["run", "check:upwork-terms", "--silent"], { capture: true, allowFail: true });
const termsLine = terms.out.split("\n").filter((l) => /check:upwork-terms:/.test(l)).pop() || "(no summary)";
if (!terms.ok) {
  console.log(terms.out.split("\n").filter((l) => l.includes("✗")).join("\n"));
  stop(`Upwork terms check failed: ${termsLine}`);
}
log(termsLine);

/* ---------- 3. PR description ---------- */
run("git", ["fetch", "--quiet", "origin", BASE], { capture: true, allowFail: true });
const baseRef = run("git", ["rev-parse", "--verify", `origin/${BASE}`], { capture: true, allowFail: true }).ok ? `origin/${BASE}` : BASE;
const commits = git("log", "--format=- %h %s", `${baseRef}..HEAD`) || "- (no commits ahead of base)";
const files = git("diff", "--stat", `${baseRef}...HEAD`).split("\n").pop() || "";
const todoPath = join(ROOT, "CONTENT_TODO.md");
const todo = existsSync(todoPath) ? readFileSync(todoPath, "utf8") : "";
const open = todo.split("\n").filter((l) => /MENUNGGU SAYA/.test(l) && /^\s*(?:\d+\.|-|#)/.test(l)).map((l) => `- ${l.replace(/^[\s#\-\d.]+/, "").trim()}`);
const body = [
  "## Ringkasan perubahan",
  "",
  commits,
  "",
  files ? `\`${files.trim()}\`` : "",
  "",
  "## Hasil pemeriksaan",
  "",
  `- verify: ${verifyLine}`,
  ...verifyWarnings.map((w) => `  - ${w}`),
  `- check:upwork-terms: ${termsLine.replace(/^check:upwork-terms:\s*/, "")}`,
  "",
  `## Menunggu pemilik (CONTENT_TODO.md, ${open.length} item)`,
  "",
  ...(open.length ? open : ["- tidak ada"]),
  "",
  "PR ini dibuat oleh `npm run release:pr` sebagai draft. Tidak di-merge otomatis.",
].join("\n");

/* ---------- 4. Push and pull request ---------- */
if (DRY) {
  log(`DRY RUN: would run  git push -u origin ${BRANCH}  (no --force)`);
  log(`DRY RUN: would open or update a draft PR ${BRANCH} → ${BASE} on ${OWNER}/${REPO}`);
  log(`DRY RUN: title: ${TITLE}`);
  console.log("\n----- PR body -----\n" + body + "\n-------------------");
  process.exit(0);
}

log(`git push -u origin ${BRANCH}`);
run("git", ["push", "-u", "origin", `${BRANCH}:refs/heads/${BRANCH}`]);

const tmp = mkdtempSync(join(tmpdir(), "release-pr-"));
const bodyFile = join(tmp, "body.md");
writeFileSync(bodyFile, body);
try {
  const list = gh("api", `${REPO_API}/pulls?state=open&base=${BASE}&head=${OWNER}:${BRANCH}`, "--jq", ".[0] | select(.) | [.number, .html_url, .draft] | @tsv");
  if (!list.ok) stop(`could not list pull requests: ${list.err.split("\n")[0]}`);
  let number, url;
  if (list.out) {
    [number, url] = list.out.split("\t");
    const upd = gh("api", "-X", "PATCH", `${REPO_API}/pulls/${number}`, "-F", `body=@${bodyFile}`, "--jq", ".html_url");
    if (!upd.ok) stop(`could not update PR #${number}: ${upd.err.split("\n")[0]}`);
    log(`updated existing PR #${number}: ${url}`);
  } else {
    const created = gh("api", "-X", "POST", `${REPO_API}/pulls`, "-f", `title=${TITLE}`, "-f", `head=${BRANCH}`, "-f", `base=${BASE}`, "-F", "draft=true", "-F", `body=@${bodyFile}`, "--jq", "[.number, .html_url] | @tsv");
    if (!created.ok) stop(`could not create the PR: ${created.err.split("\n")[0]}`);
    [number, url] = created.out.split("\t");
    log(`created draft PR #${number}: ${url}`);
  }
  const sha = git("rev-parse", "HEAD");
  const pr = gh("api", `${REPO_API}/pulls/${number}`, "--jq", '"state: \\(.state), draft: \\(.draft), mergeable: \\(.mergeable_state)"');
  if (pr.ok) log(pr.out);
  const checks = gh("api", `${REPO_API}/commits/${sha}/check-runs`, "--jq", '.check_runs[] | "  \\(.name): \\(.status) \\(.conclusion // "")"');
  log(checks.ok && checks.out ? `checks for ${sha.slice(0, 7)}:\n${checks.out}` : "checks: none reported yet (CI starts after the push)");
} finally {
  rmSync(tmp, { recursive: true, force: true });
}
