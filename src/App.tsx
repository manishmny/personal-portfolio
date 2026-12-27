import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Hero } from "@/sections/hero";
import { Achievements } from "@/sections/achievements";
import { Experience } from "@/sections/experience";
import { Projects } from "@/sections/projects";
import { Contributions } from "@/sections/contributions";
import { Contact } from "@/sections/contact";
export default function App() {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={300}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1}>
          <div className="container">
            <Hero />
            <Achievements />
            <Projects />
            <Experience />
            <Contributions />
            <Contact />
          </div>
        </main>
        <Footer />
        <Toaster richColors position="bottom-right" />
      </TooltipProvider>
    </ThemeProvider>
  );
}
