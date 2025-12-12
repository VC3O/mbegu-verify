import React, { useEffect, useState } from "react";
import api from "../../api/apiClient";
import { Link } from "react-router-dom";

export default function InspectionHistory() {
    const [inspections, setInspections] = useState([]);
    const [loading, setLoading] = useState(true);

    async function loadHistory() {
        try {
            const res = await api.get("/inspections/my");
            setInspections(res.data.data);
        } catch (err) {
            console.error("History load error:", err);
            alert("Failed to load inspection history.");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadHistory();
    }, []);

    if (loading) return <div className='p-4'>Loading inspection history...</div>;

    return (
        <div className="max-w-3xl mx-auto p-4">
            <h1 className="text-xl font-semibold mb-4">My Inspection History</h1>

            {inspections.length === 0 && (
                <div>No inspections submitted yet.</div>
            )}

            <div className="space-y-4">
                {inspections.map((ins) => (
                    <div key={ins.id} className="p-4 border rounded shadow-sm bg-white">

                        <p><strong>Batch:</strong> {ins.batch.variety}</p>
                        <p><strong>Batch Code:</strong> {ins.batch.batchCode}</p>
                        <p><strong>Supplier:</strong> {ins.batch.supplier.name}</p>
                        <p><strong>Status:</strong>
                            <span className={`font-semibold ml-1
                  ${ins.status === "APPROVED" ? "text-green-600" :
                                    ins.status === "REJECTED" ? "text-red-600" : ""}
                `}
                            >
                                {ins.status}
                            </span>
                        </p>
                        <p><strong>Date:</strong> {new Date(ins.createdAt).toLocaleString()}</p>

                        {ins.photoUrl && (
                            <img
                                src={ins.photoUrl}
                                alt="inspection"
                                className="w-40 mt-2 rounded border"
                            />
                        )}

                        <Link
                            to={`/agent/inspection/${ins.batchId}`}
                            className="inline-block mt-3 text-blue-600 underline"
                        >
                            View Batch Again
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
