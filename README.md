# QR Generator

A small Node.js script that generates a QR code image from a configurable string (URL, text, phone number, etc.) using the [`qrcode`](https://www.npmjs.com/package/qrcode) library.

The encoded value, output path, dimensions, colors, and error correction level are set in the `config` object at the top of `index.js`.

## Requirements

- Node.js (any recent LTS version)

## Install

```bash
npm install
```

## Run

```bash
node index.js
```

This writes the QR code to `qr_output.png` in the project directory.

## Configuration

Edit the `config` object in `index.js` to change:

- `data` — the content to encode
- `outputFile` — destination path (`.png`, `.svg`, or `.pdf`)
- `options.width` — image width in pixels
- `options.margin` — quiet-zone margin
- `options.color.dark` / `options.color.light` — foreground/background colors
- `options.errorCorrectionLevel` — `L`, `M`, `Q`, or `H`
