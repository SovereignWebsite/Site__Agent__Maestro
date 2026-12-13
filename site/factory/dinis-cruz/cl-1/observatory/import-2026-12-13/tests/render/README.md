# Local rendering fixture

The headless test uses Python 3, GTK 3, WebKitGTK 4.1 and Cairo. A minimal in-process Wayland display mock acknowledges presentation callbacks, with an anonymous socket pair connecting the two ends. There is no external display or listener. The fixture loads a self-contained local HTML string and calls WebKit's snapshot API on its visible region. Only use this with an offline test build whose CSP blocks remote content.

Run from this directory.

```sh
. env.sh
timeout 15 python -u shot.py ../obs/dist/index.html ../shots/screen.png 1366 1024 1800
```

Arguments are the HTML file, destination PNG, viewport width and height, settling time in milliseconds and an optional JS fixture file. If present, the fixture is inserted just before the closing body tag. Use document.title to return a brief test summary. The rendering mock has no attached keyboard or pointer, so GTK can emit a keyboard warning. Test actual gestures on real hardware.

## Tour recorder

Requires FFmpeg with libx264. From this directory, use a new output name.

```sh
. env.sh
timeout 480 python -u film.py ../obs/dist/index.html ../shots/Tour.mp4
ffprobe -v error -show_entries stream=width,height,nb_frames,duration,codec_name,pix_fmt ../shots/Tour.mp4
```

The default is a silent 15-second H.264 MP4, 1366×1024 at 20 fps. Options include `--width 1280 --height 800 --fps 24`. Width and height must be even and fps can range from 20 to 25. A temporary `.draft.mp4` is renamed only when the entire capture succeeds. If rendering is interrupted, use a new output name.

The shot list is in `tour.js`. Each sampled frame selects a scene and, where applicable, a point on its replay clock. The test waits for two animation callbacks before asking WebKit for the visible screen and sends its pixels directly to the video encoder. Only the replay clocks are set explicitly. Incidental animations can vary between renders. The fixture does not retrieve any external imagery or record audio.

The tour expects the following functions in the HTML build.

- `go(view)` selecting `galaxy`, `timeline`, `control`, `organisation` and `network`.
- `seek(fraction)` with a replay position from 0 through 1.
- A Galaxy `[data-routes]` control followed by `seekExchange(index)` with a continuous index from 0 through 10.
