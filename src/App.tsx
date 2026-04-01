import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import TermsOfService from "./components/TermsOfService";
import PrivacyPolicy from "./components/PrivacyPolicy";
import RefundPolicy from "./components/RefundPolicy";
import ProtectedRoute from "./components/ProtectedRoute";
import ClipTraceApp from "./components/ClipTraceApp";
import EmailVerification from "./components/EmailVerification";
import { Toaster } from "@/components/ui/toaster";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/terms" element={<TermsOfService />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/verify-email" element={<EmailVerification />} />
        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <ClipTraceApp />
            </ProtectedRoute>
          }
        />
      </Routes>
      <Toaster />
    </Suspense>
  );
}

export default App;