import React, { Suspense } from "react";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Categories } from "@/components/sections/Categories";
import { Hero } from "@/components/sections/Hero";
import { Owner } from "@/components/sections/Owner";
import { Welcome } from "@/components/sections/Welcome";
import { WhatsAppCTA } from "@/components/sections/WhatsAppCTA";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { useLenis } from "@/hooks/useLenis";

// Lazy load below-the-fold sections
const Gallery = React.lazy(() =>
  import("@/components/sections/Gallery").then((m) => ({ default: m.Gallery }))
);
const Testimonials = React.lazy(() =>
  import("@/components/sections/Testimonials").then((m) => ({ default: m.Testimonials }))
);
const Location = React.lazy(() =>
  import("@/components/sections/Location").then((m) => ({ default: m.Location }))
);
const Contact = React.lazy(() =>
  import("@/components/sections/Contact").then((m) => ({ default: m.Contact }))
);

function App() {
  useLenis();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Owner />
        <Welcome />
        <Categories />
        <About />
        <WhyChooseUs />
        <Suspense fallback={<div className="h-[600px] w-full bg-surface animate-pulse" />}>
          <Gallery />
        </Suspense>
        <Suspense fallback={<div className="h-[350px] w-full bg-background animate-pulse" />}>
          <Testimonials />
        </Suspense>
        <Suspense fallback={<div className="h-[450px] w-full bg-surface animate-pulse" />}>
          <Location />
        </Suspense>
        <Suspense fallback={<div className="h-[450px] w-full bg-primary/95 animate-pulse" />}>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppCTA />
    </>
  );
}

export default App;
