#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const MANIFEST = ".claude/.ai-toolkit-manifest.json";

function uninstall() {
  if (!fs.existsSync(MANIFEST)) return;

  const manifest = JSON.parse(fs.readFileSync(MANIFEST, "utf8"));

  manifest.files.forEach(f => {
    if (fs.existsSync(f)) fs.rmSync(f, { force: true });
  });

  fs.rmSync(MANIFEST, { force: true });
}

uninstall();