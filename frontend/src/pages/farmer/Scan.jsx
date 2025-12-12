import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Html5Qrcode, Html5QrcodeSupportedFormats, Html5QrcodeScannerState } from "html5-qrcode";
import api from "../../api/apiClient";

export default function Scan() {
    const navigate = useNavigate();
    const [error, setError] = useState("");

    // We use this to hold the instance
    const scannerRef = useRef(null);

    useEffect(() => {
        const qrRegionId = "qr-reader";

        // 1. Initialize the scanner only once
        if (!scannerRef.current) {
            scannerRef.current = new Html5Qrcode(qrRegionId, {
                formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
                verbose: false
            });
        }

        const html5QrCode = scannerRef.current;

        const onScanSuccess = async (decodedText) => {
            console.log("QR Code Detected:", decodedText);

            try {
                // Pause instead of stop to keep UI stable
                if (html5QrCode.getState() === Html5QrcodeScannerState.SCANNING) {
                    await html5QrCode.pause(true);
                }
            } catch (err) {
                console.warn("Failed to pause scanner", err);
            }

            try {
                const response = await api.post("/verify/qr", {
                    qrCode: decodedText,
                });

                await cleanupScanner(); // Stop camera before moving

                navigate("/farmer/result", {
                    state: {
                        success: true,
                        batch: response.data.batch,
                    },
                });
            } catch (err) {
                console.error("Verification failed", err);
                const isInvalidQR = err.response && err.response.status === 404;

                await cleanupScanner(); // Stop camera

                navigate("/farmer/result", {
                    state: {
                        success: false,
                        error: isInvalidQR
                            ? "Invalid or unrecognized QR code"
                            : "Server error during verification",
                    },
                });
            }
        };

        const startScanner = async () => {
            try {
                // SAFETY CHECK: Don't start if already scanning or starting
                const state = html5QrCode.getState();
                if (state === Html5QrcodeScannerState.SCANNING ||
                    state === Html5QrcodeScannerState.PAUSED) {
                    console.log("Scanner already running, skipping start.");
                    return;
                }

                const cameras = await Html5Qrcode.getCameras();
                if (!cameras || cameras.length === 0) {
                    setError("No camera found on device");
                    return;
                }

                const cameraId = cameras[0].id;

                await html5QrCode.start(
                    cameraId,
                    {
                        fps: 10,
                        qrbox: 250,
                        aspectRatio: 1.0,
                    },
                    onScanSuccess,
                    (errorMessage) => {
                        // ignore frame errors
                    }
                );
            } catch (err) {
                // If the error is "Already under transition", we can ignore it
                if (err?.message?.includes("transition")) {
                    console.warn("Scanner transition overlap ignored.");
                } else {
                    console.error("Error starting scanner:", err);
                    setError("Unable to access camera. Check permissions.");
                }
            }
        };

        // Helper to safely stop
        const cleanupScanner = async () => {
            if (!html5QrCode) return;

            try {
                const state = html5QrCode.getState();
                // Only stop if it is actually running
                if (state === Html5QrcodeScannerState.SCANNING ||
                    state === Html5QrcodeScannerState.PAUSED) {
                    await html5QrCode.stop();
                }
                html5QrCode.clear();
            } catch (err) {
                console.warn("Failed to stop scanner", err);
            }
        };

        // Start the process
        startScanner();

        // Cleanup on Unmount
        return () => {
            cleanupScanner();
        };
    }, [navigate]);

    return (
        <div className="page-container">
            <h1 className="text-2xl font-bold mb-4">Scan Seed QR Code</h1>
            <p className="text-gray-600 mb-4">Point your camera at the QR code.</p>

            {error && (
                <p className="text-center text-red-600 text-sm mb-4">{error}</p>
            )}

            <div
                id="qr-reader"
                className="w-full max-w-sm mx-auto border rounded-lg overflow-hidden bg-black"
                style={{ minHeight: "300px" }}
            />

            <button
                onClick={() => navigate("/farmer/manual")}
                className="mt-6 w-full p-3 border rounded-md text-[var(--brand-green)] border-[var(--brand-green)]"
            >
                Enter Batch Code Manually
            </button>
        </div>
    );
}