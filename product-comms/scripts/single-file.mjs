#!/usr/bin/env node
/** Folds an artifact build into one HTML file: scripts, styles, fonts and
 *  the favicon become inline. Output: dist-artifact/bundle-product-hub.html */
import { readFileSync, writeFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const dir = new URL("../dist-artifact/", import.meta.url).pathname
let html = readFileSync(join(dir, "index.html"), "utf8")
const assets = readdirSync(join(dir, "assets"))
const js = readFileSync(join(dir, "assets", assets.find((f) => f.endsWith(".js"))), "utf8")
let css = readFileSync(join(dir, "assets", assets.find((f) => f.endsWith(".css"))), "utf8")
css = css.replace(/url\(\.\.\/fonts\/([^)]+)\)/g, (_, f) => `url(data:font/woff;base64,${readFileSync(join(dir, "fonts", f)).toString("base64")})`)
const fav = "data:image/svg+xml;base64," + readFileSync(join(dir, "favicon.svg")).toString("base64")
html = html
  .replace(/<script type="module" crossorigin src="[^"]+"><\/script>/, () => `<script type="module">${js.replace(/<\/script>/g, "<\\/script>")}</script>`)
  .replace(/<link rel="stylesheet" crossorigin href="[^"]+">/, () => `<style>${css}</style>`)
  .replace(/href="\.\/favicon\.svg"/, `href="${fav}"`)
writeFileSync(join(dir, "bundle-product-hub.html"), html)
console.log("wrote", (html.length / 1024).toFixed(0), "KB")
