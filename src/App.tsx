import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

// Providers & Context
import { LanguageProvider, useLanguage } from "./context/LanguageContext";

// Pages
import Index from "./pages/Index";
import ServicesUXUI from "./pages/ServicesUXUI";
import NotFound from "./pages/NotFound";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import About from "./pages/About";
import ServicesMarketing from "./pages/ServicesMarketing";
import ServicesSystem from "./pages/ServicesSystem";
import ServicesFullstack from "./pages/ServicesFullstack";

const queryClient = new QueryClient();

const GlobalFontWrapper = ({ children }: { children: React.ReactNode }) => {
  const { lang } = useLanguage();

  useEffect(() => {
    if (lang === "KH") {
      document.body.classList.add("khmer-font");
    } else {
      document.body.classList.remove("khmer-font");
    }
  }, [lang]);

  return <>{children}</>;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <GlobalFontWrapper>
        <TooltipProvider>
          <Toaster />
          <Sonner />

          <BrowserRouter>
            <Routes>
              {/* Main Landing Page */}
              <Route path="/" element={<Index />} />
              <Route path="/products" element={<Products />} />
              <Route path="/customers" element={<Customers />} />
              <Route path="/about" element={<About />} />

              {/* Services Routes */}
              <Route path="/services/ux-ui" element={<ServicesUXUI />} />
              <Route path="/services/marketing" element={<ServicesMarketing />} />
              <Route path="/services/system" element={<ServicesSystem />} />
              <Route path="/services/fullstack" element={<ServicesFullstack />} />

              {/* 404 Catch-all */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </GlobalFontWrapper>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;