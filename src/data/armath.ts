// Armath AI projects (Dec 2020 – Jun 2022). Content: armath-ai-projects-final.xlsx.
// Media lives in the separate repo davit-badalyan/portfolio-media-armath-ai (GitHub Pages),
// one folder per slug: build URLs as `${armathMediaBase}${slug}/${src}`.
// Every playthrough was recorded in portrait AND landscape: clips/full are scenario items with a
// `portrait` and/or `landscape` version (a few have only one; Dune! is landscape only). Screenshots:
// 3 landscape + 3 portrait (Dune!: 6 landscape). Order: Dune! first, then Gardenscapes and King games
// taking turns, then the rest from Snake.io on.

import type { Project } from "./personal";

export const armathMediaBase = "https://davit-badalyan.github.io/portfolio-media-armath-ai/";

export type MediaVideo = { src: string; poster: string; width: number; height: number; duration: number; hasAudio: boolean };
export type OrientedVideo = { label: string; portrait?: MediaVideo; landscape?: MediaVideo };

export type CommercialProject = Omit<Project, "media" | "links"> & {
  company: string;
  genre?: string;
  /** Store name of the game (the one a playable advertises, or the game itself). ArmNomads Games,
   *  Armath AI and Cassette LLC; Playrix has `games` instead. Read it through `gameNames()`, never directly. */
  game?: string;
  /** Every game a playable was made for (Playrix: ["Gardenscapes", "Homescapes", "Township"]).
   *  When set, cards, the sheet and the project page show it under the title as
   *  "(Gardenscapes, Homescapes, Township)" (`gamesLine()`), and the details card's Game row lists it. */
  games?: string[];
  links: Project["links"] & { website?: string };
  media: {
    /** Shape of the cover / loop: Armath AI landscape; Playrix, ArmNomads Games (3:4) and
     *  Cassette LLC portrait. */
    orientation: "landscape" | "portrait";
    cover: { src: string; width: number; height: number };
    loop: { src: string; width: number; height: number; duration: number };
    /** Highlights: key moments, each cut from both orientations of the same playthrough. */
    clips: OrientedVideo[];
    /** The "Gameplay" tab: every recorded playthrough (Win 1, Lose 2, Gameplay, …). */
    full: OrientedVideo[];
    screenshots: { src: string; width: number; height: number; orientation: "portrait" | "landscape" }[];
  };
};

export const armathProjects: CommercialProject[] = [
  {
    "slug": "dune",
    "title": "Dune!",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "HTML5 Game",
    "genre": "Arcade",
    "game": "Dune!",
    "platform": "Web",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS"
    ],
    "aiTools": [],
    "description": "An interactive HTML5 Game version of Dune!, developed at Armath AI to bring the game to web browsers.",
    "overview": "Hold to speed up and dive, release to fly: jump above the line to score, land smoothly on the dunes, and fly all the way to the Moon.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/dune/id1291851950",
      "googlePlay": "https://play.google.com/store/apps/details?id=io.voodoo.dune&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Ride the Dunes",
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.0,
            "hasAudio": true
          }
        },
        {
          "label": "Smooth Landings",
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.6,
            "hasAudio": true
          }
        },
        {
          "label": "To the Moon and Beyond",
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.0,
            "hasAudio": true
          }
        },
        {
          "label": "Game Over",
          "landscape": {
            "src": "clips/04-landscape.mp4",
            "poster": "clips/04-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.6,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Run 1 · 760 Points",
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 39.0,
            "hasAudio": true
          }
        },
        {
          "label": "Run 2 · 620 Points",
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 47.3,
            "hasAudio": true
          }
        },
        {
          "label": "Run 3 · 600 Points",
          "landscape": {
            "src": "full/g3-landscape.mp4",
            "poster": "full/g3-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 36.8,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        }
      ]
    }
  },
  {
    "slug": "gardenscapes-frozen-house-playable-ad",
    "title": "Gardenscapes: Frozen House",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Gardenscapes",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Gardenscapes, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A room-by-room rescue puzzle inside a snowy house, with separate win and lose endings that lead to the install card.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Save Austin",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.7,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.7,
            "hasAudio": true
          }
        },
        {
          "label": "Win End Card",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.57,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.4,
            "hasAudio": true
          }
        },
        {
          "label": "Lose End Card",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.1,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 40.35,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 39.21,
            "hasAudio": true
          }
        },
        {
          "label": "Lose",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 39.21,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 44.91,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "candy-crush-saga-love-letter-playable-ad",
    "title": "Candy Crush Saga: Love Letter",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Match-3",
    "game": "Candy Crush Saga",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Candy Crush Saga, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A timed Match-3 level with the game's characters, ending in a celebration on a win or a Try Again card on a loss.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/candy-crush-saga/id553834731",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.king.candycrushsaga&hl=en&pli=1"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Match-3 Gameplay",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Win Sequence",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.92,
            "hasAudio": true
          }
        },
        {
          "label": "Out of Moves",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 25.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.01,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 25.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.0,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 24.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.07,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "gardenscapes-river-trip-playable-ad",
    "title": "Gardenscapes: River Trip",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Gardenscapes",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Gardenscapes, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Pick the right tools to clear the river, harvest berries, turn them into cupcakes at the bakery, and serve the guests of the café.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Chop the Logs",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 8.3,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.3,
            "hasAudio": true
          }
        },
        {
          "label": "Harvest the Berries",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.6,
            "hasAudio": true
          }
        },
        {
          "label": "Blast the Rocks",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 8,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.4,
            "hasAudio": true
          }
        },
        {
          "label": "Bake the Cupcakes",
          "portrait": {
            "src": "clips/04-portrait.mp4",
            "poster": "clips/04-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 15.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/04-landscape.mp4",
            "poster": "clips/04-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 16,
            "hasAudio": true
          }
        },
        {
          "label": "Win End Card",
          "portrait": {
            "src": "clips/05-portrait.mp4",
            "poster": "clips/05-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.15,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/05-landscape.mp4",
            "poster": "clips/05-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.55,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win 1",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 59.75,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 60.45,
            "hasAudio": true
          }
        },
        {
          "label": "Win 2",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 59.5,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w2-landscape.mp4",
            "poster": "full/w2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 59.6,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "candy-crush-soda-saga-candy-drop-playable-ad",
    "title": "Candy Crush Soda Saga: Candy Drop",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Candy Crush Soda Saga",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Candy Crush Soda Saga, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A timed Pull-the-Pin puzzle: pull the pins in the right order to get the candies to the characters, with separate win and lose endings.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/candy-crush-soda-saga/id850417475",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.king.candycrushsodasaga&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 640
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 640,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Pull the Pins",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Win: Free the Candies",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 10.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 11.92,
            "hasAudio": true
          }
        },
        {
          "label": "Lose: Try Again",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 12.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 11.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win 1",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 22.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 23.0,
            "hasAudio": true
          }
        },
        {
          "label": "Win 2",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 23.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w2-landscape.mp4",
            "poster": "full/w2-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 24.01,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 22.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 20.51,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 23.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 23.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        }
      ]
    }
  },
  {
    "slug": "gardenscapes-treehouse-playable-ad",
    "title": "Gardenscapes: Treehouse",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Gardenscapes",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Gardenscapes, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A Pull-the-Pin puzzle: pull the pins in the right order to send the bees back to their hive and free the way out of the treehouse.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Pull the Pins",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.6,
            "hasAudio": true
          }
        },
        {
          "label": "Win End Card",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.45,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.3,
            "hasAudio": true
          }
        },
        {
          "label": "Lose End Card",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.3,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 23.95,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 22,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 19.5,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 19,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.7,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 19.65,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "candy-crush-saga-egg-hunt-playable-ad",
    "title": "Candy Crush Saga: Egg Hunt",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Match-3",
    "game": "Candy Crush Saga",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Candy Crush Saga, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A timed Easter Match-3 level: remove the jelly to find all the eggs, and combine Color Bombs to clear the whole board.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/candy-crush-saga/id553834731",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.king.candycrushsaga&hl=en&pli=1"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Match-3 Gameplay",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 5.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 5.4,
            "hasAudio": true
          }
        },
        {
          "label": "Win Sequence",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.4,
            "hasAudio": true
          }
        },
        {
          "label": "Out of Time",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 23.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 22.2,
            "hasAudio": true
          }
        },
        {
          "label": "Lose",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 24.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.2,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "gardenscapes-fire-rescue-playable-ad",
    "title": "Gardenscapes: Fire Rescue",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Gardenscapes",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Gardenscapes, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A number tower puzzle: beat the weaker animals first to grow stronger, collect their water buckets, and put out the fire in the house.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Story Intro",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 5.3,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 5.3,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Tower",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 13.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 14,
            "hasAudio": true
          }
        },
        {
          "label": "Win End Card",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.05,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.3,
            "hasAudio": true
          }
        },
        {
          "label": "Lose End Card",
          "portrait": {
            "src": "clips/04-portrait.mp4",
            "poster": "clips/04-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/04-landscape.mp4",
            "poster": "clips/04-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 41.05,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 41.2,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.7,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 18.7,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 23.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 32.3,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "candy-crush-soda-saga-escape-playable-ad",
    "title": "Candy Crush Soda Saga: Escape",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Candy Crush Soda Saga",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Candy Crush Soda Saga, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A Pull-the-Pin puzzle: pull the right pins to fill the tank with soda and swim out through the pipe, and keep the candies and the ice away.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/candy-crush-soda-saga/id850417475",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.king.candycrushsodasaga&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 640
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 640,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Pull the Pins",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 6.6,
            "hasAudio": true
          }
        },
        {
          "label": "Win: Escape Through the Pipe",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 8.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 8.6,
            "hasAudio": true
          }
        },
        {
          "label": "Lose: Buried in Candies",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 9.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 9.8,
            "hasAudio": true
          }
        },
        {
          "label": "Lose: Frozen in Ice",
          "portrait": {
            "src": "clips/04-portrait.mp4",
            "poster": "clips/04-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/04-landscape.mp4",
            "poster": "clips/04-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 8.8,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 27.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 27.2,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 25.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 23.2,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 25.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 26.6,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 3",
          "portrait": {
            "src": "full/l3-portrait.mp4",
            "poster": "full/l3-portrait.jpg",
            "width": 660,
            "height": 1320,
            "duration": 21.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l3-landscape.mp4",
            "poster": "full/l3-landscape.jpg",
            "width": 1760,
            "height": 880,
            "duration": 22,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1760,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1320
        }
      ]
    }
  },
  {
    "slug": "gardenscapes-winter-cabin-playable-ad",
    "title": "Gardenscapes: Winter Cabin",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Gardenscapes",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Gardenscapes, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A short story in a frozen cabin: press and wiggle the saw to cut the branch, close the window, and tap to light the stove.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Story Intro",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 4.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 5.5,
            "hasAudio": true
          }
        },
        {
          "label": "Saw the Branch",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.8,
            "hasAudio": true
          }
        },
        {
          "label": "Tap to Light the Stove",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.7,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.8,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 28.2,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 25.3,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "candy-crush-saga-pull-the-pin-playable-ad",
    "title": "Candy Crush Saga: Pull the Pin",
    "context": "Armath AI",
    "year": "2022",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Candy Crush Saga",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "PixiJS",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Candy Crush Saga, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A Pull-the-Pin puzzle: pull the pins in the right order to drop each kind of candy into the right basket.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/candy-crush-saga/id553834731",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.king.candycrushsaga&hl=en&pli=1"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Pull the Pins",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.2,
            "hasAudio": true
          }
        },
        {
          "label": "Win Sequence",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.8,
            "hasAudio": true
          }
        },
        {
          "label": "Wrong Basket",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.6,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 21.8,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 19.2,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 20.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 16.4,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.6,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 18.8,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 3",
          "portrait": {
            "src": "full/l3-portrait.mp4",
            "poster": "full/l3-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l3-landscape.mp4",
            "poster": "full/l3-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 17.6,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "snake-io-playable-ad",
    "title": "Snake.io",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Arcade",
    "game": "Snake.io",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Snake.io, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A real-time Snake.io round played with an on-screen joystick: collect dots, eat other snakes and grow, with win and lose endings.",
    "links": {
      "appStore": "https://apps.apple.com/gr/app/snake-io-fun-online-snake/id1104692136",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.amelosinteractive.snake&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Collect & Grow",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Great Job!",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.3,
            "hasAudio": true
          }
        },
        {
          "label": "You Lost",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win 1",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 34.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.38,
            "hasAudio": true
          }
        },
        {
          "label": "Win 2",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 25.52,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 23.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 22.52,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 23.01,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "two-dots-playable-ad",
    "title": "Two Dots",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Puzzle",
    "game": "Two Dots",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Two Dots, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A minimalist drawing puzzle: trace the missing line to complete the shape, with Win and Fail endings.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/two-dots-connect-the-colors/id880178264",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.weplaydots.twodotsandroid&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Draw the Missing Line",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.0,
            "hasAudio": true
          }
        },
        {
          "label": "Win",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.9,
            "hasAudio": true
          }
        },
        {
          "label": "Fail & Retry",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 16.95,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 15.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 25.51,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.0,
            "hasAudio": true
          }
        },
        {
          "label": "Lose",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 31.04,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 28.01,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "idle-farm-tycoon-playable-ad",
    "title": "Idle Farm Tycoon",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Idle / Tycoon",
    "game": "Idle Farm Tycoon - Merge Game",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Idle Farm Tycoon, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Merge crops and vehicles to grow the farm's income, in two playthroughs with different end cards.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/idle-farm-tycoon-merge-game/id1531074008",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.fancyelephant.idlemergetycoon&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Merge the Trucks",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Keep Farming",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.4,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.92,
            "hasAudio": true
          }
        },
        {
          "label": "Well Done!",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 8.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Round 1 · Keep Farming",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 28.51,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 27.02,
            "hasAudio": true
          }
        },
        {
          "label": "Round 2 · Well Done!",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w2-landscape.mp4",
            "poster": "full/w2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 21.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "beat-maker-pro-playable-ad",
    "title": "Beat Maker Pro",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Music",
    "game": "Beat Maker Pro: DJ Drum Pad",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Beat Maker Pro, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Tap the glowing pads in rhythm to fill the track, then pick the next song on the end card.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/beat-maker-pro-music-game/id1362013798",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.mwm.sampler&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Tutorial & Beat Pads",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 13.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 13.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose Your Next Song",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 13.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 13.0,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 32.51,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 32.71,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "idle-firefighter-playable-ad",
    "title": "Idle Firefighter",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Idle / Tycoon",
    "game": "Idle Firefighter",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Idle Firefighter, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Build up a fire station by buying fire trucks, levelling up and hiring a captain, ending with the call to become the next fire chief.",
    "links": {
      "appStore": "https://apps.apple.com/uy/app/idle-firefighter-tycoon/id1560178364",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.handsomeoldtree.idlefirefightertycoon&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Upgrade the Fire Department",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Expand the Station",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Become the Fire Chief",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.92,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 51.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 48.01,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "solitaire-playable-ad",
    "title": "Solitaire",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Card",
    "game": "Solitaire, Klondike Card Games",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Solitaire, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A short Klondike Solitaire round in an underwater setting, played through two different card sequences.",
    "links": {
      "appStore": "https://apps.apple.com/fj/app/solitaire-klondike-card-games/id6443760633",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.solitaire.daily.challenge.card.game&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Tap to Start",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Board",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.6,
            "hasAudio": true
          }
        },
        {
          "label": "Quick Win",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Round 1 · Clear the Board",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 21.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 25.72,
            "hasAudio": true
          }
        },
        {
          "label": "Round 2 · Quick Win",
          "portrait": {
            "src": "full/g2-portrait.mp4",
            "poster": "full/g2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 18.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 17.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "bingo-journey-playable-ad",
    "title": "Bingo Journey",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Bingo",
    "game": "Bingo Journey",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Bingo Journey, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Mark the called numbers to get Bingo and help the character travel to Paris, in two playthroughs.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/bingo-journey-live-bingo-games/id1442895889",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.bingo.scape.android.free&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Help Bingo Reach Paris",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.0,
            "hasAudio": true
          }
        },
        {
          "label": "Daub the Numbers",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.0,
            "hasAudio": true
          }
        },
        {
          "label": "Bingo & Paris",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Round 1 · Bingo to Paris",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 22.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 24.51,
            "hasAudio": true
          }
        },
        {
          "label": "Round 2 · Faster Bingo",
          "portrait": {
            "src": "full/g2-portrait.mp4",
            "poster": "full/g2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 29.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 25.02,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "kings-throne-playable-ad",
    "title": "King's Throne",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Story",
    "game": "King's Throne: Royal Delights",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for King's Throne, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A story-driven choice: pick a maiden and send her the right gift, with two win and two lose outcomes.",
    "links": {
      "googlePlay": "https://play.google.com/store/apps/details?id=com.ksrgland.goat&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Choose a Maiden",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.0,
            "hasAudio": true
          }
        },
        {
          "label": "Send the Right Gift",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 6.0,
            "hasAudio": true
          }
        },
        {
          "label": "Wrong Gift: She Ran Away",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.62,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win 1",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 22.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 21.01,
            "hasAudio": true
          }
        },
        {
          "label": "Win 2",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 24.51,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w2-landscape.mp4",
            "poster": "full/w2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 22.51,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 1",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 26.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 26.7,
            "hasAudio": true
          }
        },
        {
          "label": "Lose 2",
          "portrait": {
            "src": "full/l2-portrait.mp4",
            "poster": "full/l2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 23.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l2-landscape.mp4",
            "poster": "full/l2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 26.88,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "design-star-room-makeover-playable-ad",
    "title": "Design Star Room Makeover",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Home Design",
    "game": "Home Design Star",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Design Star, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Redecorate an attic room by choosing furniture and materials within a budget.",
    "links": {
      "googlePlay": "https://play.google.com/store/apps/details?id=com.cookapps.redesignstar.homemakeover&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Design Within the Budget",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Swap the Materials",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.0,
            "hasAudio": true
          }
        },
        {
          "label": "End Card",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.92,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 33.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 32.02,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "word-pearls-playable-ad",
    "title": "Word Pearls",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Word Puzzle",
    "game": "Word Pearls: Word Games",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Word Pearls, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Pick a category and connect the bubbles to complete the words, played in the Nature, Pop Culture and Science categories.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/word-pearls-word-games/id1467451327",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.oakgames.wordgame&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Nature Round",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Pop Culture Round",
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.0,
            "hasAudio": true
          }
        },
        {
          "label": "Science Round",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.0,
            "hasAudio": true
          }
        },
        {
          "label": "Well Done!",
          "portrait": {
            "src": "clips/04-portrait.mp4",
            "poster": "clips/04-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.98,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/04-landscape.mp4",
            "poster": "clips/04-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.2,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Nature",
          "portrait": {
            "src": "full/nat-portrait.mp4",
            "poster": "full/nat-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 27.1,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/nat-landscape.mp4",
            "poster": "full/nat-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 27.29,
            "hasAudio": true
          }
        },
        {
          "label": "Pop Culture",
          "landscape": {
            "src": "full/pop-landscape.mp4",
            "poster": "full/pop-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 26.7,
            "hasAudio": true
          }
        },
        {
          "label": "Science",
          "portrait": {
            "src": "full/sci-portrait.mp4",
            "poster": "full/sci-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 26.67,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "spades-plus-playable-ad",
    "title": "Spades Plus",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Card",
    "game": "Spades Plus - Card Game",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Spades Plus, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A guided Spades hand that teaches the rules (Spades are always trump, follow the suit, the highest card wins the trick) before the end card.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/spades-plus-card-game/id834185106",
      "googlePlay": "https://play.google.com/store/apps/details?id=net.peakgames.mobile.spades.android&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Spades Are Always Trump",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Highest Card Wins",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 11.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Spades Broken",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.9,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 30.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 32.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "bingo-blitz-playable-ad",
    "title": "Bingo Blitz",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Bingo",
    "game": "Bingo Blitz - Bingo Games",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Bingo Blitz, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A fast Bingo round with Blitzy and bonus moments, ending with a mystery-prize card, in two playthroughs.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/bingo-blitz-bingo-games/id529996768",
      "googlePlay": "https://play.google.com/store/apps/details?id=air.com.buffalo_studios.newflashbingo&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Tap the Called Numbers",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Blitzy Power-Ups",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.0,
            "hasAudio": true
          }
        },
        {
          "label": "Bingo & Mystery Prize",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.22,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Round 1 · Two Power-Ups",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 28.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 25.8,
            "hasAudio": true
          }
        },
        {
          "label": "Round 2 · Three Power-Ups",
          "portrait": {
            "src": "full/g2-portrait.mp4",
            "poster": "full/g2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 33.32,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 34.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "design-home-playable-ad",
    "title": "Design Home",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Home Design",
    "game": "Design Home: House Makeover",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Design Home, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "Tap the piece you love in a series of furniture match-ups to style a room, then keep exploring the catalog.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/design-home-house-makeover/id1010962391",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.crowdstar.covetHome&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Tap the Piece You Love",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.0,
            "hasAudio": true
          }
        },
        {
          "label": "It's a Perfect Fit",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 6.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 6.0,
            "hasAudio": true
          }
        },
        {
          "label": "Keep Exploring",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.92,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 32.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 33.01,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "mobilityware-generic-playable-ad",
    "title": "MobilityWare Card / Solitaire",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Card",
    "game": "MobilityWare Card & Solitaire Games",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for MobilityWare's Card and Solitaire Games, developed at Armath AI for their User Acquisition campaigns.",
    "overview": "A timed Solitaire challenge for MobilityWare's card games, with two win playthroughs and one lose.",
    "links": {
      "website": "https://www.mobilityware.com/games/"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Tap the Cards in Order",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "You've Got a Great Brain!",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.1,
            "hasAudio": true
          }
        },
        {
          "label": "Fail",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 11.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Win 1",
          "portrait": {
            "src": "full/w1-portrait.mp4",
            "poster": "full/w1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 26.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w1-landscape.mp4",
            "poster": "full/w1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 18.2,
            "hasAudio": true
          }
        },
        {
          "label": "Win 2",
          "portrait": {
            "src": "full/w2-portrait.mp4",
            "poster": "full/w2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 25.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/w2-landscape.mp4",
            "poster": "full/w2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 23.21,
            "hasAudio": true
          }
        },
        {
          "label": "Lose",
          "portrait": {
            "src": "full/l1-portrait.mp4",
            "poster": "full/l1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 27.01,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/l1-landscape.mp4",
            "poster": "full/l1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 26.51,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "the-goldbergs-playable-ad",
    "title": "The Goldbergs",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Arcade",
    "game": "The Goldbergs: Back to the 80s",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for The Goldbergs, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "An 80s-style arcade game with the Goldbergs characters: jump and duck to dodge flying objects before time runs out.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/the-goldbergs-back-to-the-80s/id1479487519",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.eastsidegames.thegoldbergs&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Jump to Dodge",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Duck to Dodge",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Time's Up!",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.92,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 8.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Round 1 · Jump to Dodge",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 45.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 44.51,
            "hasAudio": true
          }
        },
        {
          "label": "Round 2 · Duck to Dodge",
          "portrait": {
            "src": "full/g2-portrait.mp4",
            "poster": "full/g2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 45.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 45.61,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "double-win-slots-playable-ad",
    "title": "Double Win Slots",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Slots",
    "game": "Double Win Slots Casino Game",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Double Win Slots, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A slot-machine session that builds up to a Buffalo Attack bonus and a big Victory win.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/double-win-slots-casino-game/id1382108510",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.huge.slots.casino.vegas.android.avidly&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Spin to Win",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 12.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Buffalo Attack",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 13.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Victory",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.22,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Gameplay",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 48.32,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 47.01,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  },
  {
    "slug": "design-star-design-battle-playable-ad",
    "title": "Design Star Design Battle",
    "context": "Armath AI",
    "year": "2021",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Small Team",
    "type": "Playable Ad",
    "genre": "Home Design",
    "game": "Home Design Star",
    "platform": "Ad Networks",
    "company": "Armath AI",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Phaser",
      "Spine"
    ],
    "aiTools": [],
    "description": "An interactive Playable Ad for Design Star, developed at Armath AI for the game's User Acquisition campaigns.",
    "overview": "A story-led design battle: help the couple design their baby's room and win the vote against a rival, in two variants (vs Her and vs Him).",
    "links": {
      "googlePlay": "https://play.google.com/store/apps/details?id=com.cookapps.redesignstar.homemakeover&hl=en"
    },
    "media": {
      "orientation": "landscape",
      "cover": {
        "src": "cover.jpg",
        "width": 1280,
        "height": 590
      },
      "loop": {
        "src": "loop.mp4",
        "width": 1280,
        "height": 590,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Story Intro",
          "portrait": {
            "src": "clips/01-portrait.mp4",
            "poster": "clips/01-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 9.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/01-landscape.mp4",
            "poster": "clips/01-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 9.0,
            "hasAudio": true
          }
        },
        {
          "label": "Pick Your Design",
          "portrait": {
            "src": "clips/02-portrait.mp4",
            "poster": "clips/02-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 10.0,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/02-landscape.mp4",
            "poster": "clips/02-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Win the Vote",
          "portrait": {
            "src": "clips/03-portrait.mp4",
            "poster": "clips/03-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 7.55,
            "hasAudio": true
          },
          "landscape": {
            "src": "clips/03-landscape.mp4",
            "poster": "clips/03-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 7.65,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Battle vs Her",
          "portrait": {
            "src": "full/g1-portrait.mp4",
            "poster": "full/g1-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 30.66,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g1-landscape.mp4",
            "poster": "full/g1-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 31.76,
            "hasAudio": true
          }
        },
        {
          "label": "Battle vs Him",
          "portrait": {
            "src": "full/g2-portrait.mp4",
            "poster": "full/g2-portrait.jpg",
            "width": 660,
            "height": 1432,
            "duration": 31.02,
            "hasAudio": true
          },
          "landscape": {
            "src": "full/g2-landscape.mp4",
            "poster": "full/g2-landscape.jpg",
            "width": 1912,
            "height": 880,
            "duration": 31.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "landscape",
          "width": 1912,
          "height": 880
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 660,
          "height": 1432
        }
      ]
    }
  }
];
