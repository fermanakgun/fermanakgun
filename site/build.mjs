// Builds fakgun.io from README.md: README.md -> dist/index.html
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { marked } from "marked";

const md = readFileSync("README.md", "utf8");
const body = marked.parse(md);
const template = readFileSync("template.html", "utf8");
const year = new Date().getFullYear();

mkdirSync("dist", { recursive: true });
writeFileSync(
  "dist/index.html",
  template.replace("{{content}}", body).replace("{{year}}", String(year))
);
console.log("dist/index.html written");
