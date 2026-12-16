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
export const roles = ["Game Designer", "Game Programmer", "Systems Tinkerer", "Software Developer", "JRPG Enjoyer", "The One Who Steps Up"];

export const stats = [
  { value: "12", label: "games, tools & AI projects made" },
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
  },
  {
    id: "grabity",
    title: "Grabity",
    color: "yellow",
    tagline: "Physics-driven top-down survival",
    meta: ["Custom C++ engine", "Team of 9", "Sep 2024 - Apr 2025"],
    role: "Product Manager · Gameplay & Engine Programmer",
    image: grabityImg,
    idea:
      "A survival game where physics is the core of the gameplay, running on an engine our team built from scratch.",
    design: [
      "Led core gameplay development, iterating rapidly with a 9-person team.",
      "Owned the roadmap, scope and milestones as Product Manager.",
    ],
    code: [
      "Built the Entity Component System, Game Object Factory and Tag/Layer Manager.",
      "Wrote the FMOD audio system; the engine editor runs on ImGui.",
      "Documented it all in MkDocs, published live on GitHub Pages.",
    ],
    tech: ["C++", "OpenGL", "ECS", "FMOD", "ImGui", "Lua"],
    links: [
      { label: "Source", href: "https://github.com/JohnyYong/Grabity" },
      { label: "Engine docs", href: "https://johnyyong.github.io/GrabityDocumentation/" },
    ],
  },
  {
    id: "jlptquest",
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
      "Content pipeline from a Google Sheet into ScriptableObjects, with furigana markup rendered as ruby text in TextMeshPro.",
      "Learning engine that serves the least recently seen sentence, schedules reviews per grammar point and logs every answer.",
      "Game rules in plain C# with 200+ EditMode tests; MonoBehaviours only show things and pass input on.",
      "Layered parallax scenery with four times of day, Feel-driven hit feedback, and a Calm mode that tones down motion.",
    ],
    tech: ["Unity 6", "C#", "URP 2D", "TextMeshPro", "Feel", "Editor tooling", "Learning design"],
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
      text: "The node-based story editor I built for the game's scenes. It lives as its own Unity module with no JLPT Quest dependencies, so writers can build a branching scene without touching code.",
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
    id: "obelisk",
    title: "Obelisk",
    color: "cyan",
    tagline: "VR game · Final Year Project",
    meta: ["Unity VR", "Multi-discipline team", "3 months"],
    role: "Team Leader · Programming Lead",
    image: obeliskImg,
    idea:
      "A VR game made with artists and designers. Midway, COVID-19 forced us off PlayStation VR, so we moved it to Oculus Quest.",
    design: [
      "Led the team through the platform pivot and re-scoped the game to still ship on time.",
      "Coordinated with artists to get their work into VR looking right.",
    ],
    code: ["Built VR input handling, grid-based interactions and custom shaders for Oculus Quest."],
    tech: ["Unity", "C#", "Oculus Quest", "PS4 Devkit", "Shaders"],
    links: [
      { label: "Gameplay videos", href: "https://www.youtube.com/playlist?list=PL9g68ppKwXMmE_Nh0aGJ9Th2hFns0YCvn" },
      { label: "Project files", href: "https://drive.google.com/drive/u/0/folders/14Y1LOmjX-xWqlVCej7PvYdkGI0lrqGw8" },
    ],
  },
];

export const categories = ["All", "Game Design", "Games", "AI & Tech"];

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
    id: "pairshare",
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
    period: "May 2026 - Apr 2027",
    text: "Building interactive simulations that help the Ministry of Home Affairs visualise and communicate new concepts and ideas. Leading my own capstone project, which has been showcased during high-profile visits including ministers, while also delivering a range of small and medium-sized projects. An 11-month placement under SIT's Integrated Work Study Programme (IWSP).",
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
    text: "Built a HoloLens mixed-reality app in Unity that shows pipes hidden behind walls and floors, with voice control and LiDAR point clouds. The prototype was commended for its effectiveness.",
  },
  {
    title: "B.Sc. (Hons) Interactive Media & Game Development",
    org: "DigiPen Institute of Technology / SIT",
    period: "2023 - 2027",
    text: "Engines, game AI, graphics and team game projects.",
  },
  {
    title: "Diploma in Game Development & Technology",
    org: "Nanyang Polytechnic",
    period: "2018 - 2021",
    text: "Led the VR Final Year Project, Obelisk.",
  },
];

export const loadout = [
  { group: "Design", color: "pink", items: ["Systems design", "Narrative design", "Level design", "Combat design", "Difficulty tuning", "Game feel", "Playtesting", "UX research"] },
  { group: "Code", color: "cyan", items: ["C++", "C", "C#", "Python", "Lua", "JavaScript", "Java", "Kotlin"] },
  { group: "Engines & frameworks", color: "cyan", items: ["Custom C++ engines", "Unity", "Unreal Engine", "OpenGL", "ImGui", "Qt (C++)", "Whisper"] },
  { group: "Systems", color: "yellow", items: ["ECS", "Game AI", "Pathfinding", "Procedural generation", "Multiplayer (Photon, Forge)"] },
  { group: "XR", color: "lime", items: ["Meta Quest 3", "CAVE systems", "Oculus Quest", "PS4 VR", "HoloLens"] },
  { group: "AI / ML", color: "cyan", items: ["LoRA fine-tuning", "RAG memory (ChromaDB)", "Voice cloning (GPT-SoVITS)", "Ollama", "Unity ML-Agents", "PyTorch"] },
  { group: "Tools", color: "pink", items: ["Git", "GitHub Actions", "Docker", "Visual Studio", "Figma", "Photoshop", "Maya", "FMOD"] },
];

export const sideQuests = [
  { icon: "⚔", text: "Playing JRPGs, then pulling apart why their systems work" },
  { icon: "✈", text: "Travelling and soaking up new cultures" },
  { icon: "", text: "Light/Visual Novels and self-improvement books" },
  { icon: "", text: "Developing Game AI and automation to speed up creative work" },
];

// Teaser for upcoming projects
export const comingSoon = {
  title: "New levels unlocking",
  text: "Projects built with Qt C++, CAVE immersive systems and Meta Quest 3 VR are on the way.",
  tags: ["Qt (C++)", "CAVE", "Meta Quest 3"],
};
