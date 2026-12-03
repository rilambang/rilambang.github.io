#!/bin/sh
# Renders post motions: sh motion/remotion/render.sh <id>...
# Needs remotion and react in a node_modules at the repo root (never committed), and ffmpeg.
# Writes the 60 fps mp4, the jpg poster (the recap, for no-JS and reduced motion) and a GIF
# for Medium's importer, which drops <video>. GIF cannot hold 60 fps, so it is 12.5.
set -e
cd "$(dirname "$0")/../.."
out=site/assets/motion
for id in "$@"; do
  npx --no-install remotion render "motion/remotion/$id.tsx" "$id" "$out/$id.mp4" --codec=h264 --crf=23 --muted
  # one second before the end: the recap, fully drawn
  ffmpeg -y -v error -sseof -1 -i "$out/$id.mp4" -frames:v 1 -q:v 3 "$out/$id.jpg"
  ffmpeg -y -v error -i "$out/$id.mp4" -vf "fps=12.5,scale=720:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none" -loop 0 "$out/$id.gif"
done
