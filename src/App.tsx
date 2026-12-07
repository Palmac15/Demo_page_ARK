import { useState } from "react";

import { About } from "@/components/About";
import { Capabilities } from "@/components/Capabilities";
import { ChatWidget } from "@/components/ChatWidget";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { IntroBand } from "@/components/IntroBand";
import { Philosophy } from "@/components/Philosophy";
import { Projects } from "@/components/Projects";
import { Services } from "@/components/Services";
import { SocialBar } from "@/components/SocialBar";
import { ToastProvider } from "@/components/ToastProvider";
import { Topbar } from "@/components/Topbar";

export default function App() {
  const [service, setService] = useState("");

  return (
    <ToastProvider>
      <div className="site">
        <Topbar />
        <Header />
        <main>
          <Hero />
          <IntroBand />
          <Services onSelectService={setService} />
          <Capabilities />
          <About />
          <Philosophy />
          <Projects onSelectService={setService} />
          <Contact service={service} setService={setService} />
        </main>
        <Footer />
        <SocialBar />
        <ChatWidget />
      </div>
    </ToastProvider>
  );
}
