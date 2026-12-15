#!/bin/sh
set -eu
cd "$(dirname "$0")"
python=${PYTHON:-python3}
mkdir -p build/scratch build/shared
cp scratch/clips.txt build/scratch/
cd build
"$python" ../scratch/sound.py
"$python" ../scratch/beat.py
"$python" ../scratch/movie.py
"$python" ../scratch/party.py
ffmpeg -v error -y -i shared/Smash-Creble.mp4 -an -c copy scratch/start.mp4
ffmpeg -v error -y -f concat -i scratch/clips.txt -i scratch/song.wav -i scratch/beat.wav \
  -filter_complex '[1:a][2:a]concat=n=2:v=0:a=1[a]' -map 0:v -map '[a]' \
  -c:v copy -c:a aac -b:a 192k -movflags +faststart shared/Smash-Creble-67.mp4
