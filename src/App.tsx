import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ContactPage from "./pages/Contact";
import AboutPage from "./pages/About";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FaWhatsapp } from "react-icons/fa";
import ServiceIdeation from "./pages/services/ideation";
import ServiceProductDev from "./pages/services/product-development-packaging";
import ServicePlantSetup from "./pages/services/plant-setup-full-scale";
import ServiceFoodSafety from "./pages/services/food-safety-quality";
import ServiceLabellingLicensing from "./pages/services/labelling-licensing";
import IdeationPage from "./pages/Ideation";
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import TeamPage from './pages/Team';

const queryClient = new QueryClient();

function App() {
  useScrollAnimation();

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/ideation" element={<IdeationPage />} />
            <Route path="/services/ideation" element={<ServiceIdeation />} />
            <Route path="/services/product-development-packaging" element={<ServiceProductDev />} />
            <Route path="/services/plant-setup-full-scale" element={<ServicePlantSetup />} />
            <Route path="/services/food-safety-quality" element={<ServiceFoodSafety />} />
            <Route path="/services/labelling-licensing" element={<ServiceLabellingLicensing />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/team" element={<TeamPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </TooltipProvider>
      </QueryClientProvider>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919731129776"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed left-6 bottom-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:bg-[#1ebe57] transition-colors"
        style={{ boxShadow: '0 8px 32px 0 rgba(37,211,102,0.18)' }}
      >
        <FaWhatsapp className="w-8 h-8 text-white" />
      </a>
    </>
  );
}

export default App;
