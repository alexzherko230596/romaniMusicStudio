const fs = require("node:fs");
const { JSDOM } = require("jsdom");
const services = require("./src/services.json");
const template = fs.readFileSync("build/index.html", "utf8");
const origin = "https://romanistudio.art";

for (const slug of ["", ...services.map(item => item.slug)]) {
    const url = origin + "/" + (slug ? slug + "/" : "");
    const dom = new JSDOM(template, {url, runScripts: "outside-only"});
    const { document } = dom.window;
    dom.window.__PRERENDER__ = true;
    for (const script of document.querySelectorAll("script[src]")) {
        const src = new URL(script.src);
        if (src.origin === origin && src.pathname.startsWith("/static/js/")) {
            dom.window.eval(fs.readFileSync("build" + src.pathname, "utf8"));
        }
    }
    if (document.querySelectorAll("h1").length !== 1 ||
        document.querySelector('link[rel="canonical"]').href !== url ||
        (slug ? !document.querySelector(".service-info") :
            !document.querySelector("address") || !document.querySelector(".stats").textContent.includes("10+"))) {
        throw new Error("Missing content for " + url);
    }
    // Never submit contact data via GET before React starts.
    document.querySelectorAll("form").forEach(form => form.remove());
    const dir = "build/" + slug;
    fs.mkdirSync(dir, {recursive: true});
    fs.writeFileSync(dir + "/index.html", dom.serialize());
    dom.window.close();
}
