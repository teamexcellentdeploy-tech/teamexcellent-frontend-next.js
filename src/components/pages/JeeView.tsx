import React from 'react'
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import JeeContent from "@/components/JeeContent"

export default function Jee() {
  return (
    <>
      

      <Navbar />
      <main id="main-content">
        <JeeContent />
      </main>
      <Footer />
    </>
  )
}
