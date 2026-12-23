#!/bin/zsh

input="$1"
magick "$input" -resize x240 "${input:r}-240p.${input:e}"
