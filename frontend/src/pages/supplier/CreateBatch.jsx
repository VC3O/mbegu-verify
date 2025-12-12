import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";
import { AuthContext } from "../../auth/AuthContext";

export default function CreateBatch() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  const [variety, setVariety] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [batchCreated, setBatchCreated] = useState(null); // holds the created batch

  // simple client-side validation
  function validate() {
    if (!variety.trim()) return "Please enter a seed variety.";
    const q = Number(quantity);
    if (!quantity || Number.isNaN(q) || q <= 0) return "Quantity must be a positive number.";
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const vErr = validate();
    if (vErr) {
      setError(vErr);
      return;
    }

    setLoading(true);
    try {
      const res = await api.post("/batches/create", {
        variety: variety.trim(),
        quantity: Number(quantity),
        notes: notes.trim(),
      });

      // IMPORTANT: backend returns the batch object in res.data.data
      const resultBatch = res?.data?.data ?? res?.data?.batch ?? res?.data;

      setBatchCreated(resultBatch);
      setVariety("");
      setQuantity("");
      setNotes("");
    } catch (err) {
      console.error("Create batch error:", err);
      setError(err?.response?.data?.message || "Failed to create batch.");
    } finally {
      setLoading(false);
    }
  };

  // download QR image (data URL)
  const downloadQR = (dataUrl, filename = "mbegu-batch-qr.png") => {
    if (!dataUrl) return;
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const copyBatchCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      // small visual feedback could be added (toast)
    } catch {
      // fallback
      setError("Unable to copy to clipboard. Try manually selecting the code.");
    }
  };

  return (
    <div className="page-container max-w-lg">
      <h1 className="text-2xl font-bold mb-4">Create New Seed Batch</h1>
      <p className="text-gray-600 mb-6">Register a new batch and generate an official QR code.</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <div className="bg-red-100 text-red-700 p-2 rounded-md">{error}</div>}

        <div>
          <label className="block text-sm font-medium mb-1">Variety</label>
          <input
            value={variety}
            onChange={(e) => setVariety(e.target.value)}
            className="w-full p-2 border rounded-md"
            placeholder="e.g. Maize Hybrid H614"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Quantity</label>
          <input
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            type="number"
            min="1"
            className="w-full p-2 border rounded-md"
            placeholder="Number of seedlings"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Notes (optional)</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full p-2 border rounded-md"
            rows={3}
            placeholder="Optional notes (location, batch notes, etc.)"
          />
        </div>

        <div className="flex gap-3">
          <button
            disabled={loading}
            type="submit"
            className="flex-1 bg-[var(--brand-green)] text-white p-2 rounded-md hover:bg-[var(--brand-green-light)] disabled:opacity-60"
          >
            {loading ? "Creating…" : "Create Batch"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/supplier/my-batches")}
            className="px-4 py-2 rounded-md border"
          >
            My Batches
          </button>
        </div>
      </form>

      {/* SHOW CREATED BATCH PREVIEW */}
      {batchCreated && (
        <div className="mt-6 border rounded-md p-4 bg-white shadow-sm">
          <h2 className="font-semibold mb-2">Batch Created</h2>

          <div className="mb-3">
            <div className="text-sm text-gray-600">Variety</div>
            <div className="font-medium">{batchCreated.variety}</div>
          </div>

          <div className="mb-3">
            <div className="text-sm text-gray-600">Quantity</div>
            <div className="font-medium">{batchCreated.quantity}</div>
          </div>

          <div className="mb-3 flex items-center justify-between">
            <div>
              <div className="text-sm text-gray-600">Batch Code</div>
              <div className="font-mono break-all">{batchCreated.batchCode}</div>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => copyBatchCode(batchCreated.batchCode)}
                className="px-3 py-1 border rounded-md text-sm"
              >
                Copy
              </button>
            </div>
          </div>

          <div className="mb-3">
            <div className="text-sm text-gray-600">Verification Status</div>
            <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${batchCreated.verificationStatus === "approved" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
              {batchCreated.verificationStatus}
            </div>
          </div>

          {/* QR Preview */}
          {batchCreated.qrCode && (
            <div className="mt-3 text-center">
              <img src={batchCreated.qrCode} alt="Batch QR" className="mx-auto w-40 h-40 object-contain border p-2 bg-white" />
              <div className="mt-3 flex justify-center gap-3">
                <button
                  className="px-3 py-1 border rounded-md"
                  onClick={() => downloadQR(batchCreated.qrCode, `mbegu-${batchCreated.batchCode}.png`)}
                >
                  Download QR
                </button>
                <button
                  className="px-3 py-1 border rounded-md"
                  onClick={() => navigate("/supplier/my-batches")}
                >
                  View All Batches
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
