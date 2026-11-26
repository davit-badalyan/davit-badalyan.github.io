// ArmNomads Games projects (Jul 2023 – Sep 2025). Midcore and Hybrid-Casual Mobile Games.
// Media lives in the separate repo davit-badalyan/portfolio-media-armnomads-games (GitHub Pages),
// one folder per slug: build URLs as `${armnomadsMediaBase}${slug}/${src}`.
// Same shape as armath.ts (CommercialProject). Recorded in tablet resolution, so every video and
// screenshot is portrait 3:4 only. "full" (the "Gameplay" tab) holds longer parts: 30s per level for
// Bumper Brawl (no sound: the game has none), one per activity for My Cozy Park (10 to 40s). No store links;
// My Cozy Park credits its artist (ArtStation).

import type { CommercialProject } from "./armath";

export const armnomadsMediaBase = "https://davit-badalyan.github.io/portfolio-media-armnomads-games/";

export const armnomadsProjects: CommercialProject[] = [
  {
    "slug": "my-cozy-park",
    "title": "My Cozy Park",
    "context": "ArmNomads Games",
    "year": "2024–2025",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "Mobile Game Developer",
    "team": "Large team",
    "type": "Mobile Game",
    "genre": "Midcore",
    "game": "My Cozy Park",
    "platform": "iOS, Android",
    "company": "ArmNomads Games",
    "tech": [
      "C#",
      "Unity",
      "Blender"
    ],
    "aiTools": [],
    "description": "A Midcore Mobile Game about rescuing animals and running their park, developed at ArmNomads Games almost entirely from scratch together with artists, developers, and game designers.",
    "overview": "Rescue animals, build and upgrade their rooms, unlock tools to keep them clean, and hire staff to run the park for its visitors.",
    "links": {},
    "credits": [
      {
        "label": "Arthur Tsaturyan",
        "href": "https://www.artstation.com/artwork/b0B9dG"
      }
    ],
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 720
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 720,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Rescue the Rabbits",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 900,
            "height": 1200,
            "duration": 23.6,
            "hasAudio": true
          }
        },
        {
          "label": "Rescue the Owl",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 900,
            "height": 1200,
            "duration": 12.8,
            "hasAudio": true
          }
        },
        {
          "label": "Rescue the Panda",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 900,
            "height": 1200,
            "duration": 16.9,
            "hasAudio": true
          }
        },
        {
          "label": "Rescue the Fox",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 900,
            "height": 1200,
            "duration": 24.7,
            "hasAudio": true
          }
        },
        {
          "label": "Bring the Fox to the Park",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 900,
            "height": 1200,
            "duration": 14.2,
            "hasAudio": true
          }
        },
        {
          "label": "Open the Park",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 900,
            "height": 1200,
            "duration": 11.0,
            "hasAudio": true
          }
        },
        {
          "label": "Build the Rabbit Room",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 900,
            "height": 1200,
            "duration": 13.1,
            "hasAudio": true
          }
        },
        {
          "label": "Build the Owl Room",
          "portrait": {
            "src": "clips/08.mp4",
            "poster": "clips/08.jpg",
            "width": 900,
            "height": 1200,
            "duration": 11.7,
            "hasAudio": true
          }
        },
        {
          "label": "Build the Panda Room",
          "portrait": {
            "src": "clips/09.mp4",
            "poster": "clips/09.jpg",
            "width": 900,
            "height": 1200,
            "duration": 15.9,
            "hasAudio": true
          }
        },
        {
          "label": "Build the Fox Room",
          "portrait": {
            "src": "clips/10.mp4",
            "poster": "clips/10.jpg",
            "width": 900,
            "height": 1200,
            "duration": 14.5,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Rabbit Room: Grass",
          "portrait": {
            "src": "clips/11.mp4",
            "poster": "clips/11.jpg",
            "width": 900,
            "height": 1200,
            "duration": 22.7,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Rabbit Room: Pond",
          "portrait": {
            "src": "clips/12.mp4",
            "poster": "clips/12.jpg",
            "width": 900,
            "height": 1200,
            "duration": 18.4,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Rabbit Room: Burrow",
          "portrait": {
            "src": "clips/13.mp4",
            "poster": "clips/13.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.4,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Owl Room: Waterfall",
          "portrait": {
            "src": "clips/14.mp4",
            "poster": "clips/14.jpg",
            "width": 900,
            "height": 1200,
            "duration": 20.3,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Owl Room: Tree",
          "portrait": {
            "src": "clips/15.mp4",
            "poster": "clips/15.jpg",
            "width": 900,
            "height": 1200,
            "duration": 17.7,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Owl Room: Grass",
          "portrait": {
            "src": "clips/16.mp4",
            "poster": "clips/16.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.3,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Panda Room: Bed",
          "portrait": {
            "src": "clips/17.mp4",
            "poster": "clips/17.jpg",
            "width": 900,
            "height": 1200,
            "duration": 22.2,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Panda Room: Tree",
          "portrait": {
            "src": "clips/18.mp4",
            "poster": "clips/18.jpg",
            "width": 900,
            "height": 1200,
            "duration": 23.2,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Panda Room: Stream",
          "portrait": {
            "src": "clips/19.mp4",
            "poster": "clips/19.jpg",
            "width": 900,
            "height": 1200,
            "duration": 22.2,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Panda Room: Cave",
          "portrait": {
            "src": "clips/20.mp4",
            "poster": "clips/20.jpg",
            "width": 900,
            "height": 1200,
            "duration": 20.7,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Fox Room: Den",
          "portrait": {
            "src": "clips/21.mp4",
            "poster": "clips/21.jpg",
            "width": 900,
            "height": 1200,
            "duration": 23.9,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Fox Room: Log",
          "portrait": {
            "src": "clips/22.mp4",
            "poster": "clips/22.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.8,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Fox Room: Feeding Area",
          "portrait": {
            "src": "clips/23.mp4",
            "poster": "clips/23.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Tools",
          "portrait": {
            "src": "clips/24.mp4",
            "poster": "clips/24.jpg",
            "width": 900,
            "height": 1200,
            "duration": 57.9,
            "hasAudio": true
          }
        },
        {
          "label": "Clean the Rabbit Room",
          "portrait": {
            "src": "clips/25.mp4",
            "poster": "clips/25.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.5,
            "hasAudio": true
          }
        },
        {
          "label": "Clean the Owl Room",
          "portrait": {
            "src": "clips/26.mp4",
            "poster": "clips/26.jpg",
            "width": 900,
            "height": 1200,
            "duration": 26.0,
            "hasAudio": true
          }
        },
        {
          "label": "Clean the Panda Room",
          "portrait": {
            "src": "clips/27.mp4",
            "poster": "clips/27.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.0,
            "hasAudio": true
          }
        },
        {
          "label": "Clean the Fox Room",
          "portrait": {
            "src": "clips/28.mp4",
            "poster": "clips/28.jpg",
            "width": 900,
            "height": 1200,
            "duration": 23.0,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Money",
          "portrait": {
            "src": "clips/29.mp4",
            "poster": "clips/29.jpg",
            "width": 900,
            "height": 1200,
            "duration": 18.1,
            "hasAudio": true
          }
        },
        {
          "label": "Hire the Cashier",
          "portrait": {
            "src": "clips/30.mp4",
            "poster": "clips/30.jpg",
            "width": 900,
            "height": 1200,
            "duration": 13.5,
            "hasAudio": true
          }
        },
        {
          "label": "Hire the Loader",
          "portrait": {
            "src": "clips/31.mp4",
            "poster": "clips/31.jpg",
            "width": 900,
            "height": 1200,
            "duration": 16.5,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Loader",
          "portrait": {
            "src": "clips/32.mp4",
            "poster": "clips/32.jpg",
            "width": 900,
            "height": 1200,
            "duration": 14.2,
            "hasAudio": true
          }
        },
        {
          "label": "Hire the Janitor",
          "portrait": {
            "src": "clips/33.mp4",
            "poster": "clips/33.jpg",
            "width": 900,
            "height": 1200,
            "duration": 6.4,
            "hasAudio": true
          }
        },
        {
          "label": "Upgrade the Janitor",
          "portrait": {
            "src": "clips/34.mp4",
            "poster": "clips/34.jpg",
            "width": 900,
            "height": 1200,
            "duration": 15.0,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Balloon Stand",
          "portrait": {
            "src": "clips/35.mp4",
            "poster": "clips/35.jpg",
            "width": 900,
            "height": 1200,
            "duration": 13.5,
            "hasAudio": true
          }
        },
        {
          "label": "Stock the Balloon Stand",
          "portrait": {
            "src": "clips/36.mp4",
            "poster": "clips/36.jpg",
            "width": 900,
            "height": 1200,
            "duration": 28.4,
            "hasAudio": true
          }
        },
        {
          "label": "Unlock the Food Stand",
          "portrait": {
            "src": "clips/37.mp4",
            "poster": "clips/37.jpg",
            "width": 900,
            "height": 1200,
            "duration": 11.4,
            "hasAudio": true
          }
        },
        {
          "label": "Stock the Food Stand",
          "portrait": {
            "src": "clips/38.mp4",
            "poster": "clips/38.jpg",
            "width": 900,
            "height": 1200,
            "duration": 22.0,
            "hasAudio": true
          }
        }
      ],
      "full": [
        {
          "label": "Rabbit Rescue: Clear the Forest",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": true
          }
        },
        {
          "label": "Owl Rescue: Connect the Cables",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": true
          }
        },
        {
          "label": "Panda Rescue: Fill the Pool",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 720,
            "height": 960,
            "duration": 31.3,
            "hasAudio": true
          }
        },
        {
          "label": "Fox Rescue: Find the Key in the Leaves",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Land for the Rabbit Room",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 720,
            "height": 960,
            "duration": 39.3,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Land for the Owl Room",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 720,
            "height": 960,
            "duration": 25.5,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Land for the Panda Room",
          "portrait": {
            "src": "full/07.mp4",
            "poster": "full/07.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.5,
            "hasAudio": true
          }
        },
        {
          "label": "Clear the Land for the Fox Room",
          "portrait": {
            "src": "full/08.mp4",
            "poster": "full/08.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.2,
            "hasAudio": true
          }
        },
        {
          "label": "Sell Tickets to the Visitors",
          "portrait": {
            "src": "full/09.mp4",
            "poster": "full/09.jpg",
            "width": 720,
            "height": 960,
            "duration": 32.2,
            "hasAudio": true
          }
        },
        {
          "label": "Collect Money Around the Park",
          "portrait": {
            "src": "full/10.mp4",
            "poster": "full/10.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": true
          }
        },
        {
          "label": "A Busy Day at the Park",
          "portrait": {
            "src": "full/11.mp4",
            "poster": "full/11.jpg",
            "width": 720,
            "height": 960,
            "duration": 27.2,
            "hasAudio": true
          }
        },
        {
          "label": "Visit the Rabbit Room",
          "portrait": {
            "src": "full/12.mp4",
            "poster": "full/12.jpg",
            "width": 720,
            "height": 960,
            "duration": 9.7,
            "hasAudio": true
          }
        },
        {
          "label": "Visit the Owl Room",
          "portrait": {
            "src": "full/13.mp4",
            "poster": "full/13.jpg",
            "width": 720,
            "height": 960,
            "duration": 9.4,
            "hasAudio": true
          }
        },
        {
          "label": "Visit the Panda Room",
          "portrait": {
            "src": "full/14.mp4",
            "poster": "full/14.jpg",
            "width": 720,
            "height": 960,
            "duration": 10.9,
            "hasAudio": true
          }
        },
        {
          "label": "Visit the Fox Room",
          "portrait": {
            "src": "full/15.mp4",
            "poster": "full/15.jpg",
            "width": 720,
            "height": 960,
            "duration": 11.6,
            "hasAudio": true
          }
        },
        {
          "label": "Storage, Stands, and Garage",
          "portrait": {
            "src": "full/16.mp4",
            "poster": "full/16.jpg",
            "width": 720,
            "height": 960,
            "duration": 32.0,
            "hasAudio": true
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/10.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/11.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/12.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        }
      ]
    }
  },
  {
    "slug": "bumper-brawl",
    "title": "Bumper Brawl",
    "context": "ArmNomads Games",
    "year": "2023–2024",
    "detailLevel": "card",
    "canShow": "video-only",
    "role": "Mobile Game Developer",
    "team": "Large team",
    "type": "Mobile Game",
    "genre": "Hybrid-Casual",
    "game": "Bumper Brawl",
    "platform": "iOS, Android",
    "company": "ArmNomads Games",
    "tech": [
      "C#",
      "Unity",
      "Blender"
    ],
    "aiTools": [],
    "description": "A Hybrid-Casual Mobile Game about a monster truck, developed at ArmNomads Games almost entirely from scratch together with artists, developers, and game designers.",
    "overview": "Drive a monster truck level by level, smash enemy cars, unlock weapons, and enter Rage Mode to hit harder and break through the gates.",
    "links": {},
    "media": {
      "orientation": "portrait",
      "cover": {
        "src": "cover.jpg",
        "width": 540,
        "height": 720
      },
      "loop": {
        "src": "loop.mp4",
        "width": 540,
        "height": 720,
        "duration": 5.0
      },
      "clips": [
        {
          "label": "Smash Enemy Cars",
          "portrait": {
            "src": "clips/01.mp4",
            "poster": "clips/01.jpg",
            "width": 900,
            "height": 1200,
            "duration": 12.0,
            "hasAudio": false
          }
        },
        {
          "label": "Release the Caged Cars",
          "portrait": {
            "src": "clips/02.mp4",
            "poster": "clips/02.jpg",
            "width": 900,
            "height": 1200,
            "duration": 11.5,
            "hasAudio": false
          }
        },
        {
          "label": "Open the Gate",
          "portrait": {
            "src": "clips/03.mp4",
            "poster": "clips/03.jpg",
            "width": 900,
            "height": 1200,
            "duration": 18.8,
            "hasAudio": false
          }
        },
        {
          "label": "Rage Mode Tutorial",
          "portrait": {
            "src": "clips/04.mp4",
            "poster": "clips/04.jpg",
            "width": 900,
            "height": 1200,
            "duration": 24.5,
            "hasAudio": false
          }
        },
        {
          "label": "Unlock the Machine Gun",
          "portrait": {
            "src": "clips/05.mp4",
            "poster": "clips/05.jpg",
            "width": 900,
            "height": 1200,
            "duration": 21.0,
            "hasAudio": false
          }
        },
        {
          "label": "Unlock the Rocket Launcher",
          "portrait": {
            "src": "clips/06.mp4",
            "poster": "clips/06.jpg",
            "width": 900,
            "height": 1200,
            "duration": 20.0,
            "hasAudio": false
          }
        },
        {
          "label": "Knock Down the Water Towers",
          "portrait": {
            "src": "clips/07.mp4",
            "poster": "clips/07.jpg",
            "width": 900,
            "height": 1200,
            "duration": 11.0,
            "hasAudio": false
          }
        },
        {
          "label": "Jump off the Trampoline",
          "portrait": {
            "src": "clips/08.mp4",
            "poster": "clips/08.jpg",
            "width": 900,
            "height": 1200,
            "duration": 9.0,
            "hasAudio": false
          }
        },
        {
          "label": "Rage Mode on the Race Track",
          "portrait": {
            "src": "clips/09.mp4",
            "poster": "clips/09.jpg",
            "width": 900,
            "height": 1200,
            "duration": 14.5,
            "hasAudio": false
          }
        },
        {
          "label": "Smash a Convoy of Cars",
          "portrait": {
            "src": "clips/10.mp4",
            "poster": "clips/10.jpg",
            "width": 900,
            "height": 1200,
            "duration": 8.0,
            "hasAudio": false
          }
        },
        {
          "label": "Drive to the Next Level",
          "portrait": {
            "src": "clips/11.mp4",
            "poster": "clips/11.jpg",
            "width": 900,
            "height": 1200,
            "duration": 15.5,
            "hasAudio": false
          }
        }
      ],
      "full": [
        {
          "label": "Level 1",
          "portrait": {
            "src": "full/01.mp4",
            "poster": "full/01.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 2",
          "portrait": {
            "src": "full/02.mp4",
            "poster": "full/02.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 3",
          "portrait": {
            "src": "full/03.mp4",
            "poster": "full/03.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 4",
          "portrait": {
            "src": "full/04.mp4",
            "poster": "full/04.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 5",
          "portrait": {
            "src": "full/05.mp4",
            "poster": "full/05.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 6",
          "portrait": {
            "src": "full/06.mp4",
            "poster": "full/06.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 7",
          "portrait": {
            "src": "full/07.mp4",
            "poster": "full/07.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 8",
          "portrait": {
            "src": "full/08.mp4",
            "poster": "full/08.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 9",
          "portrait": {
            "src": "full/09.mp4",
            "poster": "full/09.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 10",
          "portrait": {
            "src": "full/10.mp4",
            "poster": "full/10.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 11",
          "portrait": {
            "src": "full/11.mp4",
            "poster": "full/11.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        },
        {
          "label": "Level 12",
          "portrait": {
            "src": "full/12.mp4",
            "poster": "full/12.jpg",
            "width": 720,
            "height": 960,
            "duration": 30.0,
            "hasAudio": false
          }
        }
      ],
      "screenshots": [
        {
          "src": "screenshots/01.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/02.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/03.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/04.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/05.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/06.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/07.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/08.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/09.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/10.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/11.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        },
        {
          "src": "screenshots/12.jpg",
          "orientation": "portrait",
          "width": 1200,
          "height": 1600
        }
      ]
    }
  }
];
