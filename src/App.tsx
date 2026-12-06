import { Component, lazy, Suspense, type ReactNode } from "react";
import { HelmetProvider } from "react-helmet-async";
import { useTranslation } from "react-i18next";
import { site } from "./config/site";
import i18n from "./i18n";
import { BackToTop } from "./components/layout/BackToTop";
import { FloatingWhatsApp } from "./components/layout/FloatingWhatsApp";
import { Footer } from "./components/layout/Footer";
import { MobileCall } from "./components/layout/MobileCall";
import { Navbar } from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import { Seo } from "./components/seo/Seo";

const About = lazy(() => import("./components/sections/About"));
const Services = lazy(() => import("./components/sections/Services"));
const WhyUs = lazy(() => import("./components/sections/WhyUs"));
const Process = lazy(() => import("./components/sections/Process"));
const Gallery = lazy(() => import("./components/sections/Gallery"));
const Testimonials = lazy(() => import("./components/sections/Testimonials"));
const Contact = lazy(() => import("./components/sections/Contact"));

function SectionFallback() {
  return <div className="min-h-[24rem]" aria-hidden="true" />;
}

class SectionBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError(): { failed: boolean } {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="mx-auto max-w-content px-4 py-16 text-center">
        <p className="text-light">{i18n.t("error.section")}</p>
        <a className="mt-3 inline-block text-glow" href={`tel:${site.phone.tel}`}>
          <span dir="ltr">{site.phone.display}</span>
        </a>
      </div>
    );
  }
}

function SkipLink() {
  const { t } = useTranslation();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-glow focus:px-4 focus:py-2 focus:text-night"
    >
      {t("skip")}
    </a>
  );
}

function Page({ children }: { children: ReactNode }) {
  return (
    <SectionBoundary>
      <Suspense fallback={<SectionFallback />}>{children}</Suspense>
    </SectionBoundary>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <Seo />
      <SkipLink />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Page>
          <Hero />
        </Page>
        <Page>
          <About />
        </Page>
        <Page>
          <Services />
        </Page>
        <Page>
          <WhyUs />
        </Page>
        <Page>
          <Process />
        </Page>
        <Page>
          <Gallery />
        </Page>
        <Page>
          <Testimonials />
        </Page>
        <Page>
          <Contact />
        </Page>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCall />
      <BackToTop />
    </HelmetProvider>
  );
}
