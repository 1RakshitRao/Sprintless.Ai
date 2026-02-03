import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { TopNav } from "@/components/TopNav";
import Index from "./pages/Index";
import TimeSavings from "./pages/TimeSavings";
import Summaries from "./pages/Summaries";
import SprintHealth from "./pages/SprintHealth";
import Team from "./pages/Team";
import Integrations from "./pages/Integrations";
import AIMetrics from "./pages/AIMetrics";
import ROI from "./pages/ROI";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-screen w-full bg-background flex-col">
          <TopNav />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/time-savings" element={<TimeSavings />} />
              <Route path="/summaries" element={<Summaries />} />
              <Route path="/sprint-health" element={<SprintHealth />} />
              <Route path="/team" element={<Team />} />
              <Route path="/integrations" element={<Integrations />} />
              <Route path="/ai-metrics" element={<AIMetrics />} />
              <Route path="/roi" element={<ROI />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
