#!/usr/bin/env bash
set -euo pipefail

WIDTH=1200
QUALITY=82
DEST=static

if [[ $# -ne 1 ]]; then
    echo "usage: $0 <image-file-or-directory>" >&2
    exit 1
fi

if [[ ! -e "$1" ]]; then
    echo "error: no such file or directory: $1" >&2
    exit 1
fi

convert_one() {
    local file="$1"
    local rel out
    rel="${file#./}"
    rel="${rel#assets/}"
    out="$DEST/${rel%.*}.webp"

    mkdir -p -- "$(dirname -- "$out")"
    magick "$file" -auto-orient -resize "${WIDTH}x>" -strip -quality "$QUALITY" "$out"
    echo "$file -> $out"
}

if [[ -d "$1" ]]; then
    find "$1" -type f \( \
        -iname '*.png' -o -iname '*.jpg' -o \
        -iname '*.jpeg' -o -iname '*.webp' \
    \) -print0 |
        while IFS= read -r -d '' file; do
            convert_one "$file"
        done
else
    convert_one "$1"
fi
