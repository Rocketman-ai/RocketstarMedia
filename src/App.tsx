import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Home from "@/pages/Home";
import WebApps from "@/pages/WebApps";
import MobileApps from "@/pages/MobileApps";
import Sales from "@/pages/Sales";
import Contact from "@/pages/Contact";
import AppPage from "@/pages/AppPage";
import NotFound from "@/pages/NotFound";
import { Toaster } from "sonner";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground dark">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/web-apps" element={<WebApps />} />
          <Route path="/mobile-apps" element={<MobileApps />} />
          <Route path="/sales" element={<Sales />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/app/:appSlug" element={<AppPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
        <Toaster position="top-right" theme="dark" />
      </div>
    </BrowserRouter>
  );
}

export default App;
