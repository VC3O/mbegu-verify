import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/apiClient";

export default function BatchDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [batch, setBatch] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchBatch() {
            try {
                const res = await api.get(`/batches/${id}`);
                setBatch(res.data.data);
            } catch (err) {
                setError("Failed to load batch details");
            } finally {
                setLoading(false);
            }
        }
        fetchBatch();
    }, [id]);

    const statusColors = {
        pending: "bg-yellow-100 text-yellow-700",
        approved: "bg-green-100 text-green-700",
        rejected: "bg-red-100 text-red-700"
    };

    if (loading) return <div className="p-6">Loading...</div>;
    if (error) return <div className="p-6 text-red-500">{error}</div>;

    return (
        <div className="p-6 space-y-6">
            {/* Back button */}
            <button
                onClick={() => navigate(-1)}
                className="text-blue-600 hover:underline"
            >
                ← Back to My Batches
            </button>

            <h1 className="text-2xl font-bold">Batch Details</h1>

            {/* Batch Information Card */}
            <div className="p-6 bg-white rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Batch Information</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <p className="text-sm text-gray-600">Variety</p>
                        <p className="font-medium">{batch.variety}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600">Batch Code</p>
                        <p className="font-medium">{batch.batchCode}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600">Quantity</p>
                        <p className="font-medium">{batch.quantity} seedlings</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600">Status</p>
                        <span
                            className={
                                `text-sm px-3 py-1 rounded-full inline-block capitalize ` +
                                (statusColors[batch.verificationStatus] || "bg-gray-100 text-gray-700")
                            }
                        >
                            {batch.verificationStatus}
                        </span>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600">Supplier</p>
                        <p className="font-medium">{batch.supplier?.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-600">Created At</p>
                        <p className="font-medium">
                            {new Date(batch.createdAt).toLocaleString()}
                        </p>
                    </div>
                </div>
            </div>

            {/* QR Code */}
            <div className="p-6 bg-white rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">QR Code</h2>

                <div className="flex flex-col items-center space-y-3">
                    <img
                        src={batch.qrCode}
                        alt="Batch QR Code"
                        className="w-48 h-48 object-contain border rounded-md"
                    />

                    <a
                        href={batch.qrCode}
                        download={`batch-${batch.batchCode}.png`}
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    >
                        Download QR Code
                    </a>
                </div>
            </div>

            {/* Inspection History */}
            <div className="p-6 bg-white rounded-lg shadow">
                <h2 className="text-xl font-semibold mb-4">Inspection History</h2>

                {batch.inspections.length === 0 ? (
                    <p className="text-gray-500 text-sm">No inspections recorded.</p>
                ) : (
                    <div className="space-y-4">
                        {batch.inspections.map((insp, idx) => (
                            <div
                                key={idx}
                                className="border p-4 rounded-md bg-gray-50"
                            >
                                <p className="text-sm text-gray-600">Inspected By:</p>
                                <p className="font-medium">
                                    {insp.agent?.name} ({insp.agent?.email})
                                </p>

                                <p className="text-sm text-gray-600 mt-2">Date:</p>
                                <p className="font-medium">
                                    {new Date(insp.createdAt).toLocaleString()}
                                </p>

                                <p className="text-sm text-gray-600 mt-2">Notes:</p>
                                <p>{insp.notes || "No notes"}</p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
