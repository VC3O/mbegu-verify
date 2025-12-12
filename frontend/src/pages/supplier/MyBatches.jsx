import React, { useEffect, useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";

export default function MyBatches() {
  const navigate = useNavigate();

  const [batches, setBatches] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search / Filters / Sorting
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");

  useEffect(() => {
    async function fetchBatches() {
      try {
        const res = await api.get("/batches/mine");
        setBatches(res.data.data);
      } catch (err) {
        console.error("Failed to load batches");
      } finally {
        setLoading(false);
      }
    }

    fetchBatches();
  }, []);

  // Generate filtered results
  const filteredBatches = useMemo(() => {
    return batches
      .filter((batch) => {
        // Search filter
        const val = search.toLowerCase();
        const matchesSearch =
          batch.batchCode.toLowerCase().includes(val) ||
          batch.variety.toLowerCase().includes(val);

        // Status filter
        const matchesStatus =
          statusFilter === "all" ||
          batch.verificationStatus === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortOrder === "newest") {
          return new Date(b.createdAt) - new Date(a.createdAt);
        } else {
          return new Date(a.createdAt) - new Date(b.createdAt);
        }
      });
  }, [batches, search, statusFilter, sortOrder]);

  const statusColors = {
    pending: "bg-yellow-100 text-yellow-700",
    approved: "bg-green-100 text-green-700",
    rejected: "bg-red-100 text-red-700",
  };

  if (loading) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">My Batches</h1>

      {/* Create New Batch Button */}
      <div className="flex justify-end">
        <button
          onClick={() => navigate("/supplier/create-batch")}
          className="bg-[var(--brand-green)] text-white px-4 py-2 rounded-md shadow hover:bg-[var(--brand-green-light)] transition"
        >
          + Create New Batch
        </button>
      </div>

      {/* SEARCH + FILTERS */}
      <div className="bg-white p-4 rounded-lg shadow space-y-4">

        {/* Search Input */}
        <input
          type="text"
          placeholder="Search by batch code or variety..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border px-3 py-2 rounded-md focus:ring focus:ring-blue-200"
        />

        {/* Filters Row */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between">

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border px-3 py-2 rounded-md"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>

          {/* Sort Order */}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="border px-3 py-2 rounded-md"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
          </select>
        </div>
      </div>

      {/* RESULTS */}
      {filteredBatches.length === 0 ? (
        <p className="text-gray-500">No matching batches found.</p>
      ) : (
        <div className="space-y-4">
          {filteredBatches.map((batch) => (
            <div
              key={batch.id}
              className="bg-white p-4 rounded-lg shadow hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/supplier/batches/${batch.id}`)}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-semibold">{batch.variety}</h3>
                  <p className="text-gray-600 text-sm">
                    Batch Code: {batch.batchCode}
                  </p>
                  <p className="text-gray-500 text-sm">
                    Created: {new Date(batch.createdAt).toLocaleString()}
                  </p>
                </div>

                <span
                  className={
                    "text-sm px-3 py-1 rounded-full capitalize " +
                    (statusColors[batch.verificationStatus] ||
                      "bg-gray-100 text-gray-700")
                  }
                >
                  {batch.verificationStatus}
                </span>
              </div>

              <div className="mt-3 text-gray-600 text-sm">
                Quantity: {batch.quantity} seedlings
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
