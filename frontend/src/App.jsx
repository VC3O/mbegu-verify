import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./auth/ProtectedRoute";
import { setAuthToken } from "./api/apiClient";


// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Farmer Pages
import Scan from "./pages/farmer/Scan";
import ManualVerify from "./pages/farmer/ManualVerify";
import VerifyResult from "./pages/farmer/VerifyResult";

// Supplier Pages
import CreateBatch from "./pages/supplier/CreateBatch";
import MyBatches from "./pages/supplier/MyBatches";
import BatchDetails from "./pages/supplier/BatchDetails";

// Agent Pages
import PendingInspections from "./pages/agent/PendingInspections";
import InspectionDetails from "./pages/agent/InspectionDetails";
import InspectionHistory from "./pages/agent/InspectionHistory";

// Admin Pages (placeholder)
import AuditLog from "./pages/admin/AuditLog";

const token = localStorage.getItem("mbegu_token");
if (token) setAuthToken(token);

// Utility Pages
const Unauthorized = () => <div className="p-4">Unauthorized</div>;

export default function App() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* FARMER ROUTES */}
      <Route
        path="/farmer/scan"
        element={
          <ProtectedRoute roles={["FARMER"]}>
            <Scan />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/manual"
        element={
          <ProtectedRoute roles={["FARMER"]}>
            <ManualVerify />
          </ProtectedRoute>
        }
      />

      <Route
        path="/farmer/result"
        element={
          <ProtectedRoute roles={["FARMER"]}>
            <VerifyResult />
          </ProtectedRoute>
        }
      />

      {/* SUPPLIER ROUTES */}
      <Route
        path="/supplier/create-batch"
        element={
          <ProtectedRoute roles={["SUPPLIER"]}>
            <CreateBatch />
          </ProtectedRoute>
        }
      />

      <Route
        path="/supplier/my-batches"
        element={
          <ProtectedRoute roles={["SUPPLIER"]}>
            <MyBatches />
          </ProtectedRoute>
        }
      />

      <Route
        path="/supplier/batches/:id"
        element={
          <ProtectedRoute roles={["SUPPLIER"]}>
            <BatchDetails />
          </ProtectedRoute>
        }
      />


      {/* AGENT ROUTES */}
      <Route
        path="/agent/pending"
        element={
          <ProtectedRoute roles={["AGENT"]}>
            <PendingInspections />
          </ProtectedRoute>
        }
      />

      <Route
        path="/agent/inspection/:id"
        element={
          <ProtectedRoute roles={["AGENT"]}>
            <InspectionDetails />
          </ProtectedRoute>
        }
      />

      <Route
        path="/agent/history"
        element={
          <ProtectedRoute roles={["AGENT"]}>
            <InspectionHistory />
          </ProtectedRoute>
        }
      />



      {/* ADMIN ROUTES */}
      <Route
        path="/admin/audits"
        element={
          <ProtectedRoute roles={["ADMIN"]}>
            <AuditLog />
          </ProtectedRoute>
        }
      />

      {/* UTILITY ROUTES */}
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* DEFAULT (redirect to login) */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
