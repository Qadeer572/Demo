import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// CNN Pages
import CNNHome from "./pages/cnn/CNNHome";
import CNNSheetMetalProducts from "./pages/cnn/SheetMetalProducts";
import DrawingDemo from "./pages/cnn/DrawingDemo";

// AIC Pages
import AICHome from "./pages/aic/AICHome";
import InsulationJackets from "./pages/aic/InsulationJackets";
import AICSheetMetalProducts from "./pages/aic/AICSheetMetalProducts";
import Manufacturing from "./pages/aic/Manufacturing";
import Industries from "./pages/aic/Industries";
import EnergyCalculator from "./pages/aic/EnergyCalculator";
import RFQ from "./pages/aic/RFQ";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          {/* CNN */}
          <Route path="/cnn" element={<CNNHome />} />
          <Route path="/cnn/products" element={<CNNSheetMetalProducts />} />
          <Route path="/cnn/drawing" element={<DrawingDemo />} />

          {/* AIC */}
          <Route path="/aic" element={<AICHome />} />
          <Route path="/aic/jackets" element={<InsulationJackets />} />
          <Route path="/aic/sheet-metal" element={<AICSheetMetalProducts />} />
          <Route path="/aic/manufacturing" element={<Manufacturing />} />
          <Route path="/aic/industries" element={<Industries />} />
          <Route path="/aic/calculator" element={<EnergyCalculator />} />
          <Route path="/aic/rfq" element={<RFQ />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
