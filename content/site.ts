export const site = {
  name: "Kenji Ratanaputra",
  role: "Data Scientist / AI & ML Engineer",
  positioning: "Data work that shows its work.",
  location: "Yogyakarta, Indonesia",
  email: "kenjiratanaputra@gmail.com",
  linkedin: "https://www.linkedin.com/in/kenjiratanaputra",
  github: "https://github.com/Kenzi-GIT",
  instagram: "https://www.instagram.com/kenjiratana",
  photo: "/images/profile/kenji-3x4.jpg",
  url: "https://kenjiratanaputra.vercel.app",
  description:
    "CS student at UGM building data work that shows its work: pipelines, analysis, and AI systems with code you can inspect.",
  intro:
    "I'm a fifth-semester Computer Science student at Universitas Gadjah Mada, with a strong interest in AI/ML and data engineering. Outside class, I stay active in student organizations and committees at UGM. I'm a Bakti BCA 2026 scholar and currently a Software Engineering intern at Dinas Komunikasi dan Informatika Kulon Progo, working on front-end development.",
  heroFacts: ["Yogyakarta", "CS at UGM", "Intern at Diskominfo"],
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ],
  experience: [
    {
      period: "2026 - present",
      role: "Intern",
      org: "Diskominfo Kulon Progo",
      description:
        "Frontend Next.js for an operational agriculture dashboard. Seven-member team, UI/UX to API integration.",
    },
    {
      period: "2026 - present",
      role: "President",
      org: "Kamadhis UGM",
      description:
        "Strategic direction, 30 executive members across 8 divisions, budget allocation, and external partnerships.",
    },
    {
      period: "2025 - 26",
      role: "Coordinator",
      org: "Dharmasanti Waisak 2026, Borobudur",
      description:
        "Recruited and managed 49 student volunteers; transport, accommodation, and catering logistics.",
    },
    {
      period: "2025",
      role: "Co-Facilitator",
      org: "PIONIR Gadjah Mada",
      description:
        "Delivered foundational learning sessions for incoming students and facilitated the classroom.",
    },
  ],
  volunteer: [
    { role: "Coordinator, Dharmasanti Waisak 2026", detail: "49 volunteers, Borobudur" },
    { role: "Staff, Social and Community Service", detail: "Kamadhis UGM, 2025" },
    { role: "Co-Facilitator, PIONIR 2025", detail: "UGM orientation" },
    { role: "President, Kamadhis UGM", detail: "30 members, 8 divisions" },
  ],
  skills: [
    { group: "Programming", items: ["Python", "SQL", "C++"] },
    { group: "Data", items: ["pandas", "web scraping", "MySQL"] },
    { group: "ML / AI", items: ["scikit-learn", "PyTorch", "NLP", "computer vision"] },
    { group: "Cloud / Tools", items: ["AWS", "Docker", "Git / GitHub", "Next.js"] },
  ],
  certification: {
    name: "AWS Certified AI Practitioner",
    code: "AIF-C01",
    issued: "October 2026",
    valid: "October 2029",
  },
  education: {
    school: "Universitas Gadjah Mada",
    program: "Computer Science",
    note: "Yogyakarta, Indonesia",
  },
  howIWork: [
    "I write down the check, not just the result.",
    "I prefer a plain pipeline I can explain over a clever one I cannot.",
    "I ask the domain expert early.",
  ],
  quote: "Coordination is a form of care.",
  leadership: {
    intro:
      "The work outside the code: running a student organization and coordinating volunteers at Borobudur. The numbers are the point.",
    roles: [
      {
        meta: "President / 2026",
        org: "Kamadhis UGM",
        stats: [
          { value: "30", label: "executive members" },
          { value: "8", label: "divisions" },
        ],
      },
      {
        meta: "Coordinator / 2026",
        org: "Dharmasanti Waisak",
        stats: [{ value: "49", label: "volunteers at Borobudur" }],
      },
    ],
    also: {
      label: "Also",
      text: "Co-Facilitator, PIONIR Gadjah Mada 2025",
    },
  },
} as const;
