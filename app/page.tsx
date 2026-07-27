import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Strength from "@/components/sections/Strength";
import Partners from "@/components/sections/Partners";
import Message from "@/components/sections/Message";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <main>
      {/* Hero is sticky — stays fixed while content sections scroll over it */}
      <div className="sticky top-0 h-screen z-0">
        <Hero />
      </div>

      {/* Content slides up over the hero */}
      <div className="relative z-10">
        <About />
        <Services />
        <Strength />
        <Partners />
        <Message />
        <ContactCta />
      </div>
    </main>
  );
}
