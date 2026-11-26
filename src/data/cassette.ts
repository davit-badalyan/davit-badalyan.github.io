// Cassette LLC projects (Sep 2022 – May 2023). Hyper-Casual Mobile Games made for publisher tests.
// Media lives in the separate repo davit-badalyan/portfolio-media-cassette-llc (GitHub Pages),
// one folder per slug: build URLs as `${cassetteMediaBase}${slug}/${src}`.
// Same shape as armath.ts (CommercialProject). Recorded on a phone, so every video and screenshot is
// portrait only: highlights/full items have only a `portrait` version. "full" (the "Gameplay" tab) is
// the one recording per game split into chapters (levels, or map stages for Simple Balls ASMR).

import type { CommercialProject } from "./armath";

export const cassetteMediaBase = "https://davit-badalyan.github.io/portfolio-media-cassette-llc/";

export const cassetteProjects: CommercialProject[] = [
  {
    "slug": "simple-balls-asmr",
    "title": "Simple Balls ASMR",
    "context": "Cassette LLC",
    "year": "2023",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "Mobile Game Developer",
    "team": "Solo",
    "type": "Mobile Game",
    "genre": "Hyper-Casual",
    "game": "Simple Balls ASMR",
    "platform": "iOS, Android",
    "company": "Cassette LLC",
    "tech": [
      "C#",
      "Unity"
    ],
    "aiTools": [],
    "description": "Shoot balls onto moving platforms, merge matching balls, and upgrade and unlock platforms to earn more for further upgrades.",
    "overview": "Add, merge and upgrade balls on a spinning ring to raise the income, unlock new balls and move on to the next map.",
    "links": {},
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1128
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1128,
        "duration": 5.03
      },
      "clips": [
        {
          "label": "Add & Merge Balls",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 12.06,
            "hasAudio": true
          }
        },
        {
          "label": "My Balls",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 10.03,
            "hasAudio": true
          }
        },
        {
          "label": "New Ball Unlocked",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 12.01,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Route",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 13.03,
            "hasAudio": true
          }
        },
        {
          "label": "Next Map",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 17.02,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Map 1 · First Balls",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 181.56,
            "hasAudio": true
          }
        },
        {
          "label": "Map 1 · New Ball Unlocked",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 210.01,
            "hasAudio": true
          }
        },
        {
          "label": "Map 1 · Route Upgrades",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 185.02,
            "hasAudio": true
          }
        },
        {
          "label": "Map 1 · Full Ring",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 180.03,
            "hasAudio": true
          }
        },
        {
          "label": "Map 2 · New Track",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 170.39,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        }
      ]
    }
  },
  {
    "slug": "hand-adventure",
    "title": "Hand Adventure",
    "context": "Cassette LLC",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "Mobile Game Developer",
    "team": "Solo",
    "type": "Mobile Game",
    "genre": "Hyper-Casual",
    "game": "Hand Adventure",
    "platform": "iOS, Android",
    "company": "Cassette LLC",
    "tech": [
      "C#",
      "Unity"
    ],
    "aiTools": [],
    "description": "Control a crawling hand, clear the path of soldiers, then rescue a girl and guide her to the exit.",
    "overview": "Crawl past the guards' vision cones, take them out from behind, then free the girl and lead her to the exit, across six levels with escapes and a fail.",
    "links": {},
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1128
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1128,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Drag to Move",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 9.61,
            "hasAudio": false
          }
        },
        {
          "label": "Get Closer to Attack",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 12.53,
            "hasAudio": false
          }
        },
        {
          "label": "Free the Girl & Escape",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 13.36,
            "hasAudio": false
          }
        },
        {
          "label": "Smash the Furniture",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 13.03,
            "hasAudio": false
          }
        },
        {
          "label": "Level Failed",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 10.63,
            "hasAudio": false
          }
        }
      ],
      "full": [
        {
          "label": "Level 1 · Tutorial",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 61.96,
            "hasAudio": false
          }
        },
        {
          "label": "Level 2 · Smash the Furniture",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 79.28,
            "hasAudio": false
          }
        },
        {
          "label": "Level 3 · Take Down the Guards",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 43.63,
            "hasAudio": false
          }
        },
        {
          "label": "Level 4 · Fail & Retry",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 71.5,
            "hasAudio": false
          }
        },
        {
          "label": "Level 5 · Escape the Guards",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 58.83,
            "hasAudio": false
          }
        },
        {
          "label": "Level 6 · Level Failed",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 888,
            "height": 1856,
            "duration": 17.83,
            "hasAudio": false
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        }
      ]
    }
  },
  {
    "slug": "dig-to-run",
    "title": "Dig To Run",
    "context": "Cassette LLC",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "Mobile Game Developer",
    "team": "Solo",
    "type": "Mobile Game",
    "genre": "Hyper-Casual",
    "game": "Dig To Run",
    "platform": "iOS, Android",
    "company": "Cassette LLC",
    "tech": [
      "C#",
      "Unity"
    ],
    "aiTools": [],
    "description": "Dig a path for a rolling ball, collect points and launch it from a trampoline to hit the highest multiplier possible.",
    "overview": "Swipe to dig a path for the rolling ball, collect coins and launch it into the multiplier blocks, across five levels ending in a race.",
    "links": {},
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1128
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1128,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Swipe to Clear the Path",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 12.01,
            "hasAudio": false
          }
        },
        {
          "label": "Launch & Multipliers",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 15.02,
            "hasAudio": false
          }
        },
        {
          "label": "Collect the Coins",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 10.01,
            "hasAudio": false
          }
        },
        {
          "label": "Race",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 13.83,
            "hasAudio": false
          }
        },
        {
          "label": "Victory",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 15.22,
            "hasAudio": false
          }
        }
      ],
      "full": [
        {
          "label": "Level 1 · Tutorial",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 888,
            "height": 1856,
            "duration": 31.21,
            "hasAudio": false
          }
        },
        {
          "label": "Level 2 · Collect the Coins",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 888,
            "height": 1856,
            "duration": 38.76,
            "hasAudio": false
          }
        },
        {
          "label": "Level 3 · Long Walls",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 888,
            "height": 1856,
            "duration": 41.88,
            "hasAudio": false
          }
        },
        {
          "label": "Level 4 · Jump Pads",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 888,
            "height": 1856,
            "duration": 45.41,
            "hasAudio": false
          }
        },
        {
          "label": "Level 5 · Race",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 888,
            "height": 1856,
            "duration": 56.02,
            "hasAudio": false
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 888,
          "height": 1856
        }
      ]
    }
  }
];
