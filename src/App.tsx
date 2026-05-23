import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { FunnelDemo } from "./components/FunnelDemo";
import { Pourquoi } from "./components/Pourquoi";
import { ServicesBento } from "./components/ServicesBento";
import { Stats } from "./components/Stats";
import { Process } from "./components/Process";
import { Founder } from "./components/Founder";
import { Faq } from "./components/Faq";
import { CtaFooter } from "./components/CtaFooter";
import { FLAGS } from "./lib/constants";

export default function App() {
  return (
    <div className="bg-background text-foreground min-h-screen">
      <Navbar />
      <main>
        <Hero />
        {FLAGS.ENABLE_COMMAND_DEMO && <FunnelDemo />}
        <Pourquoi />
        <ServicesBento />
        <Stats />
        <Process />
        <Founder />
        <Faq />
        <CtaFooter />
      </main>
    </div>
  );
}
