import React from 'react'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import IitJeeContent from "@/components/IitJeeContent"
import TrustedSection from "@/components/TrustedSection"
import Testimonials from "@/components/Testimonials"
import ExploreLinks from "@/components/ExploreLinks"

export default function JeeClass11() {
  return (
    <>
      

      <Navbar />
      <main id="main-content">
        <IitJeeContent />
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  )
}
