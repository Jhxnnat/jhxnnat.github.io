// 11ty config

export default async function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("bundle.css");
    eleventyConfig.addPassthroughCopy("static/fonts/terminal-grotesque.ttf");

    const newestFirst = (a, b) => 
        (b.date - a.date) || a.inputPath.localeCompare(b.inputPath);

    for (const tag of ["blog", "links", "minecraft", "guide"]) {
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
};

// This named export is optional
export const config = {
    dir: {
        //input: ".",
        output: "_site"
    },
    htmlTemplateEngine: "njk"
};


