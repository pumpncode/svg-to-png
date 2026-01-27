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

await svgToPng("input.svg", "output.png");

// With options
await svgToPng("input.svg", "output.png", {
  resizeWidth: 512,
  resizeHeight: 512,
  compress: true // uses oxipng (default: true)
});
```

## Requirements

- [Deno](https://deno.land) 2.0+
- [oxipng](https://github.com/shssoichiro/oxipng) (optional, for PNG compression)

## License

[BSD Zero Clause License](license.md)
