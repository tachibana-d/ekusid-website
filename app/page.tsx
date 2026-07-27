import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Strength from "@/components/sections/Strength";
import Partners from "@/components/sections/Partners";
import Message from "@/components/sections/Message";
import ContactCta from "@/components/sections/ContactCta";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Strength />
      <Partners />
      <Message />
      <ContactCta />
    </>
  );
}
