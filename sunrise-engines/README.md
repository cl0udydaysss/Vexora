# SunriseOS engines

SunriseOS.html loads these files to run and convert programs. Keep this folder next to it.

- `win.js`: SunWin 2, a small Windows engine by Cloud Studios for 64-bit (x64) and 32-bit (x86) programs. The processor is `cpu.c`, compiled to WebAssembly and stored inside `win.js`. `example.exe` is a test game for it, and `example.c` is its source.
- `dos.js`: the page around the DOS engine, by Cloud Studios.
- `emulators.js`, `wdosbox.*`, `wlibzip.*`: js-dos emulators 8.5.3, GPL-2.0, https://github.com/js-dos/emulators. Pages converted from DOS programs contain this engine, so the GPL applies to it there too.
- `ruffle.js`, `ruffle_web*.wasm`: Ruffle 0.8.0, MIT or Apache-2.0, https://github.com/ruffle-rs/ruffle
