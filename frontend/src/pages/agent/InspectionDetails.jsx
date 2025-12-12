import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/apiClient";

export default function InspectionDetails() {
    const { id } = useParams(); // batchId
    const navigate = useNavigate();

    const [batch, setBatch] = useState(null);
    const [loading, setLoading] = useState(true);

    const [notes, setNotes] = useState("");
    const [photoBase64, setPhotoBase64] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Fetch batch details
    async function loadBatch() {
        try {
            const res = await api.get(`/batches/${id}`);
            setBatch(res.data.data);
        } catch (err) {
            console.error("Batch load error:", err);
            alert("Unable to load batch");
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadBatch();
    }, []);

    // Convert uploaded file → base64
    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onloadend = () => setPhotoBase64(reader.result);
        reader.readAsDataURL(file);
    };

    // Submit inspection
    async function submit(statusType) {
        if (!notes.trim()) {
            alert("Please enter inspection notes.");
            return;
        }
        if (!photoBase64) {
            alert("Please upload at least one inspection photo.");
            return;
        }

        setSubmitting(true);

        try {
            await api.post("/inspections/submit", {
                batchId: id,
                notes,
                photoUrl: photoBase64,
                status: statusType, // APPROVED or REJECTED
            });

            alert(`Inspection submitted: ${statusType}`);
            navigate("/agent/pending");
        } catch (err) {
            console.error("Submit failed:", err.response?.data || err.message);
            alert("Failed to submit inspection");
        } finally {
            setSubmitting(false);
        }
    }

    if (loading) {
        return <div className="p-4">Loading batch...</div>;
    }

    if (!batch) {
        return <div className="p-4 text-red-600">Batch not found</div>;
    }

    return (
        <div className="max-w-2xl mx-auto p-4">

            <h1 className="text-xl font-semibold mb-4">Inspection Details</h1>

            {/* BATCH INFO */}
            <div className="bg-white shadow rounded p-4 mb-6">
                <h2 className="text-lg font-medium">Batch Information</h2>
                <p><strong>Variety:</strong> {batch.variety}</p>
                <p><strong>Batch Code:</strong> {batch.batchCode}</p>
                <p><strong>Quantity:</strong> {batch.quantity}</p>
                <p><strong>Supplier:</strong> {batch.supplier?.name}</p>
                <p><strong>Status:</strong> {batch.verificationStatus}</p>
            </div>

            {/* INSPECTION FORM */}
            <div className="bg-white shadow rounded p-4">
                <h2 className="text-lg font-medium mb-2">Inspection Submission</h2>

                <label className="block mb-3">
                    <span className="font-medium">Inspection Notes</span>
                    <textarea
                        className="w-full border rounded p-2 mt-1"
                        rows="4"
                        placeholder="Enter notes..."
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                    ></textarea>
                </label>

                <label className="block mb-4">
                    <span className="font-medium">Upload Inspection Photo</span>
                    <input
                        type="file"
                        accept="image/*"
                        className="mt-1"
                        onChange={handleImageUpload}
                    />
                </label>

                {photoBase64 && (
                    <div className="mb-4">
                        <p className="font-medium text-sm mb-1">Preview:</p>
                        <img
                            src={photoBase64}
                            alt="Inspection"
                            className="w-48 rounded border"
                        />
                    </div>
                )}

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-4">

                    <button
                        disabled={submitting}
                        onClick={() => submit("APPROVED")}
                        className="px-4 py-2 bg-green-600 text-white rounded disabled:bg-green-300"
                    >
                        Approve
                    </button>

                    <button
                        disabled={submitting}
                        onClick={() => submit("REJECTED")}
                        className="px-4 py-2 bg-red-600 text-white rounded disabled:bg-red-300"
                    >
                        Reject
                    </button>
                </div>
            </div>
        </div>
    );
}
