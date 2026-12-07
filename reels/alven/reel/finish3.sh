#!/bin/sh
# Join the v3 (30 s) scenes with the two logo-finale parts, lay real embers over the logo, grade (studio playbook), then make the review copies.
# Run from reels/alven. Needs out/reel2/scenes3-raw.mp4, finA.mp4, finB.mp4, reel/f/sparks-up.mp4 and the local song.
set -e
O=out/reel2; LUT=../../../video-studio/02_templates/luts/clean_commercial.cube
ffmpeg -v error -y -i $O/scenes3-raw.mp4 -i $O/finA.mp4 -i $O/finB.mp4 -i reel/f/sparks-up.mp4 -filter_complex "\
[0][1][2]concat=n=3:v=1:a=0,fps=30,format=gbrp[j];\
[3]trim=duration=3.91,setpts=PTS-STARTPTS,eq=brightness=-0.04:contrast=1.25:saturation=1.1,fade=t=in:st=0:d=0.5,fade=t=out:st=3.1:d=0.8,tpad=start_duration=26.9:color=black,fps=30,format=gbrp[s];\
[j][s]blend=all_mode=screen:all_opacity=0.85,\
curves=master='0/0.035 0.12/0.15 0.5/0.52 1/0.92',split[a][b];[b]lut3d=file='$LUT'[l];[a][l]blend=all_mode=normal:all_opacity=0.35,\
noise=alls=4:allf=t,format=yuv420p[v]" -map "[v]" -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p \
-color_primaries bt709 -color_trc bt709 -colorspace bt709 -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1 \
-movflags +faststart -t 30.81 $O/Alven-Hype-Reel-v3-30s-silent.mp4
ffmpeg -v error -y -i $O/Alven-Hype-Reel-v3-30s-silent.mp4 -ss 31.42 -t 30.81 -i song/veezha-veera.mp3 -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=30.0:d=0.81" -c:a aac -b:a 192k -shortest -movflags +faststart $O/Alven-Hype-Reel-v3-30s-REVIEW-with-song.mp4
ffmpeg -v error -y -i $O/Alven-Hype-Reel-v3-30s-REVIEW-with-song.mp4 -vf scale=720:1280 -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 128k -movflags +faststart $O/Alven-Hype-Reel-v3-30s-REVIEW-with-song-phone.mp4
ls -la $O
