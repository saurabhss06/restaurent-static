import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import { HomePage, AboutPage, ServicesPage, ContactPage } from "./pages/Pages";
import { Toaster } from "./components/ui/toaster";
import "./index.css";
import { AnimatePresence, motion } from "framer-motion";

function PageTransitionWrapper({ children }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        exit={{ opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
        transition={{ type: "spring", stiffness: 220, damping: 28, mass: 0.8 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/services" element={<ServicesPage />} />
      <Route path="/contact" element={<ContactPage />} />
    </Routes>
  );
}

function App() {
  return (
    <div className="min-h-screen">
      <BrowserRouter>
        <Layout>
          <PageTransitionWrapper>
            <AppRoutes />
          </PageTransitionWrapper>
        </Layout>
        <Toaster />
      </BrowserRouter>
    </div>
  );
}

export default App;
