import React, { useEffect, useState } from "react";
import api from "../../api/apiClient";
import { CheckCircle, XCircle, Scan, FileSearch, Package } from "lucide-react";

export default function AuditLog() {
  const [log, setLog] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadData() {
    try {
      const res = await api.get("/admin/audit");
      setLog(res.data.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load audit log");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Loading audit log...</div>
    );
  }

  if (log.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3">
        <FileSearch size={42} className="text-gray-400" />
        <p className="text-gray-400 text-lg">No audit entries found yet</p>
      </div>
    );
  }

  const getIcon = (type) => {
    switch (type) {
      case "VERIFICATION": return <Scan size={22} className="text-blue-600" />;
      case "INSPECTION": return <FileSearch size={22} className="text-orange-600" />;
      case "BATCH_CREATED": return <Package size={22} className="text-green-600" />;
      default: return <FileSearch size={22} className="text-gray-600" />;
    }
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "VERIFICATION": return "bg-blue-100 text-blue-700";
      case "INSPECTION": return "bg-orange-100 text-orange-700";
      case "BATCH_CREATED": return "bg-green-100 text-green-700";
      default: return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusBadge = (status) => {
    if (!status) return null;

    const color =
      status === "APPROVED"
        ? "bg-green-100 text-green-700"
        : status === "REJECTED"
          ? "bg-red-100 text-red-700"
          : "bg-gray-100 text-gray-600";

    return (
      <span className={`px-2 py-1 rounded text-xs font-semibold ${color}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">System Audit Log</h1>

      <div className="space-y-4">
        {log.map((entry, i) => (
          <div
            key={i}
            className="bg-white border rounded-lg shadow-sm p-4 flex gap-4 items-start"
          >
            {/* Left Icon */}
            <div className="pt-1">{getIcon(entry.type)}</div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`px-2 py-1 rounded text-xs font-semibold ${getTypeColor(
                    entry.type
                  )}`}
                >
                  {entry.type}
                </span>

                {entry.method && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                    {entry.method}
                  </span>
                )}

                {getStatusBadge(entry.status)}
              </div>

              <p className="mt-2 text-gray-800 font-medium">
                {entry.user.name} ({entry.user.role})
              </p>

              <p className="text-sm text-gray-600 mt-1">
                Batch: <strong>{entry.batch.variety}</strong> —{" "}
                <span className="font-mono">{entry.batch.batchCode}</span>
              </p>

              <p className="text-xs text-gray-500 mt-1">
                {new Date(entry.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
