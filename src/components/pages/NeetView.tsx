import React from 'react'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import NeetContent from "@/components/NeetContent"
import TrustedSection from "@/components/TrustedSection"
import Testimonials from "@/components/Testimonials"
import ExploreLinks from "@/components/ExploreLinks"

export default function Neet() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <NeetContent />
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  )
}

