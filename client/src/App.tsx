import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Storefront from "./pages/Storefront";

function Router() {
  return <Switch>
    <Route path="/" component={Storefront} />
    <Route path="/shop" component={Storefront} />
    <Route path="/product/:slug" component={Storefront} />
    <Route path="/about" component={Storefront} />
    <Route path="/contact" component={Storefront} />
    <Route path="/checkout" component={Storefront} />
    <Route path="/confirmation" component={Storefront} />
    <Route path="/admin/orders" component={Storefront} />
    <Route path="/404" component={NotFound} />
    <Route component={NotFound} />
  </Switch>;
}

export default function App() {
  return <ErrorBoundary>
    <ThemeProvider defaultTheme="light" switchable>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </ThemeProvider>
  </ErrorBoundary>;
}
