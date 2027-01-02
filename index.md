---
title: Jhona's Webite
layout: index-layout.html
templateEngineOverride: njk,md
---

{% from "music-list.njk" import musicList %}

# {{title}}

#### **[Warning: WIP website]**

Hi, I'm Jhona. If I feel like, I'll post something here. My interest are linux, servers, minecraft and music.

---

## Info
### Some data about me
- I was a music student some years ago and thanks to that I learned to play several instruments. Even tho my skill have been degrading over time (a lot), I can still play some instruments like Clarinet, Sax, and a bunch of other instruments.
- My favorite videogame ever is Hollow Knight (Silksong too)
- I love to read about technical stuff I don't understant a little.
- [GNOME](https://www.gnome.org) is my favorite ui ever of all operating systems (for now).
- My favorite song and music group changes at least once a month.
- I use to collect lots links and content from the web.

### Contact
- email: [jhonadav@tutamail.com](mailto:Jhonadav@tutamail.com)
- codeberg: [https://codeberg.org/jhxnnat](https://codeberg.org/jhxnnat)
- github: [https://github.com/jhxnnat](https://github.com/jhxnnat)
- tangled: [@jhx.homes](https://tangled.org/jhx.homes)
- bluesky: [@jhx.homes](https://bsky.app/profile/jhx.homes)
- fedi: [@jhxnnat@mastodon.social](https://mastodon.social/@jhxnnat)

---

## Weekly Top Tracks

{{ musicList(music) }}
