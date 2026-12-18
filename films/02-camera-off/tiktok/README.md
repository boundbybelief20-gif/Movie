# Camera Off: TikTok cut

`camera-off-tiktok.mp4` is the finished video: vertical 1080x1920, 30 fps, 4:00, with narration, music and burned-in captions. `script.md` is the script it was made from.

This story is fiction.

## How it was made

Everything in `source/` rebuilds the video.

1. `scenes.py` holds the narration lines for each scene.
2. `tools/narrate.py` (at the top of the repo) reads the lines with the [Kokoro](https://github.com/thewh1teagle/kokoro-onnx) text-to-speech voice `af_heart` into `vo/`. Install it with `pip install kokoro-onnx soundfile`, download `kokoro-v1.0.onnx` and `voices-v1.0.bin` from that project's releases, and point `KOKORO_MODEL` and `KOKORO_VOICES` at them. Run it from this folder as `python3 ../../../tools/narrate.py source af_heart 0.95`, after making a `source/vo/` folder.
3. `timeline.py` times every scene and line from the voice lengths and writes `timeline.json`. Copy it into `web/`.
4. `audio.py` mixes the narration with generated background music and call-join chimes into `mix.wav`. The music swells when the signs flip.
5. `web/index.html` is the 3D scene, assembled from `prelude.js`, `body.js`, `capgrain.js` and `shots.js` (edit those, then paste them back into the page's module script), built with three.js, and draws the frame for any moment. Serve `web/` with `python3 -m http.server 8767`.
6. `render.js START END` saves frames START to END-1 into `frames/` with Playwright and headless Chromium. `snap.js` takes test shots at chosen seconds.
7. Join frames and sound with ffmpeg:

   ```
   ffmpeg -framerate 30 -i frames/f%05d.jpg -i mix.wav -c:v libx264 -crf 26 -pix_fmt yuv420p -c:a aac -shortest out.mp4
   ```

The fonts (Inter, VT323, Patrick Hand) are under the SIL Open Font License; three.js is MIT.
