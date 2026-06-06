import { Routes, Route } from "react-router";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import CRTOverlay from "@/components/CRTOverlay";
import Home from "@/pages/Home";
import Community from "@/pages/Community";
import Dashboard from "@/pages/Dashboard";
import Admin from "@/pages/Admin";
import Login from "@/pages/Login";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050508] text-white relative">
      <Navigation />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/comunidad" element={<Community />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CRTOverlay />
    </div>
  );
}
