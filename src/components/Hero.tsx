"use client";

import React from "react";
import ProgramHero from "./ProgramHero";

function Hero() {
  return (
    <ProgramHero
      eyebrow="Patna Campus · Admissions Open | Up to 100% TE-MAT Scholarship"
      headingLine1="IIT-JEE & NEET Coaching"
      headingLine2="Every Result Matters"
      subtitle="Classroom batches for IIT-JEE, NEET UG, and Class 6–10 foundations near NMCH College, Saketpuri. Taught by IIT-BHU, IIT-Kanpur, and medical faculty with weekly CBT & OMR testing."
      accent="plum"
      defaultSlide="jee"
      primaryCtaLabel="Enroll Now"
      secondaryCtaLabel="Book Free Demo"
      enrollCourse="Free Demo"
    />
  );
}

export default React.memo(Hero);
