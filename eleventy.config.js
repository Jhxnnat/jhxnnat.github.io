// 11ty config

import { readFileSync } from "node:fs";

export default async function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("bundle.css");
    eleventyConfig.addPassthroughCopy("static");

    eleventyConfig.addGlobalData("music", () => {
        try {
            return JSON.parse(readFileSync("static/data/music.json", "utf8"));
        } catch {
            return null;
        }
    });
    eleventyConfig.addWatchTarget("static/data/music.json");

    const newestFirst = (a, b) => 
        (b.date - a.date) || a.inputPath.localeCompare(b.inputPath);

    for (const tag of ["posts", "links"]) {
        eleventyConfig.addCollection(tag, (collectionApi) =>
            collectionApi.getFilteredByTag(tag).sort(newestFirst)
        );
    }

    eleventyConfig.addFilter("readableDate", (value, locale = "en-US") => {
        if (!value) return "";
        return new Intl.DateTimeFormat(locale, {
            dateStyle: "long",
            timeZone: "UTC",
        }).format(new Date(value));
    });

    eleventyConfig.addFilter("isoDate", (value) => {
        if (!value) return "";
        const date = new Date(value);
        const year = date.getUTCFullYear();
        const month = String(date.getUTCMonth() + 1).padStart(2, "0");
        const day = String(date.getUTCDate()).padStart(2, "0");
        return `${year}-${month}-${day}`;
    });
};

// This named export is optional
export const config = {
    dir: {
        //input: ".",
        output: "_site"
    },
    htmlTemplateEngine: "njk"
};


