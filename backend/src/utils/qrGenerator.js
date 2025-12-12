// Utility to generate QR codes

import QRCode from "qrcode";

// Generates a QR code as a data URL (base64 image)
export async function generateQRCode(text) {
    try {
        const url = await QRCode.toDataURL(text);
        return url;
    }
    catch (err) {
        console.error("QR Generation Error:", err);
        throw new Error("Failed to generate QR code");
    }
}