import React from 'react'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import JeeAdvancedContent from "@/components/JeeAdvancedContent"
import TrustedSection from "@/components/TrustedSection"
import Testimonials from "@/components/Testimonials"
import ExploreLinks from "@/components/ExploreLinks"

export default function JeeAdvancedCoaching() {
  return (
    <>
      

      <Navbar />
      <main id="main-content">
        <JeeAdvancedContent />
        <TrustedSection />
        <Testimonials />
        <ExploreLinks />
      </main>
      <Footer />
    </>
  )
}
