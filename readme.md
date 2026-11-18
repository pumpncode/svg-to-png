# svg-to-png

Convert SVG files to PNG using a headless browser for pixel-perfect rendering.

## Why

Most SVG-to-PNG tools use librsvg or similar, which often renders SVGs differently than browsers do. This tool uses a real Chromium browser (via [Astral](https://jsr.io/@astral/astral)) to ensure the output matches what you see in your browser.

## Installation

```bash
deno add jsr:@pumpn/svg-to-png
```

## Usage

### CLI

```bash
deno task svg-to-png -i input.svg -o output.png
```

With resizing:

```bash
deno task svg-to-png -i input.svg -o output.png --width 512
deno task svg-to-png -i input.svg -o output.png --height 256
deno task svg-to-png -i input.svg -o output.png --width 512 --height 512
```

### Programmatic

```javascript
import svgToPng from "@pumpn/svg-to-png";

// Write a PNG file
await svgToPng({ svgPathOrText: "input.svg", pngPath: "output.png" });

// Get the PNG's bytes, from a file or from SVG code, without writing anything
const bytes = await svgToPng({
  svgPathOrText: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 10 10\"><circle cx=\"5\" cy=\"5\" r=\"4\"/></svg>",
  resizeWidth: 512
});
```

## Requirements

- [Deno](https://deno.land) 2.0+

## License

[BSD Zero Clause License](license.md)
