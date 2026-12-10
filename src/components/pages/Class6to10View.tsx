import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Class6to10Content from "@/components/Class6to10Content";
import TrustedSection from "@/components/TrustedSection";
import Testimonials from "@/components/Testimonials";
import ExploreLinks from "@/components/ExploreLinks";

export default function Class6to10() {
  return (
    <>
      

      <Navbar />
      <main id="main-content">
        <Class6to10Content />
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  );
}
