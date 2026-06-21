#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const TARGET = ".claude";
const MANIFEST = ".claude/.ai-toolkit-manifest.json";

function ensureDir(p) {
  if (!fs.existsSync(p)) fs.mkdirSync(p, { recursive: true });
}

function copyRecursive(src, dest, manifest) {
  const stat = fs.statSync(src);

  if (stat.isDirectory()) {
    ensureDir(dest);
    fs.readdirSync(src).forEach(f =>
      copyRecursive(path.join(src, f), path.join(dest, f), manifest)
    );
  } else {
    ensureDir(path.dirname(dest));
    fs.copyFileSync(src, dest);
    manifest.files.push(dest);
  }
}

function install() {
  const projectRoot = process.cwd();
  const targetRoot = path.join(projectRoot, TARGET);

  ensureDir(targetRoot);

  const manifest = { version: "0.1.0", files: [] };

  copyRecursive(path.join(__dirname, "skills"), path.join(targetRoot, "skills"), manifest);
  copyRecursive(path.join(__dirname, "rules"), path.join(targetRoot, "rules"), manifest);

  fs.writeFileSync(path.join(projectRoot, MANIFEST), JSON.stringify(manifest, null, 2));
}

install();