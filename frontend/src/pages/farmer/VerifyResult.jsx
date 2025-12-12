import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function VerifyResult() {
  const navigate = useNavigate();
  const { state } = useLocation();

  // If no data was passed, redirect to scan page
  if (!state) {
    return (
      <div className="page-container">
        <h1 className="text-xl font-semibold">No Verification Data</h1>
        <p className="text-gray-600 mt-2">
          Please scan a QR code to view the verification result.
        </p>
        <button
          onClick={() => navigate("/farmer/scan")}
          className="mt-6 w-full p-3 rounded-md bg-[var(--brand-green)] text-white"
        >
          Go to Scanner
        </button>
      </div>
    );
  }

  const { success, batch, error } = state;

  return (
    <div className="page-container">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-4">Verification Result</h1>

      {/* Status Badge */}
      {success ? (
        <div className="mb-4 text-center">
          <span className="text-white bg-green-600 px-4 py-2 rounded-full text-sm font-medium">
            VALID SEED BATCH
          </span>
        </div>
      ) : (
        <div className="mb-4 text-center">
          <span className="text-white bg-red-600 px-4 py-2 rounded-full text-sm font-medium">
            INVALID QR CODE
          </span>
        </div>
      )}

      {/* If valid → show batch details */}
      {success && batch ? (
        <div className="border p-4 rounded-lg bg-white shadow-sm space-y-3">

          <div className="flex justify-between">
            <span className="font-medium">Variety:</span>
            <span>{batch.variety}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Supplier:</span>
            <span>{batch.supplierName || "Unknown Supplier"}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Batch Code:</span>
            <span>{batch.batchCode}</span>
          </div>

          <div className="flex justify-between">
            <span className="font-medium">Status:</span>
            <span className="text-green-600 font-semibold">
              {batch.verificationStatus.toUpperCase()}
            </span>
          </div>

        </div>
      ) : (
        // If invalid → show message
        <p className="text-center text-red-600 mt-4">{error}</p>
      )}

      {/* Buttons */}
      <div className="mt-8 space-y-3">

        <button
          onClick={() => navigate("/farmer/scan")}
          className="w-full p-3 rounded-md bg-[var(--brand-green)] text-white"
        >
          Scan Again
        </button>

        <button
          onClick={() => navigate("/farmer/manual")}
          className="w-full p-3 border border-[var(--brand-green)] rounded-md text-[var(--brand-green)]"
        >
          Manual Verification
        </button>

      </div>
    </div>
  );
}
