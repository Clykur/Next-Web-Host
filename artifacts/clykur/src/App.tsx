import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import ScrollManager from "@/components/ScrollManager";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import AboutPage from "@/pages/About";
import ProjectsPage from "@/pages/Projects";
import CareersPage from "@/pages/Careers";
import ContactPage from "@/pages/Contact";
import PrecisionMfgPage from "@/pages/services/PrecisionMfg";
import AutomationPage from "@/pages/services/Automation";
import RapidPrototypingPage from "@/pages/services/RapidPrototyping";
import SupplyChainPage from "@/pages/services/SupplyChain";

const queryClient = new QueryClient();

function Router() {
  return (
    <>
      <ScrollManager />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={AboutPage} />
        <Route path="/projects" component={ProjectsPage} />
        <Route path="/careers" component={CareersPage} />
        <Route path="/contact" component={ContactPage} />
        <Route path="/services/precision-manufacturing" component={PrecisionMfgPage} />
        <Route path="/services/automation" component={AutomationPage} />
        <Route path="/services/rapid-prototyping" component={RapidPrototypingPage} />
        <Route path="/services/supply-chain" component={SupplyChainPage} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
