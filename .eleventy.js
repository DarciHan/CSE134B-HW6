module.exports = function(eleventyConfig) {

    eleventyConfig.addPassthroughCopy("style.css");
    eleventyConfig.addPassthroughCopy("theme.js");
    eleventyConfig.addPassthroughCopy("form.js");
    eleventyConfig.addPassthroughCopy("cat-facts.js");

    eleventyConfig.addPassthroughCopy("knitting.jpg");
    eleventyConfig.addPassthroughCopy("knitting.webp");
    eleventyConfig.addPassthroughCopy("audio.mp3");
    eleventyConfig.addPassthroughCopy("video.mp4");

    eleventyConfig.addPassthroughCopy({
    "_data/availability.json": "availability.json"
});

    eleventyConfig.addPassthroughCopy("peer-support.js");

    eleventyConfig.ignores.add("README.md");

    return {
        htmlTemplateEngine: "njk",
        dir: {
            input: ".",
            includes: "_includes",
            output: "_site"
        }
    };
};