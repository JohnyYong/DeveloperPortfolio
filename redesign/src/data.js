import sddImg from "./assets/media/SevenDaysTilDawn-poster.webp";
import sddVid from "./assets/media/SevenDaysTilDawn.mp4";
import grabityImg from "./assets/media/Grabity.webp";
import obeliskImg from "./assets/media/Obelisk.webp";
import azureImg from "./assets/media/AzureVania-poster.webp";
import azureVid from "./assets/media/AzureVania.mp4";
import rabinImg from "./assets/media/RabinAI-poster.webp";
import rabinVid from "./assets/media/RabinAI.mp4";
import knossosImg from "./assets/media/DungeonOfKnossos.webp";
import reflectionImg from "./assets/media/ReflectionAfterTheEnd.webp";
import battleImg from "./assets/media/BattleMania-poster.webp";
import battleVid from "./assets/media/BattleMania.mp4";
import humanImg from "./assets/media/HumanisticGameAI.webp";
import carveImg from "./assets/media/SeamlessCarve-poster.webp";
import carveVid from "./assets/media/SeamlessCarve.mp4";
import mlImg from "./assets/media/ML-Agent-poster.webp";
import mlVid from "./assets/media/ML-Agent.mp4";
import pairImg from "./assets/media/PairShare.webp";
import companionImg from "./assets/media/AICompanion.svg";
import photoImg from "./assets/media/Johny.webp";
import amPoster from "./assets/media/asteriousmaze/poster.webp";
import amClip from "./assets/media/asteriousmaze/clip.mp4";
import amCave from "./assets/media/asteriousmaze/shot-cave.webp";
import amCrystal from "./assets/media/asteriousmaze/shot-crystal.webp";
import amFrost from "./assets/media/asteriousmaze/shot-frost.webp";
import amFireball from "./assets/media/asteriousmaze/shot-fireball.webp";
import amMinotaur from "./assets/media/asteriousmaze/shot-minotaur.webp";
import uavPoster from "./assets/media/uavsim/poster.webp";
import uavSetup from "./assets/media/uavsim/shot-setup.webp";
import uavClip from "./assets/media/uavsim/clip.mp4";
import uavLoading from "./assets/media/uavsim/shot-loading.jpg";
import sddStory from "./assets/media/sevendays/shot-story.webp";
import sddTown from "./assets/media/sevendays/shot-town.webp";
import sddBattle from "./assets/media/sevendays/shot-battle.webp";
import sddDungeon from "./assets/media/sevendays/shot-dungeon.webp";
import uavThermal from "./assets/media/uavsim/shot-thermal.webp";
import uavEstate from "./assets/media/uavsim/shot-estate.webp";
import uavExtinguish from "./assets/media/uavsim/shot-extinguish.webp";

// JLPTQuest media lives in assets/media/jlptquest/ (poster.webp, clip.mp4, shot-*.webp). Missing files are skipped.
const jqFiles = import.meta.glob("./assets/media/jlptquest/*", { eager: true, import: "default" });
const jq = (name) => jqFiles[`./assets/media/jlptquest/${name}`];
const jqGallery = (list) => list.map(([file, caption]) => ({ src: jq(file), caption })).filter((g) => g.src);

export const profile = {
  name: "Johny Yong",
  fullName: "Johny Yong Jun Siang",
  location: "Singapore",
  email: "Johnyyong10@gmail.com",
  github: "https://github.com/JohnyYong",
  linkedin: "https://www.linkedin.com/in/johnyyong/",
  resume: "./JohnyYongResume.pdf",
  photo: photoImg,
  itch: "https://saigousan.itch.io",
};

// Shown as a rotating "class" under the name
export const roles = ["Game Designer", "Game Programmer", "Simulation Developer", "Systems Tinkerer", "Software Developer", "JRPG Enjoyer", "The One Who Steps Up"];

export const stats = [
  { value: "14", label: "games, simulations, tools & AI projects made" },
  { value: "9", label: "teammates led on a custom-engine game" },
  { value: "5+", label: "years designing & coding games in C, C++ & C#" },
  { value: "Top 4", label: "in a cohort-wide A* speed challenge" },
];

export const pillars = [
  {
    icon: "✦",
    color: "pink",
    title: "I design it",
    text: "Core loops, combat, levels and story beats, built around what the player feels and decides. Then playtested until it lands.",
  },
  {
    icon: "⌨",
    color: "cyan",
    title: "I code it",
    text: "Custom C++ engines, ECS architecture, game AI and tools. I prototype my own designs and keep everything under the hood running smoothly.",
  },
  {
    icon: "⚑",
    color: "yellow",
    title: "I lead it",
    text: "Led teams of up to 9 programmers, artists and designers, keeping scope sane and the build playable.",
  },
];

// Featured games
export const featured = [
  {
    id: "sdd",
    story: {
      title: "Making understanding part of the gameplay",
      challenge: "For the game jam, we had to turn a theme about preventing radicalisation into a game, rather than simply telling the player what the right answer was.",
      approach: "The seven-day schedule and limited actions make players choose who to help. Debates can change the town's hidden Extremism, which affects the enemies in the dungeon. Town Whispers give the player a way to read that change without showing a number.",
      outcome: "We released the game on itch.io. I worked on the town traversal, dialogue and debate interfaces and three character routes, bringing the choices and their consequences into the playable build.",
    },
    title: "Seven Days til Dawn",
    color: "pink",
    tagline: "Narrative RPG about radicalisation · Game jam",
    meta: ["Unity 6 · URP 2D", "Team of 6 · N.E.E.T.", "Checkpoint Game Jam 2026"],
    role: "Game Designer · Gameplay & UI Programmer",
    image: sddImg,
    video: sddVid,
    idea:
      "Nobody starts out as the villain. Over seven days in a small town, you talk people back from extremism through choices, debates and a card dungeon where you fight the grudge, never the person.",
    design: [
      "Built everything on one pillar, Understanding, and three rules: people are never the enemy, information starts hidden, and progress is shared.",
      "Shaped the core loop as 7 days × 3 time slots × 2 action points, so every visit in town is a trade-off.",
      "Debates run on a Tension bar: push too hard and the talk turns hostile, and the town's hidden Extremism rises.",
      "Kept Extremism off the HUD. Players read the town's mood through Town Whispers, and it quietly makes dungeon enemies stronger.",
      "Made the theme the mechanics: the town board works like a social feed, tally marks are likes, and face-down \"?\" cards are unchecked information.",
      "Taught combat and debate inside the prologue story instead of a separate tutorial, and grounded the writing in Southeast Asian life, from kopitiam talk to gotong royong.",
    ],
    code: [
      "Prototyped the town map traversal.",
      "Built the main menu, scene transitions and the story and debate UI.",
      "Implemented the Mika, Yui and Kaz character routes.",
      "Added the game feel: SFX, VFX and choice feedback across the story scenes.",
    ],
    tech: ["Unity 6", "C#", "Systems Design", "Narrative Design", "Game Jam"],
    links: [
      { label: "Play on itch.io", href: "https://gurumin.itch.io/seven-days-til-dawn" },
      { label: "Trailer", href: "https://youtu.be/d2Obr4utO-M" },
      { label: "Design doc", href: "https://docs.google.com/document/d/1Bq7xqoVvmplbCi_3JAHKzpNqRExupJ-rQlOlxsyuoY4/edit?usp=sharing" },
    ],
    galleryWide: true,
    gallery: [
      { src: sddStory, caption: "Town choices: tally marks and replies on the shrine poster work like a social feed" },
      { src: sddTown, caption: "Town map: seven days, three time slots, and only so many visits" },
      { src: sddBattle, caption: "Card battle: you fight the Grudge, never the person" },
      { src: sddDungeon, caption: "Dungeon path: face-down cards hide what lies ahead" },
    ],
  },
  {
    id: "uavsim",
    story: {
      title: "Making a drone simulation believable and hands-off",
      challenge: "SCDF officers need to read a simulated fire the way they would on site, and the platform also has to support research on how people work with autonomous drone functions. The first versions flew in a simplified way, lit the room approximately and had no way to hand tasks to the drone.",
      approach: "I rebuilt the flight model on cascaded controllers like real flight software, added voice commands and an auto-extinguish behaviour that any stick input cancels, and moved the platform to HDRP for physically based lighting. Speech and vision run locally, and the AI can only choose from a closed set of actions, so an unclear command does nothing instead of the wrong thing.",
      outcome: "A platform that holds about 60 fps at 1080p on the High preset in a standalone build, with voice control, situation reports and autonomous firefighting. The capstone has been demonstrated during high-profile visits, including to ministers.",
    },
    title: "UAV Emergency Response Simulation",
    color: "yellow",
    tagline: "Drone firefighting simulation · Capstone",
    meta: ["Unity 6 · HDRP", "Capstone · HTX", "May 2026 - Apr 2027"],
    role: "Capstone Developer · Simulation, Systems & AI Programmer",
    image: uavSetup,
    video: uavClip,
    widescreen: true,
    idea:
      "Build a fire and victim scenario in an HDB apartment, then fly a customisable drone through it by stick or by voice. The drone describes what its camera sees in a situation report, switches to a thermal view and can put out fires on its own, so agencies can explore drone-assisted firefighting and how officers work alongside autonomy.",
    design: [
      "Kept the pilot in charge: any stick input cancels an autonomous task immediately, so handing over and taking back control stays a real decision.",
      "Wrote situation reports as a fixed radio-style schema with a confidence value, and forbade the model from inventing people or casualties.",
      "Added a beginner mode after the realistic flight model made the drone hard to fly: half top speed, a 15 degree tilt limit and guard rails near walls, floor and ceiling.",
      "Built a scenario editor for placing fires, victims and wind, so different officers can face the same conditions.",
      "Added concept equipment (foam extinguisher, pellet launcher, window breaker) so the drone can be fitted more like an operational one.",
    ],
    code: [
      "Voice pipeline: Whisper speech-to-text, a Levenshtein phonetic matcher for common commands, and Qwen2.5-VL through Ollama for the rest, all running locally.",
      "Quadcopter flight model with motor spool-up, cascaded velocity, tilt and rate controllers, ground effect, drag and a battery.",
      "Autopilot with 3D A* over a voxel grid, and an auto-extinguish behaviour that picks a hover point from line-of-sight checks and a simulated foam arc.",
      "Fire spread, voxel smoke and thermal imaging drawn by GPU ray-marching. Optimisation cut the volume draw from 3.9 ms to 2.5 ms and object placement from about 250 ms to 90 ms.",
      "Moved the project from URP to HDRP: ported the custom smoke, fire and thermal shaders, added decals for scorch, soot and foam, and DLSS upscaling.",
      "Voronoi mesh fracturing in C# for the breakable window.",
    ],
    tech: ["Unity 6", "HDRP", "C#", "HLSL", "Whisper", "Qwen2.5-VL", "A*", "Simulation"],
    links: [],
    galleryWide: true,
    gallery: [
      { src: uavLoading, caption: "HTX transition screen while the simulation loads" },
      { src: uavPoster, caption: "Drone camera view: a room fire, with the thermal feed in the corner" },
      { src: uavThermal, caption: "Thermal view: spot temperature and the hottest point in frame" },
      { src: uavExtinguish, caption: "Auto-extinguish: fly to a hover point, spray, fire out" },
      { src: uavEstate, caption: "The flat in its surrounding HDB estate, seen from outside the window" },
    ],
  },
  {
    id: "jlptquest",
    story: {
      title: "Making mistakes useful, not discouraging",
      challenge: "As someone learning Japanese, I wanted grammar practice to feel like playing an RPG rather than answering a quiz. The difficult part was keeping combat interesting without making beginners afraid to get an answer wrong.",
      approach: "A correct answer lets the companion attack. A wrong answer opens a teach card instead of directly costing HP, but brings the enemy's attack closer so the decision still matters. Spaced review brings missed grammar points back in later fights, and the difficulty tiers change the number of choices.",
      outcome: "A playable Alpha 1.0 with seven floors, three difficulty tiers and both attack and parry turns. The learning happens inside the combat loop instead of in a separate lesson screen.",
    },
    title: "JLPT Quest",
    color: "lime",
    tagline: "Japanese-learning battle game · Alpha 1.0",
    meta: ["Unity 6 · URP 2D", "Solo project", "Phone-first portrait · WebGL"],
    role: "Game Designer · Gameplay, UI & Tools Programmer",
    image: jq("poster.webp"),
    video: jq("clip.mp4"),
    idea:
      "A Tower of Saviors-style battle game where every attack is a correct Japanese answer. Climb a tower of JLPT N5 lessons, and your companion Ryū strikes each time you pick the right particle, verb form or reply.",
    design: [
      "One question is one turn, a 4 to 6 minute stage is one textbook lesson, and clearing a floor opens the next.",
      "A wrong answer costs no HP. It opens a teach card with the full sentence, its meaning and the rule, and brings the enemy's attack sooner, so every miss becomes a lesson.",
      "Parry turns flip the format: the enemy asks a question and you counter by picking the right reply.",
      "Wrote distractor rules so wrong answers test grammar, not guessing: confusion sets like は/が and に/で, never two valid answers, same script and similar length.",
      "Spaced review per grammar point: missed and due points come back in later fights, and Home shows what's due today.",
      "A kana realm for complete beginners with a placement trial to skip ahead, three difficulties (4, 6 or 8 choices), and a Night ink look whose scenery follows your clock.",
    ],
    code: [
      "Built StoryStage, a node-based story editor and player for Unity (spotlight below).",
      "Content pipeline from a Google Sheet into ScriptableObjects, with furigana markup rendered as ruby text.",
      "Learning engine that serves the least recently seen sentence, schedules reviews per grammar point and logs every answer.",
      "Game rules in plain C# with 200+ EditMode tests; MonoBehaviours only show things and pass input on.",
      "Layered parallax scenery with four times of day, Feel-driven hit feedback, and a Calm mode that tones down motion.",
    ],
    tech: ["Unity 6", "C#", "URP 2D", "Feel", "Editor tooling", "Learning design"],
    links: [{ label: "Source", href: "https://github.com/johny-yong/JLPTQuest" }],
    gallery: jqGallery([
      ["shot-home.webp", "Home: Ryū greets you and today's reviews wait"],
      ["shot-tower.webp", "Tower: one floor per lesson, stars and 難 stamps"],
      ["shot-story.webp", "Story: branching scenes between floors"],
      ["shot-battle.webp", "Battle: pick the particle to strike"],
      ["shot-teach.webp", "Teach card: every miss shows the rule"],
    ]),
    spotlight: {
      label: "TOOL SPOTLIGHT",
      title: "StoryStage",
      text: "I built StoryStage to make branching dialogue and visual staging easier to manage together. Writers can see where choices lead and preview the scene as they work.",
      story: {
        title: "Keeping the script and staging in one place",
        challenge: "I enjoy visual novels, and I wanted the narrative in JLPT Quest to be more than plain dialogue. Once choices, character poses and other staging cues come together, it becomes harder to follow how a scene will play.",
        approach: "I built a node-based graph with live stage previews, six node types and over 30 staging cues. Story memory handles conditions and branching. I kept the editor as its own Unity module, without JLPT Quest dependencies, so the scene can be built without editing gameplay code.",
        outcome: "StoryStage can author and play branching scenes. The editor screenshot and in-game recording below show the same showcase scene, so you can see how the tool connects the script to the final presentation.",
      },
      points: [
        "Six node types (Dialogue, Choice, Condition, Actions, Checkpoint, End) on a zoomable graph, with a live stage thumbnail on every card.",
        "30+ staging cues per line, such as Enter, Jump, Emote, Flash, Camera shake and Music, each timed before, during or after the text.",
        "Story memory with Set, Increment and Condition rules for branches and retry loops, committed at Checkpoints and End.",
        "Animated character poses, furigana through the game's ruby markup, built-in checks, and writer and developer guides.",
      ],
      image: jq("story-editor.webp"),
      full: jq("story-editor-full.webp"),
      imageCaption: "\"The Missing Stroke\", a branching showcase scene in the StoryStage editor (click for the full editor)",
      video: jq("story.mp4"),
      poster: jq("shot-story.webp"),
      videoCaption: "The same scene playing in the game",
    },
  },
  {
    id: "asteriousmaze",
    story: {
      title: "Designing a dungeon crawler for a CAVE",
      challenge: "During my internship at HTX, I was working on a separate CAVE project when I realised the space is perfect for a dungeon crawler. A CAVE surrounds the player with projected walls, so a darkened dungeon and real spatial distance can carry the experience. The challenge was turning that idea into a game on my own.",
      approach: "I built AsteriousMaze solo in Unity with MiddleVR. The player stands inside the CAVE with a sword in one hand and a shield in the other, and fights through dim corridors of skeletons, glowing orbs and crystals to reach a Minotaur boss.",
      outcome: "A playable dungeon crawler running in the CAVE. The clip pairs the game view with a recording of me playing inside it.",
    },
    title: "AsteriousMaze",
    color: "cyan",
    tagline: "CAVE dungeon crawler · Solo project",
    meta: ["Unity · MiddleVR", "Solo project", "Made at HTX"],
    role: "Solo developer · Game Design & Programming",
    image: amPoster,
    video: amClip,
    idea:
      "A sword-and-shield dungeon crawler for a CAVE, the room-sized projection system I work with at HTX. It is built around the CAVE's darkness and real sense of distance, with the dungeon projected on the walls all around you.",
    design: [
      "Built the game around the CAVE's strengths: a darkened dungeon and real spatial distance, with the walls projected around the player.",
      "Gave the player a sword and a shield, each held with a tracked controller.",
      "Crystals only break while you keep the blade on them, with a progress ring showing how close you are.",
      "Skeletons, glowing orbs and fiery bursts build up to a Minotaur boss in a torch-lit hall.",
    ],
    code: [
      "Built in Unity with MiddleVR for the CAVE's head tracking and wand input.",
      "Sword and shield pickup: grab the hilt or the shield handle with a controller button and it follows your hand.",
      "An in-game debug readout of tracking and combat values, such as blade tip speed and shield blocks, for tuning inside the CAVE.",
    ],
    tech: ["Unity", "MiddleVR", "CAVE", "Combat Design"],
    links: [],
    galleryWide: true,
    gallery: [
      { src: amCave, caption: "In the CAVE: the dungeon is projected on the walls around me" },
      { src: amCrystal, caption: "Keep the blade on a crystal to break it" },
      { src: amFrost, caption: "A skeleton among blue orbs, shield up" },
      { src: amFireball, caption: "A fiery burst lights up the corridor" },
      { src: amMinotaur, caption: "The Minotaur boss in its torch-lit hall" },
    ],
  },
];

export const categories = ["All", "Game Design", "Games", "VR", "AI & Tech"];

export const projects = [
  {
    id: "reflection",
    title: "Reflection After The End",
    category: "Game Design",
    image: reflectionImg,
    summary: "A story puzzle game set in a court between Heaven and Hell.",
    details: [
      "You wake up before a divine Judge and must recover three memories you buried.",
      "Each memory lives in a place twisted by denial and guilt, explored through puzzles and environmental storytelling.",
      "The verdict comes from your own words, or from someone you wronged.",
    ],
    tech: ["Unreal Engine", "C++", "Narrative Design"],
    links: [
      { label: "Source", href: "https://github.com/JohnyYong/ReflectionAfterTheEnd" },
      { label: "Build", href: "https://drive.google.com/file/d/1e6QFiiWt70sOMYA3uGe2WXDk386Qgy9Z/view?usp=drive_link" },
    ],
  },
  {
    id: "knossos",
    story: {
      title: "Balancing a dungeon that changes every run",
      challenge: "For this solo project, generating a different layout each time was only half the problem. I also wanted the player to have a sense of progression instead of facing an unpredictable difficulty curve.",
      approach: "I connected up to 30 rooms procedurally and scaled enemy difficulty using distance from the spawn point. Through playtesting, I tuned rewards against dungeon depth to give the player a reason to weigh the risk of exploring further.",
      outcome: "A playable procedural dungeon with a rule-based difficulty ramp and rewards that change with depth. I handled the design, programming and artwork myself.",
    },
    title: "Dungeon of Knossos",
    category: "Game Design",
    also: ["Games"],
    image: knossosImg,
    summary: "A procedural roguelike where every restart builds a brand-new labyrinth of up to 30 rooms.",
    details: [
      "Solo project: design, code and art.",
      "Wrote the procedural room generator that builds and connects each dungeon, so no two runs share a map.",
      "Tuned difficulty to ramp with distance from spawn: gentle near the entrance, nasty in the depths.",
      "Drew all of the game's art myself.",
    ],
    tech: ["Unity", "C#", "Procedural Generation", "Photoshop"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/DungeonOfKnossos" }],
  },
  {
    id: "grabity",
    story: {
      title: "Developing the game while building its engine",
      challenge: "With nine people working on a survival game and a custom C++ engine at the same time, we had to balance gameplay development with the systems needed to support it.",
      approach: "As Product Manager, I owned our roadmap, scope and milestones while helping lead gameplay development. I also built core engine systems and documented them so that the engine was easier for the team to work with.",
      outcome: "The result is a physics-driven survival game running on our own engine, with a working editor, audio and entity systems, and documentation that can be viewed online.",
    },
    title: "Grabity",
    category: "Games",
    period: "2024 - 2025",
    image: grabityImg,
    summary: "A physics-driven top-down survival game running on a custom C++ engine built by a team of nine.",
    details: [
      "Team of 9. I was Product Manager and also a gameplay and engine programmer.",
      "Owned the roadmap, scope and milestones while helping lead core gameplay development.",
      "Built the Entity Component System, Game Object Factory and Tag/Layer Manager.",
      "Wrote the FMOD audio system; the engine editor runs on ImGui.",
      "Documented the engine in MkDocs, published live on GitHub Pages.",
    ],
    tech: ["C++", "OpenGL", "ECS", "FMOD", "ImGui", "Lua"],
    links: [
      { label: "Source", href: "https://github.com/JohnyYong/Grabity" },
      { label: "Engine docs", href: "https://johnyyong.github.io/GrabityDocumentation/" },
    ],
  },
  {
    id: "pairshare",
    story: {
      title: "Giving people a reason to start talking",
      challenge: "Networking events can be awkward when students do not know how to start a conversation with industry professionals. We wanted to make the first interaction feel more natural.",
      approach: "We interviewed users and created personas and journey maps, then designed paired question cards to give both sides something specific to talk about. We refined the game through playtesting.",
      outcome: "A card-game design for career fairs and meetups, with a physical conversation mechanic rather than a list of networking tips. The video and Figma files show the design.",
    },
    title: "Pair & Share",
    category: "Game Design",
    image: pairImg,
    summary: "A card game that turns networking anxiety into real conversations.",
    details: [
      "Paired question cards for students and industry folk. Real talk instead of awkward small talk.",
      "Designed from user interviews, personas and journey maps, then refined through playtests.",
      "Built for career fairs and meetups.",
    ],
    tech: ["Game Design", "UX Research", "Playtesting", "Figma"],
    links: [
      { label: "Video", href: "https://youtu.be/8S3q4YANx48" },
      { label: "Figma", href: "https://www.figma.com/design/xhsGfj4xojf8BDrHD88ALz/UDE-Figma-board-game?node-id=6-27&node-type=canvas&t=GDC6kq1vbRVjVARo-0" },
    ],
  },
  {
    id: "obelisk",
    story: {
      title: "Adapting when the VR platform changed",
      challenge: "This was my three-month final-year project and my first major collaboration with art students. Halfway through development, COVID-19 forced us to switch from PS4 VR to Oculus Quest.",
      approach: "As team leader and programming lead, I helped re-scope the game around the new target. I worked on Oculus VR implementation, input handling, grid-based interactions and shaders, and coordinated with the artists to bring their work into VR.",
      outcome: "We adapted the project to Oculus Quest, keeping the core VR interactions and visual work in the project. Gameplay videos and project files are linked below.",
    },
    title: "Obelisk",
    category: "Games",
    also: ["VR"],
    image: obeliskImg,
    summary: "My diploma final-year VR game, moved from PlayStation VR to Oculus Quest midway when COVID-19 hit.",
    details: [
      "Team Leader and Programming Lead on a 3-month project with artists and designers.",
      "Led the team through the platform pivot and re-scoped the game around Oculus Quest.",
      "Coordinated with artists to get their work into VR looking right.",
      "Built VR input handling, grid-based interactions and custom shaders.",
    ],
    tech: ["Unity", "C#", "Oculus Quest", "PS4 Devkit", "Shaders"],
    links: [
      { label: "Gameplay videos", href: "https://www.youtube.com/playlist?list=PL9g68ppKwXMmE_Nh0aGJ9Th2hFns0YCvn" },
      { label: "Project files", href: "https://drive.google.com/drive/u/0/folders/14Y1LOmjX-xWqlVCej7PvYdkGI0lrqGw8" },
    ],
  },
  {
    id: "battlemania",
    title: "BattleMania",
    category: "Games",
    period: "2020",
    image: battleImg,
    video: battleVid,
    summary: "A solo deep-dive into how 2D fighting games tick.",
    details: [
      "Explored melee hitbox / hurtbox combat, the core of how a fighting game feels.",
      "Online multiplayer with Photon.",
      "Art assets are third-party.",
    ],
    tech: ["Unity", "C#", "Photon", "Combat Design"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/BattleMania" }],
  },
  {
    id: "azurevania",
    title: "AzureVania",
    category: "Games",
    period: "2020",
    image: azureImg,
    video: azureVid,
    summary: "A co-op mini Metroidvania you explore with a friend, in real-time online play.",
    details: [
      "Team of 4. I was the level designer and also worked on enemy AI and networking.",
      "Designed level layouts that reward exploration while still working as combat arenas, plus the enemy behaviours players fight through.",
      "Implemented multiplayer and state sync with Forge Networking, and programmed the enemy AI.",
    ],
    tech: ["Unity", "C#", "Forge Networking", "Level Design"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/AzureVania" }],
  },
  {
    id: "companion",
    title: "Local AI Companion",
    category: "AI & Tech",
    period: "2026",
    image: companionImg,
    contain: true,
    summary: "A voice-enabled character AI that chats, remembers you and talks back, all on my own PC.",
    details: [
      "Built a clean voice dataset by filtering ~1,700 clips with speaker embeddings (pyannote), keeping only the target speaker.",
      "Cloned the voice with GPT-SoVITS and served it as a local TTS server, with Japanese text clean-up and sentence splitting.",
      "Experimented with LoRA fine-tuning of Llama 3.1 8B on character dialogue; the live chat runs a 12B model through Ollama with a detailed persona prompt.",
      "Gave her long-term memory with ChromaDB: facts, details about the user, emotions and reflections, pulled into each reply.",
      "Built an \"AI Council\" that asks Groq, Gemini and a local Qwen in parallel for hard questions, plus web search and a Japanese voice mode.",
      "Ran it all across Docker containers with a one-click start script and a browser player for text and audio.",
    ],
    note: "Personal project based on a visual novel character. The voice data and voice model belong to their owners, so they stay private. This page shows only the architecture.",
    tech: ["Python", "LoRA", "GPT-SoVITS", "ChromaDB", "Ollama", "Docker"],
    links: [],
  },
  {
    id: "gameai",
    title: "Game AI Systems",
    category: "AI & Tech",
    image: rabinImg,
    video: rabinVid,
    summary: "A*, behaviour trees and terrain analysis, all built from scratch in C++.",
    details: [
      "Optimised A* so hard it placed Top 4 in a cohort-wide speed challenge set by Prof. Steve Rabin.",
      "Behaviour Trees and Finite State Machines with clean transitions.",
      "Terrain analysis so agents pick smarter routes.",
    ],
    tech: ["C++", "A*", "Behaviour Trees", "FSM"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/Game-AI-Projects" }],
  },
  {
    id: "humanist",
    title: "Humanistic Game AI",
    category: "AI & Tech",
    image: humanImg,
    summary: "NPCs that sense, think and act more like people.",
    details: [
      "Team of 3 - I built the Sense layer (what NPCs notice) and the shared AI Blackboard.",
      "Explored how NPCs sharing information makes them more believable.",
    ],
    tech: ["Unity", "C#", "Game AI"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/AIBehaviorAndInformationSharingResearch" }],
  },
  {
    id: "ml",
    title: "Reinforcement Learning Turtle",
    category: "AI & Tech",
    period: "Jan 2026",
    image: mlImg,
    video: mlVid,
    summary: "Teaching a turtle to play with Unity ML-Agents.",
    details: [
      "Designed its observations, actions and rewards. Reward design is a lot like game design!",
      "Trained with PyTorch and iterated until the behaviour settled.",
    ],
    tech: ["Unity", "C#", "Python", "PyTorch"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/ML-Agents-Research-Turtle" }],
  },
  {
    id: "carve",
    title: "Seam Carving",
    category: "AI & Tech",
    image: carveImg,
    video: carveVid,
    summary: "Resizes images while keeping the important parts intact.",
    details: [
      "Implemented the dynamic-programming algorithm plus a visualiser.",
      "Sped it up by flattening the data into a cache-friendly 1D array, and set up CI/CD.",
    ],
    tech: ["C++", "Dynamic Programming", "CI/CD"],
    links: [{ label: "Source", href: "https://github.com/JohnyYong/AlgoAnalysis_SeamlessCarving" }],
  },
];

export const questLog = [
  {
    title: "Intern - Robotics (Simulation) & Data Fusion",
    org: "Home Team Science & Technology Agency (HTX)",
    period: "May 2026 - Present (expected Apr 2027)",
    text: "The challenge in my work-study is making complex concepts easier to understand through interactive experiences. I develop simulations for the Ministry of Home Affairs, leading my own capstone while working on other small and medium-sized projects. The capstone has been demonstrated during high-profile visits, including to ministers. It is an 11-month SIT Integrated Work Study Programme (IWSP) placement.",
  },
  {
    title: "Facilitator - Introduction to Game Design for Secondary School Students",
    org: "Singapore Institute of Technology",
    period: "April 2026",
    text: "In charge of teaching secondary school students about the Unity Game Engine, inclusive of crafting presentation slides as well as assisting in debugging faults in their development."
  },
  {
    title: "Mentor - SIT Community Challenge",
    org: "Singapore Institute of Technology",
    period: "Oct 2025",
    text: "Spent 5 days coaching student teams building prototypes with AI posture and image recognition, covering code, UI/UX and debugging.",
  },
  {
    title: "Software Engineer Intern",
    org: "YJP Surveyors",
    period: "Jun - Aug 2020",
    text: "Surveyors needed a way to visualise infrastructure hidden behind walls and floors without constantly using their hands. I built a Unity HoloLens mixed-reality app using LiDAR point clouds to visualise hidden pipes and voice control for hands-free interaction. The company commended the working prototype for its effectiveness.",
  },
  {
    title: "B.Sc. (Hons) Interactive Media & Game Development",
    org: "DigiPen Institute of Technology / SIT",
    period: "2023 - 2027",
    edu: true,
    text: "Engines, game AI, graphics and team game projects.",
  },
  {
    title: "Diploma in Game Development & Technology",
    org: "Nanyang Polytechnic",
    period: "2018 - 2021",
    edu: true,
    text: "Led the VR Final Year Project, Obelisk.",
  },
];

export const loadout = [
  { group: "Design", color: "pink", items: ["Systems design", "Narrative design", "Level design", "Combat design", "Difficulty tuning", "Game feel", "Playtesting", "UX research"] },
  { group: "Code", color: "cyan", items: ["C++", "C", "C#", "Python", "Lua", "JavaScript", "Java", "Kotlin"] },
  { group: "Engines & frameworks", color: "cyan", items: ["Custom C++ engines", "Unity (URP & HDRP)", "Unreal Engine", "OpenGL", "ImGui", "Qt (C++)"] },
  { group: "Systems", color: "yellow", items: ["ECS", "Game AI", "Pathfinding", "Procedural generation", "Multiplayer (Photon, Forge)"] },
  { group: "XR", color: "lime", items: ["Meta Quest 3", "CAVE systems", "Oculus Quest", "PS4 VR", "HoloLens"] },
  { group: "AI / ML", color: "cyan", items: ["LoRA fine-tuning", "RAG memory (ChromaDB)", "Voice cloning (GPT-SoVITS)", "Ollama", "Whisper & Qwen2.5-VL (local)", "Unity ML-Agents", "PyTorch"] },
  { group: "Tools", color: "pink", items: ["Git", "GitHub Actions", "Docker", "Visual Studio", "Figma", "Photoshop", "Maya", "FMOD"] },
];

export const sideQuests = [
  { icon: "⚔", text: "Playing JRPGs, then pulling apart why their systems work" },
  { icon: "✈", text: "Travelling and soaking up new cultures" },
  { icon: "✎", text: "Light/Visual Novels and self-improvement books" },
  { icon: "⚙", text: "Developing Game AI and automation to speed up creative work" },
];

// Teaser for upcoming projects
export const comingSoon = {
  title: "New levels unlocking",
  text: "Projects built with Qt C++ and Meta Quest 3 VR are on the way.",
  tags: ["Qt (C++)", "Meta Quest 3"],
};
