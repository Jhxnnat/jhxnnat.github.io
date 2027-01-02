---
title: Home
layout: index-layout.html
templateEngineOverride: njk,md
---
{% from "post-list.njk" import postList %}

**[Warning: WIP website]**

Hi, I'm Jhona. If I feel like, I'll post something here. My interest are technology, programming, the linux desktop and servers, minecraft building, and mistery stuff.

---

## Recent things

{{ postList(collections.posts) }}
