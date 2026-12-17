---
title: Home
layout: index-layout.html
templateEngineOverride: njk,md
---
{% from "post-list.njk" import postList %}

Hi, I'm Jhona. If I feel like, I'll post something here.

---

**Things I've made or been working on lately:**

- [A toy text editor I made](https://github.com/jhxnnat/red)
- [C string library inpired by sds](https://github.com/jhxnnat/strlib)
- [This website](https://github.com/jhxnnat/website)
- [Some Obsidian Plugin](https://github.com/jhxnnat/obsidian-wallabag-sync)

---

## Blogs

{{ postList(collections.blog, "blog-list") }}
