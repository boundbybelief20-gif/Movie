# The Server That Never Shut Down: TikTok cut

`server-that-never-shut-down-tiktok.mp4` is the finished video: vertical 1080x1920, 30 fps, 4:07, with narration, music and burned-in captions. `script.md` is the script it was made from.

This story is fiction.

## How it was made

Everything in `source/` rebuilds the video.

1. `scenes.py` holds the narration lines for each scene.
2. `tts.py` reads the lines with [Piper](https://github.com/rhasspy/piper) text-to-speech into `vo/`. Set `PIPER` to the piper binary and `VOICE` to the voice model; the video uses `en-us-ryan-high`.
3. `timeline.py` times every scene and line from the voice lengths and writes `timeline.json`. Copy it into `web/`.
4. `audio.py` mixes the narration with generated background music into `mix.wav`.
5. `web/index.html` is the 3D scene, built with three.js, and draws the frame for any moment. Serve `web/` with `python3 -m http.server 8765`.
6. `render.js START END` saves frames START to END-1 into `frames/` with Playwright and headless Chromium. `snap.js` takes test shots at chosen seconds.
7. Join frames and sound with ffmpeg:

   ```
   ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav -c:v libx264 -crf 26 -pix_fmt yuv420p -c:a aac -shortest out.mp4
   ```

The fonts (Inter, VT323, Patrick Hand) are under the SIL Open Font License; three.js is MIT.
