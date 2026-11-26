// Playrix projects (2025 – 2026). Playable Ads for Township, Gardenscapes, Homescapes, and Fishdom.
// Content: playrix-projects-final.xlsx (names and descriptions revised in phases 6.3, 6.4, and 6.5).
// Media lives in the separate repo davit-badalyan/portfolio-media-playrix (GitHub Pages), one folder per slug:
// build URLs as `${playrixMediaBase}${slug}/${src}`. Same shape as armath.ts (CommercialProject), plus `games`
// (every game the playable was made for).
// Portrait only. Grouped titles (the same playable made for several games, or versions with small differences)
// share one card. "full" holds 20-30s continuous Gameplay parts (540px) that start where the sound starts;
// Highlights are 666px and labelled by what happens; 9 screenshots incl. a clean end card.

import type { CommercialProject } from "./armath";

export const playrixMediaBase = "https://davit-badalyan.github.io/portfolio-media-playrix/";

export const playrixProjects: (CommercialProject & { games: string[] })[] = [
  {
    "slug": "bear-defense",
    "title": "Bear Defense",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Gardenscapes",
      "Homescapes",
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Gardenscapes, Homescapes, and Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Defend a honey farm from bears with spray or a helper dog, build gates and towers, and turn honeycombs into jars of honey.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Fight Off the Bears (Gardenscapes)",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Fight Bears With the Dog (Homescapes)",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build Fences and Beehives (Township)",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Turn Combs Into Honey Jars (Gardenscapes)",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Honey and Upgrade the Towers (Homescapes)",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Defeat and Try Again (Township)",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 16.97,
            "hasAudio": true
          }
        },
        {
          "label": "Gate Upgrade and End Card (Gardenscapes)",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 12.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Defend the Farm (Gardenscapes)",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Defend the Farm With the Dog (Township)",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Make Honey Jars (Homescapes)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Make Honey Jars With the Dog (Homescapes)",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Automate the Farm (Township)",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Gates and End Card (Township)",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "hay-honey-and-eggs",
    "title": "Hay, Honey and Eggs",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Cut and sell grass, then grow a farm with bees and chickens and automate all three products.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Cut and Sell Grass",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.3,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the House",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Honey From the Bees",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Eggs With Chickens and Helpers",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.37,
            "hasAudio": true
          }
        },
        {
          "label": "Sell All Three Products",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.37,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Next Area",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 15.8,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Cut and Sell Grass",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Honey and Eggs",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Automate and Unlock the Next Area",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "dairy-farm",
    "title": "Dairy Farm",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Cut grass, feed the cows, and sell their milk to unlock a flower area.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Cut the Grass",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.8,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Cows and Sell Milk",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.37,
            "hasAudio": true
          }
        },
        {
          "label": "Automate the Farm",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Mirrored Version",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Flower Area and End Card",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Cut Grass and Sell Milk",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Mirrored Version",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Automate and Unlock the Flower Area",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "aquarium-island",
    "title": "Aquarium Island",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Fishdom"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Fishdom, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Catch fish, fill the aquariums, and sell them, then expand the island and automate it step by step.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/fishdom/id1046482500?mt=12",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.fishdomdd.gplay&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Catch Fish",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 12.5,
            "hasAudio": true
          }
        },
        {
          "label": "Fill the Aquariums and Sell",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 11.87,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Bridge",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.33,
            "hasAudio": true
          }
        },
        {
          "label": "Hire a Diver",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Automate the Sales",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.17,
            "hasAudio": true
          }
        },
        {
          "label": "Automation and End Card",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.8,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Catch Fish and Fill the Aquariums",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.23,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Fish and Hire a Helper",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Automate and Unlock a New Area",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "river-crossing",
    "title": "River Crossing",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Gardenscapes",
      "Homescapes",
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Gardenscapes, Homescapes, and Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Harvest and sell flowers or corn, automate the harvest with workers, upgrade the bridge, and unlock a new farm that is different in each game.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Harvest and Sell Flowers (Gardenscapes)",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Harvest Corn (Township)",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Hire Helpers (Homescapes)",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.37,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Bridge (Gardenscapes)",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Honey Farm (Gardenscapes)",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.2,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Apple Orchard (Homescapes)",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.6,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Cow Farm (Township)",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.8,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Pig Farm (Township)",
          "portrait": {
            "src": "clips/08.mp4",
            "poster": "clips/08.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.93,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Harvest and Sell Flowers (Gardenscapes)",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.23,
            "hasAudio": true
          }
        },
        {
          "label": "Harvest and Sell Corn (Township)",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.17,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Bridge (Homescapes)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Honey Farm and End Card (Gardenscapes)",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Apple Orchard and End Card (Homescapes)",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Pig Farm and End Card (Township)",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "field-to-market",
    "title": "Field to Market",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Gardenscapes",
      "Homescapes",
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Gardenscapes, Homescapes, and Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Harvest flowers or grass, turn them into bouquets or animal feed, and automate the farm to unlock a new field.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Cut Flowers and Make Bouquets (Gardenscapes)",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Cows (Township)",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Chickens (Township)",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Bridge (Homescapes)",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Bouquets (Township)",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.03,
            "hasAudio": true
          }
        },
        {
          "label": "Automate Flower Harvesting (Gardenscapes)",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.33,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Next Field (Gardenscapes)",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.1,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Make and Sell Bouquets (Gardenscapes)",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.23,
            "hasAudio": true
          }
        },
        {
          "label": "Bouquets (Homescapes)",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Bouquets (Township)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Grass and Cows (Township)",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.03,
            "hasAudio": true
          }
        },
        {
          "label": "Corn and Chickens (Township)",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.03,
            "hasAudio": true
          }
        },
        {
          "label": "Automate and Unlock the Next Field (Gardenscapes)",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "chicken-feed",
    "title": "Chicken Feed",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Chop corn into feed, sell the chickens' eggs, automate the harvest with a tractor, and unlock a tomato field.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Catch and Chop the Corn",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Chickens and Sell Eggs",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Bridge",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.07,
            "hasAudio": true
          }
        },
        {
          "label": "Buy the Tractor",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Tomato Field",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.1,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Chop Corn and Feed the Chickens",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.13,
            "hasAudio": true
          }
        },
        {
          "label": "Tractor Harvest",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.33,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Tomato Field",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Tractor Version Ending",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "farm-train",
    "title": "Farm Train",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Travel by train to flower, egg, and bread stations, and add wagons to reach new ones.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Harvest Flowers",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Sell at the Station",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Eggs",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Bread",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Automate the Train",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Next Station",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.1,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Buy a Wagon and Harvest Flowers",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Automate the Train",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Next Station",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "animal-nursery",
    "title": "Animal Nursery",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Raise baby chickens and calves until they produce eggs and milk, then automate the farm.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Feed the Chicks Until They Lay Eggs",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 19.5,
            "hasAudio": true
          }
        },
        {
          "label": "Collect and Sell Eggs",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Hire a Helper",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 7.5,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Cows",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Calves and Sell Milk",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Final Upgrade",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Feed the Chicks",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Cows",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Milk and Final Upgrade",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "eggs-to-cafe",
    "title": "Eggs to Café",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Sell eggs to build a house, a kitchen, and a café, choosing the design of each.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 7.2
      },
      "clips": [
        {
          "label": "Collect Eggs",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.5,
            "hasAudio": true
          }
        },
        {
          "label": "Buy a Machine",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose a House",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose a Kitchen With Pie",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose a Kitchen With Donut",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build Without Choices",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose the Café and Open It",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.2,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Collect and Sell Eggs",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose a House",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Without Choices",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose the Café and End Card",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Coffee Café and End Card",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "pest-control",
    "title": "Pest Control",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Harvest carrots and defend the field from bugs with helpers and towers.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Harvest and Sell Carrots",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Fight Off the Bugs",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the House",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build a Defense Tower",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build More Towers",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "New Customers and End Card",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.1,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Harvest Carrots",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build Towers and Staff Them With Helpers",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "New Customers and End Card",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "river-garden",
    "title": "River Garden",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Gardenscapes",
      "Homescapes"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Gardenscapes and Homescapes, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Catch flowers with a net in the river, sell them, and upgrade your tools to unlock a new river with apples.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Catch Flowers With the Net (Gardenscapes)",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.3,
            "hasAudio": true
          }
        },
        {
          "label": "Build the Wall (Gardenscapes)",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Buy the Hammer (Gardenscapes)",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Sell to Customers (Homescapes)",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Buy the Conveyor (Homescapes)",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 9.5,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Apple River (Gardenscapes)",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.9,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Catch and Sell Flowers (Gardenscapes)",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Wall and Hammer (Homescapes)",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Apple River (Gardenscapes)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "flower-shop",
    "title": "Flower Shop",
    "context": "Playrix",
    "year": "2026",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Gardenscapes",
      "Homescapes"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Gardenscapes and Homescapes, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Cut flowers with scissors, sell them, and upgrade your tools to unlock an apple orchard.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/gardenscapes/id1105855019",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.gardenscapes&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Cut and Sell Flowers (Gardenscapes)",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Scissors (Gardenscapes)",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.0,
            "hasAudio": true
          }
        },
        {
          "label": "Buy the Hammer (Homescapes)",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 12.0,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Bouquets (Homescapes)",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Apple Orchard (Gardenscapes)",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.6,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Cut and Sell Flowers (Gardenscapes)",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Scissors and Cut Flowers (Homescapes)",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Apple Orchard (Gardenscapes)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "pick-your-farm",
    "title": "Pick Your Farm",
    "context": "Playrix",
    "year": "2025",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Choose an animal and a crop, then harvest, feed, and sell to grow your farm.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Choose an Animal",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Choose a Crop",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Harvest Wheat and Feed the Cows",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Harvest Corn and Feed the Chickens",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Harvester",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.0,
            "hasAudio": true
          }
        },
        {
          "label": "Version Without Choices",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.37,
            "hasAudio": true
          }
        },
        {
          "label": "Choose Eggplant and End Card",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.6,
            "hasAudio": true
          }
        },
        {
          "label": "Choose Tomatoes and End Card",
          "portrait": {
            "src": "clips/08.mp4",
            "poster": "clips/08.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.7,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Choose Cows and Wheat",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 30.0,
            "hasAudio": true
          }
        },
        {
          "label": "Chickens and Corn",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Another Environment (Cows)",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Another Environment (Chickens)",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Another Environment (No Choices)",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Tomatoes and End Card",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Eggplant and End Card",
          "portrait": {
            "src": "full/07.mp4",
            "poster": "full/07.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "hungry-herd",
    "title": "Hungry Herd",
    "context": "Playrix",
    "year": "2025",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Feed hungry chickens or cows while they attack you, and sell their eggs or milk to upgrade tools, heal, and unlock the new location.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Feed the Hungry Chickens",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.7,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Hungry Cows",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 10.0,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Eggs, Heal, and Upgrade the Tool",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 15.87,
            "hasAudio": true
          }
        },
        {
          "label": "Defeat and Try Again",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 16.27,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Cow Farm",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.8,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Chicken Farm",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 14.83,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Feed the Chickens",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Cows",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 20.5,
            "hasAudio": true
          }
        },
        {
          "label": "Feed Chickens With the Upgraded Tool",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.33,
            "hasAudio": true
          }
        },
        {
          "label": "Feed Cows With the Upgraded Tool",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 20.33,
            "hasAudio": true
          }
        },
        {
          "label": "Cow Farm and End Card",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Chicken Farm and End Card",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  },
  {
    "slug": "popcorn-farm",
    "title": "Popcorn Farm",
    "context": "Playrix",
    "year": "2025",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "HTML5 Games & Playable Ads Developer",
    "team": "Marketing Creatives Team",
    "type": "Playable Ad",
    "genre": "Simulation",
    "games": [
      "Township"
    ],
    "platform": "Ad Networks",
    "company": "Playrix",
    "tech": [
      "JavaScript",
      "TypeScript",
      "Three.js",
      "Blender"
    ],
    "aiTools": [
      "Claude"
    ],
    "description": "An interactive Playable Ad for Township, built for Playrix's large-scale User Acquisition campaigns.",
    "overview": "Catch corn from the river, make popcorn, open a chicken farm, and unlock the new location.",
    "links": {
      "appStore": "https://apps.apple.com/us/app/township/id638689075",
      "googlePlay": "https://play.google.com/store/apps/details?id=com.playrix.township&hl=en"
    },
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 1170
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 1170,
        "duration": 8.5
      },
      "clips": [
        {
          "label": "Catch Corn and Make Popcorn",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.2,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Popcorn",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 666,
            "height": 1444,
            "duration": 8.87,
            "hasAudio": true
          }
        },
        {
          "label": "Hire a Helper",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 666,
            "height": 1444,
            "duration": 7.57,
            "hasAudio": true
          }
        },
        {
          "label": "Open the Chicken Farm",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 666,
            "height": 1444,
            "duration": 10.13,
            "hasAudio": true
          }
        },
        {
          "label": "Put Chickens in Nests",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 666,
            "height": 1444,
            "duration": 8.0,
            "hasAudio": true
          }
        },
        {
          "label": "Pack and Sell Eggs",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 666,
            "height": 1444,
            "duration": 9.23,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Chickens in Nests",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 666,
            "height": 1444,
            "duration": 8.33,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the New Location",
          "portrait": {
            "src": "clips/08.mp4",
            "poster": "clips/08.jpg",
            "width": 666,
            "height": 1444,
            "duration": 13.4,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Corn and Popcorn",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Put Chickens in Nests",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.37,
            "hasAudio": true
          }
        },
        {
          "label": "Feed the Chickens in Nests",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.33,
            "hasAudio": true
          }
        },
        {
          "label": "New Location and End Card",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        },
        {
          "label": "Feed Version Ending",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 540,
            "height": 1170,
            "duration": 25.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 666,
          "height": 1444
        }
      ]
    }
  }
];
