import React, { useEffect, useState } from "react";
import api from "../../api/apiClient";
import { useNavigate } from "react-router-dom";

export default function PendingInspections() {
  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [varietyFilter, setVarietyFilter] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const res = await api.get("/inspections/pending");
      setBatches(res.data.data);
    } catch (err) {
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  }

  // Filter + Search logic
  const filtered = batches.filter((b) => {
    const matchesSearch =
      b.variety.toLowerCase().includes(search.toLowerCase()) ||
      b.batchCode.toLowerCase().includes(search.toLowerCase());

    const matchesVariety =
      !varietyFilter || b.variety === varietyFilter;

    return matchesSearch && matchesVariety;
  });

  return (
    <div className="page-container">
      <h1 className="text-2xl font-semibold mb-3">Pending Inspections</h1>

      {/* VIEW HISTORY BUTTON */}
      <button
        onClick={() => navigate("/agent/history")}
        className="
          mb-4 
          px-4 py-2 
          bg-blue-600 
          text-white 
          rounded 
          font-medium 
          hover:bg-blue-700 
          transition
        "
      >
        View My Inspection History
      </button>

      {/* Search + Filter */}
      <div className="flex gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by variety or batch code"
          className="border p-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={varietyFilter}
          onChange={(e) => setVarietyFilter(e.target.value)}
        >
          <option value="">All Varieties</option>
          {[...new Set(batches.map((b) => b.variety))].map((v) => (
            <option key={v} value={v}>{v}</option>
          ))}
        </select>
      </div>

      {/* Loading State */}
      {loading && <p>Loading...</p>}

      {/* Empty State */}
      {!loading && filtered.length === 0 && (
        <p className="text-gray-600">No pending batches.</p>
      )}

      {/* List */}
      <div className="space-y-3">
        {filtered.map((b) => (
          <div
            key={b.id}
            className="border p-4 rounded hover:bg-gray-50 cursor-pointer"
            onClick={() => navigate(`/agent/inspection/${b.id}`)}
          >
            <h2 className="text-lg font-medium">{b.variety}</h2>
            <p className="text-sm text-gray-600">Batch: {b.batchCode}</p>
            <p className="text-sm text-gray-600">Supplier: {b.supplier.name}</p>
            <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
              Pending
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
