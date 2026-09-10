import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { LanguageProvider } from "./context/LanguageContext";
import { ThemeProvider } from "./context/ThemeContext";
import { TestimonyProvider } from "./context/TestimonyContext";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import Contact from "./pages/Contact";
import Testimonies from "./pages/Testimonies";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import HumuraHub from "./pages/HumuraHub";
import HumuraAI from "./components/HumuraAI";

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <TestimonyProvider>
          <BrowserRouter>
            <ScrollToTop />
            <div className="min-h-screen flex flex-col bg-cream dark:bg-olive-950 text-olive-950 dark:text-cream transition-colors duration-300 antialiased selection:bg-emerald-600 selection:text-white">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/programs" element={<Programs />} />
                <Route path="/testimonies" element={<Testimonies />} />
                <Route path="/testimony" element={<Testimonies />} />
                <Route path="/humura-hub" element={<HumuraHub />} />
                <Route path="/hub" element={<HumuraHub />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/login" element={<AdminLogin />} />
                <Route path="/portal" element={<AdminLogin />} />
                <Route path="/superadmin" element={<AdminLogin />} />
                <Route path="/co-founder-portal" element={<AdminLogin />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<Home />} />
              </Routes>
              {/* Humura AI persistent floating assistant across all pages */}
              <HumuraAI />
            </div>
          </BrowserRouter>
        </TestimonyProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
