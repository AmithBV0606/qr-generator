const QRCode = require("qrcode");
const path = require("path");

// ─── CONFIGURATION ───────────────────────────────────────────────
const config = {
  // The content to encode (URL, text, phone number, etc.)
  data: "https://www.sktechnosys.in/",

  // Output file path (supports .png, .svg, .pdf)
  outputFile: path.join(__dirname, "qr_output.png"),

  // QR code options
  options: {
    type: "png", // 'png' | 'svg' | 'utf8'
    width: 400, // Width in pixels
    margin: 2, // Quiet zone margin (blocks)
    color: {
      dark: "#000000", // Foreground (module) color
      light: "#ffffff", // Background color
    },
    errorCorrectionLevel: "H", // L | M | Q | H (H = highest, best for logos)
  },
};
// ─────────────────────────────────────────────────────────────────

async function generateQR() {
  try {
    await QRCode.toFile(config.outputFile, config.data, config.options);
    console.log(`✅ QR code saved to: ${config.outputFile}`);
  } catch (err) {
    console.error("❌ Failed to generate QR code:", err);
    process.exit(1);
  }
}

generateQR();
