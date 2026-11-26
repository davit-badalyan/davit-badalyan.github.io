// Single source of truth for all site text. Same wording as the CV.
// Edit here; pages read from this file.

export const profile = {
  name: "Davit Badalyan",
  title: "Game Developer · Unity, HTML5 Games & Playable Ads", // About page header and CV header
  pageTitle: "Game Developer, Programmer, CS & CG Enthusiast", // Work page tab title and social image alt (unchanged)
  shortTitle: "Game Developer", // short role, kept for later (the home page tab title uses `pageTitle`)
  tagline: "Unity, HTML5 Games & Playable Ads",
  metaDescription: "Game Developer, Programmer, and CS & CG Enthusiast from Yerevan, Armenia, specializing in Unity, HTML5 Games, and Playable Ads.",
  heroHeadline: "Unity, HTML5 Games and Playable Ads.",
  heroIntro: "Game Developer, Programmer, and CS & CG Enthusiast, experienced in Unity and Web-Based Game Development, including Playable Ads and HTML5 Games.",
  location: "Yerevan, Armenia",
  email: "davit.badalyan.00@gmail.com",
  cvPath: "cv/davit-badalyan-cv.pdf", // relative to public/, always use withBase()
  photoPath: "images/profile/profile.jpg", // About page portrait, 4:5 (800×1000)
  avatarPath: "images/profile/avatar.jpg", // header avatar, square (192×192), shown as a circle
} as const;

export const socials = [
  { name: "LinkedIn", handle: "Davit Badalyan", href: "https://www.linkedin.com/in/d-badalyan/" },
  { name: "GitHub", handle: "davit-badalyan", href: "https://github.com/davit-badalyan" },
  { name: "X", handle: "@d_badalyan", href: "https://x.com/d_badalyan" },
] as const;

/** About text in three paragraphs (About page and CV "About Me"); join with a space for meta descriptions. */
export const about = [
  "Game Developer and Programmer specializing in Unity (C#) and HTML5 (JavaScript, TypeScript) Game Development, with 5+ years of experience building Playable Ads, HTML5 Games, and Mobile Games for iOS and Android. Bachelor's and Master's degrees in Information Technology from the National Polytechnic University of Armenia.",
  "Experienced in Hyper-Casual, Hybrid-Casual, and Midcore Game Development and in Interactive Ad Creatives for User Acquisition, with a focus on Gameplay Programming, Game Systems, Architecture, Tools, UI, and Performance Optimization, using Unity, PixiJS, Phaser, and Three.js.",
  "A CS and CG Enthusiast who enjoys combining Computer Science, Computer Graphics, Shaders, Math, and Game Development, and who thrives in collaborative, feedback-driven teams where I can take ownership, improve product quality, and grow through technical challenges.",
] as const;

/** The About text as one string (meta descriptions). */
export const aboutText = about.join(" ");

/** About facts card: each row has a line icon or a logo, a label and a value. */
export const aboutFacts = {
  basedIn: { label: "Based in", icon: "location", flag: "flag-am", value: "Yerevan, Armenia" },
  education: {
    label: "Education",
    logo: "npua",
    value: "MSc & BSc, Information Technology",
    detail: "National Polytechnic University of Armenia",
  },
  languages: { label: "Languages", icon: "languages", items: ["Armenian", "English", "Russian"] },
  experience: { label: "Experience", icon: "briefcase", value: "Since 2020" },
} as const;

export const focusAreas = [
  "Gameplay Systems",
  "Core Game Logic",
  "Architecture",
  "Shaders",
  "Tools",
  "UI"
] as const;
export const programmingLanguages = [
  "C#",
  "JavaScript",
  "TypeScript"
] as const;
export const enginesFrameworks = [
  "Unity",
  "PixiJS",
  "Phaser",
  "Three.js"
] as const;

export const experience = [
  {
    "role": "HTML5 Games & Playable Ads Developer",
    "company": "Playrix",
    "logo": "playrix",
    "location": "Yerevan, Armenia",
    "dates": "Oct 2025 – Oct 2026",
    "duration": "1 yr 1 mo",
    "links": [
      {
        "label": "Website",
        "href": "https://playrix.com/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/company/playrix-entertainment/"
      }
    ],
    "bullets": [
      "Developed 40+ Playable Ads from scratch in the Marketing Creatives team for Fishdom, Township, Gardenscapes, and Homescapes, using JavaScript, TypeScript, and Three.js.",
      "Wrote modular, reusable code following OOP and SOLID principles, focusing on Performance Optimization, Visual Polish, and Player Engagement.",
      "Worked closely with Artists, Game Designers, and Producers, from concept to final delivery, on Creatives for large-scale User Acquisition (UA) campaigns across Ad Networks."
    ]
  },
  {
    "role": "Computer Graphics Apprentice",
    "company": "Triada Studio",
    "id": "triada-studio",
    "logo": "triada-studio",
    "location": "Yerevan, Armenia",
    "dates": "Mar 2026 – Apr 2026",
    "duration": "2 mos",
    "links": [
      {
        "label": "Website",
        "href": "https://triadastudio.com/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/company/triada-studio/"
      }
    ],
    "bullets": [
      "Refined my Master's Thesis Project \"Shaders In Computer Graphics\", a Real-Time Rendering Application in C++, OpenGL, and GLSL, while studying Computer Graphics and Shaders as part of an Academic Practice.",
      "Designed it with Modularity and Extensibility in mind, as a foundation that can grow into a Game Engine or a Graphics Framework.",
      "Worked with Industry Professionals, improving the project based on their feedback."
    ]
  },
  {
    "role": "Mobile Game Developer",
    "company": "ArmNomads Games",
    "id": "armnomads-games",
    "logo": "armnomads-games",
    "location": "Yerevan, Armenia",
    "dates": "Jul 2023 – Sep 2025",
    "duration": "2 yrs 3 mos",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/company/armnomads/"
      }
    ],
    "bullets": [
      "Developed Gameplay Systems, Tools, In-Game Logic, and UI for Midcore and Hybrid-Casual Mobile Games in Unity (C#) for iOS and Android, delivering polished, engaging Player Experiences.",
      "Followed OOP, SOLID, and Clean Code principles, keeping systems scalable and maintainable.",
      "Worked closely with Developers, Artists, Game Designers, and international Publishing Partners and Studios to iterate on Game Design, optimize Monetization Systems, and improve Game Performance based on Testing and Player Feedback."
    ]
  },
  {
    "role": "Mobile Game Developer",
    "company": "Cassette LLC",
    "id": "cassette-llc",
    "logo": "cassette-llc",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2022 – May 2023",
    "duration": "9 mos",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/company/cassette-llc/"
      }
    ],
    "bullets": [
      "Developed Hyper-Casual Mobile Games from scratch in Unity (C#) as the main Developer, owning Gameplay Mechanics, Systems, and UI end to end.",
      "Wrote clean, reusable code following OOP and SOLID principles, focusing on Rapid Prototyping, Rapid Iteration, Build Optimization, and a smooth Player Experience.",
      "Worked closely with Game Designers and iterated on games with Publishers such as Voodoo and Supersonic Studios, based on Publisher Test Results and Performance Data."
    ]
  },
  {
    "id": "armath-ai",
    "role": "HTML5 Games & Playable Ads Developer",
    "company": "Armath AI",
    "logo": "armath-ai",
    "location": "Yerevan, Armenia",
    "dates": "Dec 2020 – Jun 2022",
    "duration": "1 yr 7 mos",
    "links": [
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/company/armathai/"
      }
    ],
    "bullets": [
      "Developed 20+ Playable Ads and HTML5 Games from scratch with JavaScript, TypeScript, PixiJS, Phaser, and Spine.",
      "Structured each project with OOP, SOLID principles, MVC Architecture, and Clean Code, optimized for fast loading and smooth Performance across Browsers and Devices.",
      "Worked closely with Developers, Artists, and Game Designers, testing and iterating on high-performance Creatives for major Ad Networks and Publishers, including CrossInstall, MoPub, Aarki, Playrix, and Voodoo."
    ]
  }
];

export const education = [
  {
    "title": "Master's Degree",
    "id": "npua-masters",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2024 – Jun 2026",
    "duration": "2 yrs",
    "field": "Information Technology",
    "bullets": [
      "Specialized in advanced IT disciplines including Big Data, Data Mining, Artificial Intelligence, and Networking.",
      "Defended a Master's Thesis Project titled \"Shaders In Computer Graphics\"."
    ],
    "links": [
      {
        "label": "Website",
        "href": "https://polytech.am/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/school/polytech-armenia/"
      }
    ]
  },
  {
    "title": "Bachelor's Degree",
    "id": "npua-bachelors",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2020 – Jun 2024",
    "duration": "4 yrs",
    "field": "Information Technology",
    "bullets": [
      "Deepened knowledge in modern Information Technologies, covering Software Systems, Databases, Networks, applied Computer Science, and more.",
      "Defended a Diploma Project titled \"Mathematics In Game Development\"."
    ],
    "links": [
      {
        "label": "Website",
        "href": "https://polytech.am/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/school/polytech-armenia/"
      }
    ]
  },
  {
    "title": "Student",
    "school": "TUMO Center for Creative Technologies",
    "logo": "tumo",
    "location": "Yerevan, Armenia",
    "dates": "Oct 2017 – Feb 2021",
    "duration": "3 yrs 5 mos",
    "field": "Game Development, Programming, 3D Modeling",
    "bullets": [
      "Gained foundational experience in Game Development, Programming, and Digital Creativity through practical exercises, workshops, and projects."
    ],
    "links": [
      {
        "label": "Website",
        "href": "https://tumo.org/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/school/tumo-center-for-creative-technologies/"
      }
    ]
  },
  {
    "title": "Software Technician Diploma",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2014 – Jun 2018",
    "duration": "4 yrs",
    "field": "Software for Automated Systems and Computers",
    "bullets": [
      "Built a solid foundation in Programming, Computer Science, Computer Systems, Operating Systems, Web Technologies, Networking, Databases, and more.",
      "Developed and defended a Newsletter Website dedicated to Gaming Industry News as a Diploma Project."
    ],
    "links": [
      {
        "label": "Website",
        "href": "https://polytech.am/"
      },
      {
        "label": "LinkedIn",
        "href": "https://www.linkedin.com/school/polytech-armenia/"
      }
    ]
  }
];

export const skills = [
  {
    "label": "Programming Languages",
    "items": [
      "C#",
      "JavaScript",
      "TypeScript"
    ]
  },
  {
    "label": "Game Engines / Frameworks",
    "items": [
      "Unity",
      "PixiJS",
      "Phaser",
      "Three.js"
    ]
  },
  {
    "label": "IDE",
    "items": [
      "JetBrains",
      "Visual Studio Code",
      "Visual Studio"
    ]
  },
  {
    "label": "AI Tools",
    "items": [
      "ChatGPT",
      "Claude",
      "GitHub Copilot"
    ]
  },
  {
    "label": "Version Control",
    "items": [
      "Git",
      "GitHub"
    ]
  },
  {
    "label": "Operating Systems",
    "items": [
      "Linux",
      "macOS",
      "Windows"
    ]
  },
  {
    "label": "Task Management",
    "wide": true,
    "items": [
      "Notion",
      "Obsidian",
      "Miro",
      "Trello",
      "Asana",
      "ClickUp"
    ]
  },
  {
    "label": "Familiar With",
    "wide": true,
    "secondary": true,
    "groups": [
      { "label": "Languages & Web", "items": ["C", "C++", "CSS", "HTML", "PHP", "Python", "SQL"] },
      { "label": "Graphics & Shaders", "items": ["Dear ImGui", "GLAD", "GLFW", "GLM", "GLSL", "HLSL", "OpenGL", "ShaderLab"] },
      { "label": "Engines & Playables", "items": ["Godot", "Luna", "Unity Playworks", "Unreal Engine"] },
      { "label": "Build & Mobile Tools", "items": ["Android Studio", "CMake", "Webpack", "Xcode"] },
      { "label": "Art & Design", "items": ["Adobe Illustrator", "Adobe Premiere Pro", "Adobe Photoshop", "CorelDRAW", "Blender", "Spine", "Canva", "Figma"] },
      { "label": "Office", "items": ["Google Docs", "Google Sheets", "Google Slides", "Microsoft Office"] }
    ]
  }
];

/** AI tools (About page), from the "AI Tools" skills group. */
export const aiTools: readonly string[] = skills.find((group) => group.label === "AI Tools")?.items ?? [];

export const languages = { native: "Armenian", other: ["English", "Russian"] } as const;

export const softSkills = {
  core: [
  "Friendly",
  "Punctual",
  "Organized",
  "Fast Learner",
  "Team Player",
  "Responsible"
],
  workEthic: [
  "Hard-Working",
  "Goal-Oriented",
  "Growth-Minded"
],
} as const;

export const projectsSummary = {
  /** First link: the portfolio itself, "Portfolio · davit-badalyan.github.io" (About page and CV). */
  portfolioLabel: "Portfolio",
  text: "Game Development and Programming projects spanning Coursework, Personal Work, and Professional Experience, including Gameplay Systems, Interactive Applications, and Software Architecture.",
  links: [
    { label: "davit-badalyan", href: "https://github.com/davit-badalyan", icon: "GitHub" },
    { label: "your-digital-research", href: "https://github.com/your-digital-research", icon: "GitHub" },
  ],
} as const;

// Work page: the company table (commercial work only). projectCount = projects shown on the site.
// hasUnlistedProjects: true = more projects exist that are not shown (NDA / no access).
// countLabel: the rounded, displayed count for such companies (e.g. "40+"). projectCount stays the real listed number (used for bar proportions and sums).
/** Logos for clients I have not worked for (shown in a project's Client cell). Slug = file in
 *  public/images/logos/<slug>.png. */
export const clientLogos: Record<string, string> = {
  Voodoo: "voodoo",
  Tripledot: "tripledot",
};

// Work page accordion rows. `about` (a one-line description of the work) is not shown at the moment;
// the accordion's panel starts with the project cards.
export const companies = [
  {
    "id": "playrix",
    "logo": "playrix",
    "countLabel": "40+",
    "hasUnlistedProjects": true,
    "start": "2025-10",
    "end": "2026-10",
    "name": "Playrix",
    "role": "HTML5 Games & Playable Ads Developer",
    "period": "Oct 2025 – Oct 2026",
    "duration": "1 yr 1 mo",
    "projectCount": 39,
    "about": "Playable Ads for Fishdom, Township, Gardenscapes, and Homescapes."
  },
  {
    "id": "armnomads-games",
    "logo": "armnomads-games",
    "countLabel": "2+",
    "hasUnlistedProjects": true,
    "start": "2023-07",
    "end": "2025-09",
    "name": "ArmNomads Games",
    "role": "Mobile Game Developer",
    "period": "Jul 2023 – Sep 2025",
    "duration": "2 yrs 3 mos",
    "projectCount": 2,
    "about": "Midcore and Hybrid-Casual Mobile Games."
  },
  {
    "id": "cassette-llc",
    "logo": "cassette-llc",
    "countLabel": "3+",
    "hasUnlistedProjects": true,
    "start": "2022-09",
    "end": "2023-05",
    "name": "Cassette LLC",
    "role": "Mobile Game Developer",
    "period": "Sep 2022 – May 2023",
    "duration": "9 mos",
    "projectCount": 3,
    "about": "Hyper-Casual Mobile Games developed for Publisher Tests with external Publishing Companies. Each game was developed from scratch, covering Gameplay Mechanics, Systems and UI, with Rapid Iteration based on Publisher Test Results, together with Game Designer."
  },
  {
    "id": "armath-ai",
    "logo": "armath-ai",
    "countLabel": "20+",
    "hasUnlistedProjects": true,
    "start": "2020-12",
    "end": "2022-06",
    "name": "Armath AI",
    "role": "HTML5 Games & Playable Ads Developer",
    "period": "Dec 2020 – Jun 2022",
    "duration": "1 yr 7 mos",
    "projectCount": 21,
    "about": "Playable Ads and HTML5 Games for major Ad Networks and Publishers. Each Playable Ad was developed from scratch, optimized for fast loading and smooth Performance across Browsers and Devices, together with Developers, Artists, and Game Designers."
  }
];

// Work page: separate "Personal projects" section — no role, no period.
export const personalProjects = {
  id: "personal",
  title: "Personal Projects",
  countLabel: "10+",
  projectCount: 11,
  about: "Test Assignments, Academic Projects, and Personal Experiments.", // not shown at the moment
} as const;

export const totalProjects = 75;

// Home hero: the three tall cards next to the intro (≥1024px they also show mini infographics built from `companies` and `personalProjects`). Later they become the featured-project video frames.
export const heroStats = [
  { label: "Projects", value: "75+" },
  { label: "Studios", value: "4" },
  { label: "Since", value: "2020" },
] as const;

export const contactIntro = "Email is the fastest way to reach me. I usually reply within a couple of days.";
