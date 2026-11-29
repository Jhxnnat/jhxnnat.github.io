---
title: Blogs
layout: index-layout.html
---

## {{title}} Posts

{%- for post in collections.blog %}
- [{{ post.data.title }}]({{ post.url}})
{%- endfor %}

