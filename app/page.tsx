import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import FwaPackages from "@/components/FwaPackages";
import FtthPackages from "@/components/FtthPackages";
import Steps from "@/components/Steps";
import CtaBanner from "@/components/CtaBanner";
import DocumentationTestimonials from "@/components/DocumentationTestimonials";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import FloatingWa from "@/components/FloatingWa";
import SeoJsonLd from "@/components/SeoJsonLd";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SeoJsonLd />
      <Navbar />
      <main className="flex-grow w-full flex flex-col pt-[72px]">
        <Hero />
        <Features />
        <FwaPackages />
        <FtthPackages />
        <Steps />
        <CtaBanner />
        <DocumentationTestimonials />
        <Faq />
      </main>
      <Footer />
      <FloatingWa />
    </div>
  );
}

