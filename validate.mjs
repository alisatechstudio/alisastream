import fs from "fs";

const filePath = "/d/WEBSITES/GitHub/Alisa Movies/blog/new-releases-this-week.html";
const content = fs.readFileSync(filePath, "utf8");

// 1. JSON-LD checks
const scripts = [];
const regex = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi;
let match;
while ((match = regex.exec(content)) !== null) {
  scripts.push(match[1]);
}
console.log("JSON-LD blocks found:", scripts.length);
scripts.forEach((s, i) => {
  try {
    const parsed = JSON.parse(s);
    console.log("Block " + i + " parsed successfully.");
    if (parsed["@graph"]) {
      parsed["@graph"].forEach(item => {
        console.log(" - Graph item type:", item["@type"]);
        if (item["@type"] === "BreadcrumbList") {
          console.log("   BreadcrumbList items:", item.itemListElement ? item.itemListElement.length : 0);
        }
        if (item["@type"] === "BlogPosting") {
          console.log("   BlogPosting datePublished:", item.datePublished, "dateModified:", item.dateModified);
          console.log("   BlogPosting headline:", !!item.headline, "author:", !!item.author, "publisher:", !!item.publisher);
        }
        if (item["@type"] === "ItemList") {
          console.log("   ItemList items:", item.itemListElement ? item.itemListElement.length : 0);
        }
        if (item["@type"] === "FAQPage") {
          console.log("   FAQPage questions count:", item.mainEntity ? item.mainEntity.length : 0);
        }
      });
    }
  } catch(e) {
    console.error("Block " + i + " failed to parse: " + e.message);
  }
});