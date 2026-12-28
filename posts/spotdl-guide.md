---
title: How to use spotdl
date: 2026-11-29
tags: posts
layout: index-layout.html
---

# {{title}}

{{ date | readableDate }}

If you wanna easyly ~~download~~ get music with automatic metadata a nice option is to use [spotdl](https://spotdl.readthedocs.io/en/latest/).
It uses [ytdlp](https://github.com/yt-dlp/yt-dlp) to download music and the SpotifyAPI to embed metadata into the files it downloads.
I'm gonna explain how to use the web interface as well as some cli commands.

You can read [https://spotdl.readthedocs.io/en/latest/installation/](https://spotdl.readthedocs.io/en/latest/installation/) to get the spotdl executable.
This guide will help you setup spotdl in a more convenient way, as well as providing help about the spotify-API.

## Configuration file

After you have the spotdl executable ready, the first thing is to execute a command to generate the configuration file.
Check out the spotdl documentation: [https://spotdl.readthedocs.io/en/latest/usage/#config-file](https://spotdl.readthedocs.io/en/latest/usage/#config-file), after that go ahead and open it, we will be editing some things.

The first entry to update is the "output", depending of how and where you want your music stored, it will change. In my case I configured it like this:

```
    ...
    "output": "/home/jhxnt/Música/{artist}/{album}/{title}.{output-ext}",
    ...
```

This will make spotdl store the songs inside my Music folder, using one folder per artist and storing album folders inside each artist.
Go ahead and configure it how you like it, I recommend using this same configuration, but be careful and write the actual path for your music folder since it is different depending on your operating system. Check out the docs to know more options.

> You can skip creating a spotify developer app if someone can provide you their credentials.

Next step is to get spotify-api credentials. Spotify restricted the use of their api only to subscribers.
Check the [developer portal](https://developer.spotify.com/documentation/web-api) and follow the guide on how to get the access tokens.
You will need a `client_id` and a `client_secret`.

In the spotdl configuration file, add your credentials at the start, should look something like:

```
{
    "client_id": "0c5ebxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    "client_secret": "5a4efxxxxxxxxxxxxxxxxxxxxxxxxxxx",

    ...

    "output": "/home/jhxnt/Música/{artist}/{album}/{title}.{output-ext}",

    ...
}
```

After this we are all ready to start doing commands.

## Commands and downloading

You have two options for downloading music, the web-ui or the commands in the terminal.
To open the web-ui you will have to just execute the spotdl executable, just double-click on it and 
it will open a new tab on your default browser. Read the web-ui docs: [https://spotdl.readthedocs.io/en/latest/usage/#web-ui-user-interface](https://spotdl.readthedocs.io/en/latest/usage/#web-ui-user-interface)

The other option is to use the terminal and execute the following command:

```
./spotdl --format mp3 https://open.spotify.com/intl-es/album/00ccg0F2r512qr09ahK46C
```

The first part is the spotdl executable you downloaded, remember to open the terminal on the folder this file is located at.
Each part of the command explained:

- `./spotdl`, to start the command, the name will be different depending on how you saved it. (on windows, use backslash instead, like: `.\spotdl-...-win32.exe` for example).
- `--format mp3`, this is the extension and type of file the songs will be, you can also use something like `flac`.
- finally paste the spotify link to the song, album or playlist.

After the command is finished check out the folder you configured and check that the songs are there, usually if the output of the command is all green it means there were no errors.
If spotdl could not find a song, or there was a weird error the output will be red, you can re-run the command to make sure it downloads everything.

> Some other times, you may also find useful to just paste the youtube music link, I should also work in case spotdl can't find it using the spotify-api

Well that's it, bye.
