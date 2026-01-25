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
import UXUIPage from "./pages/UXUIPage"; // 1. Import your new page component
import NotFound from "./pages/NotFound";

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

              {/* 2. Add the UX/UI Service Route */}
              {/* Make sure this path matches the 'path' in your Navigation.jsx */}
              <Route path="/services/ux-ui" element={<UXUIPage />} />
              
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