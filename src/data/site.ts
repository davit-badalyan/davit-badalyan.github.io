// Single source of truth for all site text. Same wording as the CV.
// Edit here; pages read from this file.

export const profile = {
  name: "Davit Badalyan",
  title: "Game Developer · Unity, HTML5 Games & Playable Ads", // About page header and CV header
  pageTitle: "Game Developer, Programmer, CS & CG Enthusiast", // Work page tab title and social image alt (unchanged)
  shortTitle: "Game Developer", // short role, kept for later (the home page tab title uses `pageTitle`)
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

/** About text in three paragraphs (About page and CV "Summary"): a general introduction; the CV versions have their own. Join with a space for meta descriptions. */
export const about = [
  "Game developer and programmer specializing in Unity (C#) and HTML5 (JavaScript, TypeScript) game development, with 5+ years of experience building playable ads, HTML5 games, and mobile games for iOS and Android. Bachelor's and master's degrees in information technology from the National Polytechnic University of Armenia.",
  "Experienced in hyper-casual, hybrid-casual, and midcore game development and in interactive ad creatives for user acquisition, with a focus on gameplay programming, game systems, architecture, tools, UI, and performance optimization, using Unity, PixiJS, Phaser, and Three.js.",
  "A CS and CG enthusiast who enjoys combining computer science, computer graphics, shaders, math, and game development, and who thrives in collaborative, feedback-driven teams where I can take ownership, improve product quality, and grow through technical challenges.",
] as const;

/** The About text as one string (meta descriptions). */
export const aboutText = about.join(" ");

export const experience = [
  {
    "role": "HTML5 Games & Playable Ads Developer",
    "company": "Playrix",
    "id": "playrix",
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
      "Developed 40+ 3D playable ads from scratch in Three.js, with TypeScript and JavaScript, for Fishdom, Township, Gardenscapes, and Homescapes in the Marketing Creatives team.",
      "Built gameplay, tutorials, end cards, and responsive portrait and landscape layouts, optimizing models, textures, and assets for 2 MB and 5 MB limits and smooth performance on mobile.",
      "Extended the team's shared playable framework and worked with artists, game designers, and producers on new playables for UA campaigns across ad networks."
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
      "Refined my master's thesis project \"Shaders In Computer Graphics\", a real-time rendering application with GLSL shaders, in C++ and OpenGL, as part of an academic practice.",
      "Structured it into modular, extensible systems, as a foundation that can grow into a game engine or a graphics framework.",
      "Improved the project based on feedback from industry professionals at the studio."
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
      "Developed gameplay systems, in-game logic, UI, shop and economy features, and custom editor tools for midcore and hybrid-casual mobile games in Unity (C#) for iOS and Android.",
      "Built on Zenject and VContainer, UniRx and R3, ScriptableObjects, Addressables, and URP, integrated GameAnalytics, and profiled and optimized performance on mobile devices.",
      "Worked with developers, artists, game designers, and international publishing partners to iterate on game design, monetization, and performance based on testing and player feedback."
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
      "Developed hyper-casual mobile games from scratch in Unity (C#) as the main developer, owning gameplay mechanics, systems, and UI end to end.",
      "Built game systems with ScriptableObjects and DOTween, integrated GameAnalytics, and optimized build size and performance for mobile devices.",
      "Prototyped and iterated rapidly with game designers and publishers such as Voodoo and Supersonic Studios, based on publisher test results and performance data."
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
      "Developed 20+ playable ads and HTML5 games from scratch with JavaScript, TypeScript, PixiJS, Phaser, and Spine, including playables recreating the core loops of popular mobile games.",
      "Delivered MRAID builds per ad network within 2 MB and 5 MB limits, with asset optimization, responsive portrait and landscape layouts, and localization, tested across devices.",
      "Built and improved shared playable templates on an MVC architecture, and worked with developers, artists, and game designers on creatives for CrossInstall, MoPub, Aarki, Playrix, and Voodoo."
    ]
  }
];

export const education = [
  {
    "title": "Master's Degree in Information Technology",
    "id": "npua-masters",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2024 – Jun 2026",
    "duration": "2 yrs",
    "bullets": [
      "Specialized in advanced IT disciplines including big data, data mining, artificial intelligence, and networking.",
      "Defended a master's thesis project titled \"Shaders In Computer Graphics\"."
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
    "title": "Bachelor's Degree in Information Technology",
    "id": "npua-bachelors",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2020 – Jun 2024",
    "duration": "4 yrs",
    "bullets": [
      "Deepened knowledge in modern IT, covering software systems, databases, networks, and applied computer science.",
      "Defended a diploma project titled \"Mathematics In Game Development\"."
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
    "title": "Software Technician Diploma",
    "id": "npua-diploma",
    "school": "National Polytechnic University of Armenia",
    "logo": "npua",
    "location": "Yerevan, Armenia",
    "dates": "Sep 2014 – Jun 2018",
    "duration": "4 yrs",
    "bullets": [
      "Built a solid foundation in programming, computer science, operating systems, web, networking, and databases.",
      "Defended a diploma website project titled \"Gaming Industry News\"."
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

/** Training (courses outside formal education): its own Resume / CV section after Education. Same shape as `education`. */
export const training = [
  {
    "title": "Game Development, Programming & 3D Modeling",
    "id": "tumo",
    "school": "TUMO Center for Creative Technologies",
    "logo": "tumo",
    "location": "Yerevan, Armenia",
    "dates": "Oct 2017 – Feb 2021",
    "duration": "4 yrs",
    "bullets": [
      "Gained foundations in game development, programming, and digital creativity through workshops and projects."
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
  }
];

// Skills (About page and every CV), in display order (nothing is sorted in code): small groups
// first, big ones last, so each row of three containers holds similar heights. Each group is a
// small container: `items` are what Davit used in commercial work, `familiar` what he knows from
// personal projects and study (shown under a "Familiar" line, muted). Track-specific groups (Unity
// Stack, Playable Ads) live in scripts/cv/variants.mjs, in those CV versions only.
export type SkillGroup = { label: string; items: readonly string[]; familiar?: readonly string[] };

export const skills: readonly SkillGroup[] = [
  { "label": "Web", "items": ["HTML", "CSS"] },
  { "label": "Version Control", "items": ["Git", "GitHub"] },
  { "label": "AI Tools", "items": ["Claude", "ChatGPT", "GitHub Copilot"] },
  { "label": "Build & Mobile Tools", "items": ["Xcode", "Android Studio", "Webpack"], "familiar": ["CMake"] },
  { "label": "Game Engines / Frameworks", "items": ["Unity", "PixiJS", "Phaser", "Three.js"], "familiar": ["Godot", "Unreal Engine"] },
  { "label": "Programming Languages", "items": ["C#", "JavaScript", "TypeScript"], "familiar": ["C", "C++", "PHP", "Python", "SQL"] },
  { "label": "Graphics & Shaders", "items": ["HLSL", "ShaderLab"], "familiar": ["OpenGL", "GLSL", "GLFW", "GLM", "GLAD", "Dear ImGui"] },
  { "label": "Art & Design", "items": ["Adobe Photoshop", "Blender", "Figma", "Spine"], "familiar": ["Adobe Illustrator", "Adobe Premiere Pro", "CorelDRAW"] }
];

/** AI tools (About page), from the "AI Tools" skills group. */
export const aiTools: readonly string[] = skills.find((group) => group.label === "AI Tools")?.items ?? [];

/** Languages (About page and CV). `level` is CEFR + its name, shown after the language. */
export const languages = {
  native: "Armenian",
  other: [
    { name: "English", level: "C1 (Advanced)" },
    { name: "Russian", level: "C1 (Advanced)" }
  ]
} as const;

export const projectsSummary = {
  /** First link: the portfolio itself, "Portfolio · davit-badalyan.github.io" (About page and CV). */
  portfolioLabel: "Portfolio",
  text: "Commercial, personal, and academic projects.",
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
    "about": "Playable Ads I built at Playrix for Township, Gardenscapes, Homescapes, and Fishdom. When the same playable was made for several games or in a few versions with small changes, they share one card."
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

// Home hero: the three tall cards next to the intro (≥1024px they also show mini infographics built from `companies` and `personalProjects`). Later they become the featured-project video frames.
export const heroStats = [
  { label: "Projects", value: "75+" },
  { label: "Studios", value: "4" },
  { label: "Since", value: "2020" },
] as const;

export const contactIntro = "Email is the fastest way to reach me. I usually reply within a couple of days.";
