import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Roadmap from "./pages/Roadmap";
import Guide from "./pages/Guide";
import Checklist from "./pages/Checklist";
import ASO from "./pages/ASO";
import TimelineEstimator from "./pages/TimelineEstimator";
import AIAssistant from "./pages/AIAssistant";
import Profile from "./pages/Profile";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/roadmap" component={Roadmap} />
        <Route path="/guide" component={Guide} />
        <Route path="/checklist" component={Checklist} />
        <Route path="/aso" component={ASO} />
        <Route path="/timeline" component={TimelineEstimator} />
        <Route path="/assistant" component={AIAssistant} />
        <Route path="/profile" component={Profile} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="dark"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
