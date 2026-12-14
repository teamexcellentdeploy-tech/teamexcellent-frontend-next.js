import type { SuccessStoryConfig } from "@/components/pages/SuccessStoryTemplate";

export interface SuccessStoryEntry extends SuccessStoryConfig {
  slug: string;
  cardSummary: string;
}

function buildJeeStory({
  slug,
  studentName,
  studentIdFragment,
  collegeName,
  collegeAlternateName,
  collegeUrl,
  collegeId,
  image,
}: {
  slug: string;
  studentName: string;
  studentIdFragment: string;
  collegeName?: string;
  collegeAlternateName: string;
  collegeUrl?: string;
  collegeId?: string;
  image: string;
}): SuccessStoryEntry {
  const isQualifiedOnly = !collegeName;
  const headline = `${studentName}’s IIT-JEE Success Story | ${collegeAlternateName}`;
  const description = isQualifiedOnly
    ? `Read about ${studentName}’s IIT-JEE qualification, featured by Team Excellent Career Institute in Patna.`
    : `Read about ${studentName}’s ${collegeAlternateName} selection through IIT-JEE, featured by Team Excellent Career Institute in Patna.`;

  return {
    slug,
    path: `/success-stories/${slug}`,
    studentName,
    studentIdFragment,
    exam: "IIT-JEE",
    badgeLabel: `IIT-JEE · ${collegeAlternateName}`,
    collegeName,
    collegeAlternateName,
    collegeUrl,
    collegeId,
    image,
    seoTitle: `${studentName} | ${collegeAlternateName} Success Story | Team Excellent`,
    headline,
    description,
    introText: isQualifiedOnly
      ? `${studentName} qualified IIT-JEE with Team Excellent Career Institute in Patna. We are proud to feature this milestone in our IIT-JEE results archive.`
      : `${studentName} secured a seat at ${collegeName} through IIT-JEE. Team Excellent Career Institute is proud to share this selection and wish ${studentName} continued success ahead.`,
    breadcrumbParent: { name: "IIT-JEE Results", path: "/result/jee" },
    cardSummary: isQualifiedOnly
      ? `${studentName} qualified IIT-JEE with Team Excellent. Read the story →`
      : `${studentName} secured a seat at ${collegeAlternateName} through IIT-JEE. Read the story →`,
    sections: [
      {
        heading: `Celebrating ${studentName}’s IIT-JEE achievement`,
        paragraphs: [
          isQualifiedOnly
            ? `Qualifying IIT-JEE requires consistent classroom preparation, regular mock tests, and steady revision across Physics, Chemistry, and Mathematics. ${studentName}’s qualification is among the IIT-JEE milestones featured in Team Excellent’s results archive in Patna.`
            : `For students preparing for JEE Main and JEE Advanced in Patna, earning a seat at ${collegeAlternateName} is a milestone built through months of disciplined study and practice. ${studentName}’s selection is among the IIT-JEE achievements featured in Team Excellent’s results archive.`,
          `Congratulations, ${studentName}. We wish you all the best in your engineering journey ahead.`,
        ],
        link: {
          label: "Explore more IIT-JEE results",
          href: "/result/jee",
        },
      },
    ],
    ctaHeading: "Preparing for IIT-JEE in Patna?",
    ctaBody:
      "Team Excellent Career Institute offers classroom preparation for JEE Main and JEE Advanced for Class 11, Class 12, and dropper students. Speak with our Patna admissions team about batch dates, fees, and demo classes.",
    ctaPrimary: {
      label: "Explore IIT-JEE programs",
      href: "/iit-jee-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Contact the admissions team",
      href: "/contact",
    },
    faqs: [
      {
        question: isQualifiedOnly
          ? `Which exam did ${studentName} qualify?`
          : `Which college did ${studentName} get into?`,
        answer: isQualifiedOnly
          ? `${studentName} qualified IIT-JEE with Team Excellent Career Institute, Patna.`
          : `${studentName} secured a seat at ${collegeName} (${collegeAlternateName}) through IIT-JEE.`,
      },
      {
        question: "Where can I see more IIT-JEE results from Team Excellent?",
        answer:
          "Visit the Team Excellent IIT-JEE Results page to see more student selections at IITs, NITs, and IIITs.",
      },
      {
        question:
          "Does Team Excellent offer JEE coaching for Class 11, Class 12, and dropper students?",
        answer:
          "Yes. Team Excellent Career Institute offers classroom programs in Patna for Class 11, Class 12, and dropper students preparing for JEE Main and JEE Advanced.",
      },
      {
        question: "How can I ask about JEE batch dates, fees, or demo classes?",
        answer:
          "Contact the Team Excellent admissions team in Patna to ask about batch dates, fees, and demo class availability.",
      },
    ],
  };
}

function buildNeetStory({
  slug,
  studentName,
  studentIdFragment,
  collegeName,
  collegeAlternateName,
  collegeUrl,
  collegeId,
  image,
}: {
  slug: string;
  studentName: string;
  studentIdFragment: string;
  collegeName: string;
  collegeAlternateName: string;
  collegeUrl?: string;
  collegeId?: string;
  image: string;
}): SuccessStoryEntry {
  const headline = `${studentName}’s NEET-UG Success Story | ${collegeAlternateName}`;
  const description = `Celebrate ${studentName}’s selection at ${collegeAlternateName} through NEET-UG. Read the success story on Team Excellent Career Institute’s website.`;

  return {
    slug,
    path: `/success-stories/${slug}`,
    studentName,
    studentIdFragment,
    exam: "NEET-UG",
    badgeLabel: `NEET-UG · ${collegeAlternateName}`,
    collegeName,
    collegeAlternateName,
    collegeUrl,
    collegeId,
    image,
    seoTitle: `${studentName} | ${collegeAlternateName} Success Story | Team Excellent`,
    headline,
    description,
    introText: `${studentName} secured a seat at ${collegeName} through NEET-UG. Team Excellent Career Institute is proud to feature this selection and congratulate ${studentName} on beginning medical studies.`,
    breadcrumbParent: { name: "NEET-UG Results", path: "/result/neet" },
    cardSummary: `${studentName} secured a seat at ${collegeAlternateName} through NEET-UG. Read the story →`,
    sections: [
      {
        heading: `Celebrating ${studentName}’s medical college selection`,
        paragraphs: [
          `Seeing students from our Patna results archive secure seats at ${collegeAlternateName} makes the goal feel closer for NEET-UG aspirants across Bihar. ${studentName}’s selection is an achievement we are proud to share with students and families.`,
          `Congratulations, ${studentName}. We wish you all the best as you take this next step in medicine.`,
        ],
        link: {
          label: "See more NEET-UG selections",
          href: "/result/neet",
        },
      },
    ],
    ctaHeading: "Preparing for NEET-UG in Patna?",
    ctaBody:
      "Team Excellent Career Institute offers classroom coaching for Class 11, Class 12, and dropper students. Ask our Patna admissions team how the timetable fits your school or revision schedule and when the next batch starts.",
    ctaPrimary: {
      label: "Explore NEET-UG programs",
      href: "/best-neet-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Contact Admissions",
      href: "/contact",
    },
    faqs: [
      {
        question: `Which medical college did ${studentName} get into?`,
        answer: `${studentName} secured a seat at ${collegeName} (${collegeAlternateName}) through NEET-UG.`,
      },
      {
        question: "Where can I see more NEET-UG selections from Team Excellent?",
        answer:
          "The Team Excellent NEET-UG Results page lists student selections at AIIMS and government medical colleges.",
      },
      {
        question:
          "Does Team Excellent offer NEET-UG coaching for Class 11, Class 12, and dropper students?",
        answer:
          "Yes. Team Excellent offers NEET-UG classroom programs in Patna for Class 11, Class 12, and dropper students.",
      },
      {
        question: "How can I ask about NEET batch dates and fees?",
        answer:
          "Contact the Team Excellent admissions team in Patna for current batch dates, fees, and demo class availability.",
      },
    ],
  };
}

export const SUCCESS_STORIES: SuccessStoryEntry[] = [
  {
    slug: "harsh-keshri-iit-gandhinagar",
    path: "/success-stories/harsh-keshri-iit-gandhinagar",
    studentName: "Harsh Keshri",
    studentIdFragment: "harsh-keshri",
    exam: "IIT-JEE",
    badgeLabel: "IIT-JEE · IIT Gandhinagar",
    collegeName: "Indian Institute of Technology Gandhinagar",
    collegeAlternateName: "IIT Gandhinagar",
    collegeUrl: "https://iitgn.ac.in/",
    collegeId: "https://iitgn.ac.in/#institute",
    image: "/JEE-Result-Student/harsh-keshri.webp",
    seoTitle: "Harsh Keshri | IIT Gandhinagar Success Story | Team Excellent",
    headline: "Harsh Keshri’s IIT-JEE Success Story | IIT Gandhinagar",
    description:
      "Celebrate Harsh Keshri’s IIT Gandhinagar selection through IIT-JEE. Read his success story on Team Excellent Career Institute’s website.",
    introText:
      "Harsh Keshri secured a seat at the Indian Institute of Technology Gandhinagar through IIT-JEE. Team Excellent Career Institute is proud to feature his achievement and celebrate this milestone with him.",
    breadcrumbParent: { name: "IIT-JEE Results", path: "/result/jee" },
    cardSummary:
      "Harsh Keshri secured a seat at IIT Gandhinagar through IIT-JEE. Read his story →",
    sections: [
      {
        heading: "Harsh’s IIT Gandhinagar selection",
        paragraphs: [
          "For students preparing for JEE, an IIT seat is the goal they’re working toward through months of classes, practice and revision. Harsh’s selection gives that goal a name and a face. His achievement is one of the IIT-JEE results we celebrate at Team Excellent Career Institute in Patna.",
          "Congratulations, Harsh. We wish you all the best as you take your next step at IIT Gandhinagar.",
        ],
      },
      {
        heading: "Harsh’s preparation journey",
        paragraphs: [
          "Harsh prepared for IIT-JEE with Team Excellent Career Institute in Patna, following a disciplined classroom schedule across Physics, Chemistry, and Mathematics. Like many JEE aspirants, balancing conceptual depth for JEE Advanced with speed and accuracy for JEE Main required steady daily practice and targeted doubt resolution.",
          "Through regular chapter-wise tests, previous-year question practice, and one-on-one feedback at the daily doubt desk, Harsh strengthened his weak areas and built consistency across full-syllabus mock exams.",
          "When the JoSAA seat allotment results were declared, Harsh’s consistent effort culminated in securing admission to the Indian Institute of Technology Gandhinagar (IIT Gandhinagar).",
        ],
      },
    ],
    advice: {
      heading: "Harsh’s advice for future JEE aspirants",
      quote:
        "“Stay consistent with daily practice, clear your doubts the very same day, and treat every mock test as a learning tool rather than just a score. Steady revision of core concepts makes the biggest difference on exam day.”",
      attribution: "Harsh Keshri · IIT Gandhinagar",
    },
    ctaHeading: "Preparing for IIT-JEE in Patna?",
    ctaBody:
      "Team Excellent Career Institute offers classroom preparation for JEE Main and JEE Advanced for Class 11, Class 12, and dropper students. Explore the available programs or speak with the Patna admissions team about which batch fits your current class and exam timeline.",
    ctaPrimary: {
      label: "Explore IIT-JEE Programs",
      href: "/iit-jee-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Speak With an Admissions Counsellor",
      href: "/contact",
    },
    faqs: [
      {
        question: "Which IIT did Harsh Keshri get into?",
        answer:
          "Harsh Keshri secured a seat at the Indian Institute of Technology Gandhinagar (IIT Gandhinagar) through IIT-JEE.",
      },
      {
        question:
          "Where can I see more IIT-JEE success stories from Team Excellent?",
        answer:
          "Visit the Team Excellent IIT-JEE Results page to see more student selections at IITs, NITs, and IIITs.",
      },
      {
        question:
          "Does Team Excellent offer IIT-JEE coaching for Class 11, Class 12, and dropper students?",
        answer:
          "Yes. Team Excellent Career Institute offers classroom programs in Patna for Class 11, Class 12, and dropper students preparing for JEE Main and JEE Advanced.",
      },
      {
        question: "Can I speak with someone before choosing a JEE batch?",
        answer:
          "Yes. Contact the Patna admissions team to ask about batch options, class schedules, fees, and demo class availability.",
      },
    ],
  },
  {
    slug: "shashank-raj-iit-bhu-varanasi",
    path: "/success-stories/shashank-raj-iit-bhu-varanasi",
    studentName: "Shashank Raj",
    studentIdFragment: "shashank-raj",
    exam: "IIT-JEE",
    badgeLabel: "IIT-JEE · IIT (BHU), Varanasi",
    collegeName: "Indian Institute of Technology (BHU), Varanasi",
    collegeAlternateName: "IIT (BHU), Varanasi",
    collegeUrl: "https://iitbhu.ac.in/",
    collegeId: "https://iitbhu.ac.in/#institute",
    image: "/JEE-Result-Student/shashank-raj.webp",
    seoTitle: "Shashank Raj | IIT (BHU) Success Story | Team Excellent",
    headline: "Shashank Raj’s IIT-JEE Success Story | IIT (BHU), Varanasi",
    description:
      "Read about Shashank Raj’s IIT-JEE selection at IIT (BHU), Varanasi, featured by Team Excellent Career Institute in Patna.",
    introText:
      "Shashank Raj secured a seat at the Indian Institute of Technology (BHU), Varanasi, through IIT-JEE. Team Excellent Career Institute is proud to share his selection and wish him well as he takes the next step in his engineering journey.",
    breadcrumbParent: { name: "IIT-JEE Results", path: "/result/jee" },
    cardSummary:
      "Shashank Raj secured a seat at IIT (BHU), Varanasi, through IIT-JEE. Read his story →",
    sections: [
      {
        heading: "Celebrating Shashank’s IIT selection",
        paragraphs: [
          "For students preparing for JEE Main and JEE Advanced, a seat at an IIT is a goal they work toward for months or years. Shashank’s selection marks the moment that goal became real for him. His achievement is among the IIT-JEE selections featured in Team Excellent’s results archive.",
          "Congratulations, Shashank. We look forward to seeing what you do next at IIT (BHU), Varanasi.",
        ],
        link: {
          label: "Explore more IIT-JEE results",
          href: "/result/jee",
        },
      },
    ],
    ctaHeading: "Preparing for IIT-JEE in Patna?",
    ctaBody:
      "Team Excellent Career Institute offers classroom preparation for JEE Main and JEE Advanced for Class 11, Class 12, and dropper students. You can ask the admissions team which batch fits your current class and exam timeline, when classes start, and whether you can attend a demo.",
    ctaPrimary: {
      label: "Explore IIT-JEE programs",
      href: "/iit-jee-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Contact the admissions team",
      href: "/contact",
    },
    faqs: [
      {
        question: "Which IIT did Shashank Raj get into?",
        answer:
          "Shashank Raj secured a seat at the Indian Institute of Technology (BHU), Varanasi, through IIT-JEE.",
      },
      {
        question: "Where can I see more IIT-JEE results from Team Excellent?",
        answer:
          "Visit the Team Excellent IIT-JEE Results page to see more student selections at IITs, NITs, and IIITs.",
      },
      {
        question:
          "Does Team Excellent offer JEE coaching for Class 11, Class 12, and dropper students?",
        answer:
          "Yes. Team Excellent Career Institute offers classroom programs in Patna for Class 11, Class 12, and dropper students preparing for JEE Main and JEE Advanced.",
      },
      {
        question: "How can I ask about JEE batch dates, fees, or demo classes?",
        answer:
          "Contact the Team Excellent admissions team in Patna to ask about batch dates, fees, and demo class availability.",
      },
    ],
  },
  {
    slug: "anshu-kumar-iit-dharwad",
    path: "/success-stories/anshu-kumar-iit-dharwad",
    studentName: "Anshu Kumar",
    studentIdFragment: "anshu-kumar",
    exam: "IIT-JEE",
    badgeLabel: "IIT-JEE · IIT Dharwad",
    collegeName: "Indian Institute of Technology Dharwad",
    collegeAlternateName: "IIT Dharwad",
    collegeUrl: "https://iitdh.ac.in/iit-dharwad",
    collegeId: "https://iitdh.ac.in/#institute",
    image: "/JEE-Result-Student/anshu-kumar.webp",
    seoTitle: "Anshu Kumar | IIT Dharwad Success Story | Team Excellent",
    headline: "Anshu Kumar’s IIT-JEE Success Story | IIT Dharwad",
    description:
      "Read about Anshu Kumar’s IIT Dharwad selection through IIT-JEE, featured by Team Excellent Career Institute in Patna.",
    introText:
      "Anshu Kumar secured a seat at the Indian Institute of Technology Dharwad through IIT-JEE. Team Excellent Career Institute is proud to feature his selection in its IIT-JEE results and celebrate this milestone with him.",
    breadcrumbParent: { name: "IIT-JEE Results", path: "/result/jee" },
    cardSummary:
      "Anshu Kumar secured a seat at IIT Dharwad through IIT-JEE. Read his story →",
    sections: [
      {
        heading: "Celebrating Anshu’s selection",
        paragraphs: [
          "For students preparing for JEE, the goal of earning an IIT seat can feel far away at the start. Seeing Anshu’s name alongside IIT Dharwad gives that goal a face for the students now starting their own preparation in Patna.",
          "Congratulations, Anshu. We wish you all the best for your next chapter at IIT Dharwad.",
        ],
        link: {
          label: "See more IIT-JEE selections",
          href: "/result/jee",
        },
      },
    ],
    ctaHeading: "Preparing for JEE Main and Advanced?",
    ctaBody:
      "Team Excellent Career Institute offers classroom programs in Patna for Class 11, Class 12, and dropper students. If you’re deciding when to start or which program fits your schedule, speak with the admissions team about batch dates, fees, and demo classes.",
    ctaPrimary: {
      label: "Explore IIT-JEE programs",
      href: "/iit-jee-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Contact the admissions team",
      href: "/contact",
    },
    faqs: [
      {
        question: "Which IIT did Anshu Kumar get into?",
        answer:
          "Anshu Kumar secured a seat at the Indian Institute of Technology Dharwad (IIT Dharwad) through IIT-JEE.",
      },
      {
        question: "Where can I see more IIT-JEE selections from Team Excellent?",
        answer:
          "Visit the Team Excellent IIT-JEE Results page to see more student selections at IITs, NITs, and IIITs.",
      },
      {
        question:
          "Which students can join Team Excellent’s JEE coaching in Patna?",
        answer:
          "Team Excellent offers classroom programs for Class 11, Class 12, and dropper students preparing for JEE Main and JEE Advanced.",
      },
      {
        question: "How can I find out about the next JEE batch or book a demo?",
        answer:
          "Contact the Team Excellent admissions team in Patna to ask about upcoming batch dates, fees, and demo class availability.",
      },
    ],
  },
  buildJeeStory({
    slug: "sanjeev-kumar-iit-dhanbad",
    studentName: "Sanjeev Kumar",
    studentIdFragment: "sanjeev-kumar",
    collegeName: "Indian Institute of Technology (ISM) Dhanbad",
    collegeAlternateName: "IIT (ISM) Dhanbad",
    collegeUrl: "https://www.iitism.ac.in/",
    collegeId: "https://www.iitism.ac.in/#institute",
    image: "/JEE-Result-Student/sanjeev-kumar.webp",
  }),
  buildJeeStory({
    slug: "ishwar-raj-iiit-bhopal",
    studentName: "Ishwar Raj",
    studentIdFragment: "ishwar-raj",
    collegeName: "Indian Institute of Information Technology Bhopal",
    collegeAlternateName: "IIIT Bhopal",
    collegeUrl: "https://iiitbhopal.ac.in/",
    collegeId: "https://iiitbhopal.ac.in/#institute",
    image: "/JEE-Result-Student/ishwar-raj.webp",
  }),
  buildJeeStory({
    slug: "ayush-raj-nit-jalandhar",
    studentName: "Ayush Raj",
    studentIdFragment: "ayush-raj",
    collegeName:
      "Dr B R Ambedkar National Institute of Technology Jalandhar",
    collegeAlternateName: "NIT Jalandhar",
    collegeUrl: "https://www.nitj.ac.in/",
    collegeId: "https://www.nitj.ac.in/#institute",
    image: "/JEE-Result-Student/ayush-raj.webp",
  }),
  buildJeeStory({
    slug: "aditya-kr-singh-nit-rourkela",
    studentName: "Aditya Kr. Singh",
    studentIdFragment: "aditya-kr-singh",
    collegeName: "National Institute of Technology Rourkela",
    collegeAlternateName: "NIT Rourkela",
    collegeUrl: "https://www.nitrkl.ac.in/",
    collegeId: "https://www.nitrkl.ac.in/#institute",
    image: "/JEE-Result-Student/aditya-kr-singh.webp",
  }),
  buildJeeStory({
    slug: "mihir-singh-nit-patna",
    studentName: "Mihir Singh",
    studentIdFragment: "mihir-singh",
    collegeName: "National Institute of Technology Patna",
    collegeAlternateName: "NIT Patna",
    collegeUrl: "https://www.nitp.ac.in/",
    collegeId: "https://www.nitp.ac.in/#institute",
    image: "/JEE-Result-Student/mihir-singh.webp",
  }),
  buildJeeStory({
    slug: "nishant-nit-patna",
    studentName: "Nishant",
    studentIdFragment: "nishant",
    collegeName: "National Institute of Technology Patna",
    collegeAlternateName: "NIT Patna",
    collegeUrl: "https://www.nitp.ac.in/",
    collegeId: "https://www.nitp.ac.in/#institute",
    image: "/JEE-Result-Student/nishant.webp",
  }),
  buildJeeStory({
    slug: "shivam-nit-chandigarh",
    studentName: "Shivam",
    studentIdFragment: "shivam",
    collegeName: "National Institute of Technology, Chandigarh",
    collegeAlternateName: "NIT, Chandigarh",
    image: "/JEE-Result-Student/shivam.webp",
  }),
  buildJeeStory({
    slug: "sachin-kumar-iit-jee-qualified",
    studentName: "Sachin Kumar",
    studentIdFragment: "sachin-kumar",
    collegeAlternateName: "IIT-JEE Qualified",
    image: "/JEE-Result-Student/sachin-kumar.webp",
  }),
  buildJeeStory({
    slug: "shilpa-kumari-iit-jee-qualified",
    studentName: "Shilpa Kumari",
    studentIdFragment: "shilpa-kumari",
    collegeAlternateName: "IIT-JEE Qualified",
    image: "/JEE-Result-Student/shilpa-kumari.webp",
  }),
  buildNeetStory({
    slug: "suman-saurav-aiims-kalyani",
    studentName: "Suman Saurav",
    studentIdFragment: "suman-saurav",
    collegeName: "All India Institute of Medical Sciences, Kalyani",
    collegeAlternateName: "AIIMS Kalyani",
    collegeUrl: "https://aiimskalyani.edu.in/",
    collegeId: "https://aiimskalyani.edu.in/#institute",
    image: "/NEET-Result-Student/suman-saurav.webp",
  }),
  buildNeetStory({
    slug: "priyanshu-kumar-pmch-patna",
    studentName: "Priyanshu Kumar",
    studentIdFragment: "priyanshu-kumar",
    collegeName: "Patna Medical College and Hospital, Patna",
    collegeAlternateName: "PMCH, Patna",
    image: "/NEET-Result-Student/priyanshu-kumar.webp",
  }),
  buildNeetStory({
    slug: "meenakshi-dmch-darbhanga",
    studentName: "Meenakshi",
    studentIdFragment: "meenakshi",
    collegeName: "Darbhanga Medical College and Hospital, Darbhanga",
    collegeAlternateName: "DMCH, Darbhanga",
    image: "/NEET-Result-Student/meenakshi.webp",
  }),
  {
    slug: "rashmi-nmch-patna",
    path: "/success-stories/rashmi-nmch-patna",
    studentName: "Rashmi",
    studentIdFragment: "rashmi",
    exam: "NEET-UG",
    badgeLabel: "NEET-UG · Nalanda Medical College, Patna",
    collegeName: "Nalanda Medical College and Hospital, Patna",
    collegeAlternateName: "Nalanda Medical College, Patna",
    collegeUrl: "https://www.nmchpatna.ac.in/",
    collegeId: "https://www.nmchpatna.ac.in/#institute",
    image: "/NEET-Result-Student/rashmi.webp",
    seoTitle: "Rashmi | NEET-UG Success Story at NMCH Patna | Team Excellent",
    headline: "Rashmi’s NEET-UG Success Story | NMCH, Patna",
    description:
      "Celebrate Rashmi’s selection at Nalanda Medical College, Patna, through NEET-UG. Read her success story on Team Excellent Career Institute’s website.",
    introText:
      "Rashmi secured a seat at Nalanda Medical College in Patna through NEET-UG. Team Excellent Career Institute is proud to feature her selection and congratulate her as she begins her medical studies.",
    breadcrumbParent: { name: "NEET-UG Results", path: "/result/neet" },
    cardSummary:
      "Rashmi secured a seat at Nalanda Medical College, Patna, through NEET-UG. Read her story →",
    sections: [
      {
        heading: "Celebrating Rashmi’s medical college selection",
        paragraphs: [
          "Seeing a student from our results archive secure a seat at a medical college here in Patna makes the goal feel closer for students preparing for NEET-UG. Rashmi’s selection at NMCH is an achievement we’re glad to share with those students and their families.",
          "Congratulations, Rashmi. We wish you all the best as you take this next step in medicine.",
        ],
        link: {
          label: "See more NEET-UG selections",
          href: "/result/neet",
        },
      },
    ],
    ctaHeading: "Preparing for NEET-UG in Patna?",
    ctaBody:
      "Team Excellent Career Institute offers classroom coaching for Class 11, Class 12, and dropper students. If you’re choosing a batch, ask the admissions team how the timetable fits your school or revision schedule and when the next batch starts.",
    ctaPrimary: {
      label: "Explore NEET-UG programs",
      href: "/best-neet-coaching-in-patna",
    },
    ctaSecondary: {
      label: "Contact Admissions",
      href: "/contact",
    },
    faqs: [
      {
        question: "Which medical college did Rashmi get into?",
        answer:
          "Rashmi secured a seat at Nalanda Medical College in Patna through NEET-UG.",
      },
      {
        question: "Where can I see more NEET-UG selections from Team Excellent?",
        answer:
          "The Team Excellent NEET-UG Results page lists student selections at medical colleges.",
      },
      {
        question:
          "Does Team Excellent offer NEET-UG coaching for Class 11, Class 12, and dropper students?",
        answer:
          "Yes. Team Excellent offers NEET-UG classroom programs in Patna for Class 11, Class 12, and dropper students.",
      },
      {
        question: "How can I ask about NEET batch dates and fees?",
        answer:
          "Contact the Team Excellent admissions team in Patna for current batch dates, fees, and demo class availability.",
      },
    ],
  },
  buildNeetStory({
    slug: "ayush-pradeep-dmch-darbhanga",
    studentName: "Ayush Pradeep",
    studentIdFragment: "ayush-pradeep",
    collegeName: "Darbhanga Medical College and Hospital, Darbhanga",
    collegeAlternateName: "DMCH, Darbhanga",
    image: "/NEET-Result-Student/ayush-pradeep.webp",
  }),
  buildNeetStory({
    slug: "neeraj-kumar-gmc-guwahati",
    studentName: "Neeraj Kumar",
    studentIdFragment: "neeraj-kumar",
    collegeName: "Gauhati Medical College and Hospital, Guwahati",
    collegeAlternateName: "GMC, Guwahati",
    image: "/NEET-Result-Student/neeraj-kumar.webp",
  }),
  buildNeetStory({
    slug: "ayush-aryan-kmc-kokrajhar",
    studentName: "Ayush Aryan",
    studentIdFragment: "ayush-aryan",
    collegeName: "Kokrajhar Medical College and Hospital, Kokrajhar",
    collegeAlternateName: "KMC, Kokrajhar",
    image: "/NEET-Result-Student/ayush-aryan.webp",
  }),
  buildNeetStory({
    slug: "vikash-kumar-kmc-kokrajhar",
    studentName: "Vikash Kumar",
    studentIdFragment: "vikash-kumar",
    collegeName: "Kokrajhar Medical College and Hospital, Kokrajhar",
    collegeAlternateName: "KMC, Kokrajhar",
    image: "/NEET-Result-Student/vikash-kumar.webp",
  }),
];

export function getSuccessStoryBySlug(slug: string): SuccessStoryEntry | undefined {
  return SUCCESS_STORIES.find((s) => s.slug === slug);
}
