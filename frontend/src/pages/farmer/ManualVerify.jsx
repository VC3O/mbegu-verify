import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";

export default function ManualVerify() {
  const navigate = useNavigate();

  const [batchCode, setBatchCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await api.post("/verify/manual", {
        batchCode,
      });

      const batch = res.data.batch;

      navigate("/farmer/result", { state: { batch } });
    } catch (err) {
      setError(err?.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <h1 className="text-xl font-semibold mb-3">Manual Batch Verification</h1>

      <p className="text-gray-600 mb-4">
        Enter the batch code printed on your seedling label.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 text-sm p-2 rounded-md">
            {error}
          </div>
        )}

        {/* Batch Code Input */}
        <div>
          <label className="block text-sm mb-1 font-medium">
            Batch Code
          </label>

          <input
            type="text"
            value={batchCode}
            onChange={(e) => setBatchCode(e.target.value)}
            required
            className="w-full p-2 border rounded-md"
            placeholder="e.g. A12B45C98"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full p-2 rounded-md text-white bg-[var(--brand-green)] hover:bg-[var(--brand-green-light)]"
        >
          {loading ? "Verifying…" : "Verify Batch"}
        </button>
      </form>
    </div>
  );
}
