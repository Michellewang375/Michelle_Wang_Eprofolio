// ─────────────────────────────────────────────────────────────
//  PROJECTS — one block per page. The homepage groups them by "category":
//     "research"   → Research
//     "internship" → Internships
//     "project"    → Projects
//  Within each group they appear in the order listed here (put newest first).
//
//  To add a project:
//    1. Make a folder:  projects/<id>/   and put its photos, videos, PDFs in it
//       (a photo named cover.jpg becomes the card image)
//    2. Copy the TEMPLATE block at the bottom, paste it into the list, fill it in.
//
//  Bullets: use "highlights" for one list, or "sections" for several headed lists.
//
//  Media types you can use in "media":
//    { type: "image",   src: "projects/x/photo.jpg", caption: "..." }
//    { type: "video",   src: "projects/x/clip.mp4",  caption: "..." }      // short clips only (< ~50 MB)
//    { type: "youtube", id:  "dQw4w9WgXcQ",          caption: "..." }      // the part after watch?v=
//    { type: "drive",   id:  "1AbC...xyz",            caption: "..." }      // Google Drive file ID ("Anyone with the link")
//    { type: "pdf",     src: "projects/x/poster.pdf", caption: "..." }     // shown inline + open link
//    { type: "link",    url: "https://github.com/...", label: "Code" }      // shows as a button
// ─────────────────────────────────────────────────────────────
window.PROJECTS = [
  // ───────────── RESEARCH ─────────────
  {
    id: "lcsr-arcade",
    category: "research",
    title: "Surgical Scene Tracking & Brain-Computer Interfaces",
    org: "JHU LCSR ARCADE Lab",
    role: "Research Assistant",
    location: "Baltimore, MD",
    dates: "Aug 2025 – Present",
    tags: ["Computer Vision", "EEG", "BCI", "PyTorch", "OpenCV"],
    cover: "projects/lcsr-arcade/cover.jpg",
    summary:
      "Two projects at the Laboratory for Computational Sensing and Robotics: feature tracking for endoscopic sinus surgery, and a gaze + EEG interface for controlling a surgical robot.",
    sections: [
      {
        heading: "Surgical Scene Reconstruction (with Jan Mangulabnan and Prof. Mathias Unberath)",
        bullets: [
          "Developing vision-only methods to update 3D surgical scene representations for endoscopic sinus surgery.",
          "Implementing dense and sparse feature tracking (AllTracker, ORB keypoints) in PyTorch and OpenCV.",
          "Built a SQL database indexing keypoints, descriptors, and correspondences for large-scale reconstruction updates.",
        ],
      },
      {
        heading: "Brain-Computer Interface for Surgical Robotics (in progress)",
        bullets: [
          "Developing a BCI that pairs gaze (where to look) with EEG (what to do) to control robotic arms, starting with a da Vinci surgical robot.",
          "Building on a 16-channel dry-electrode OpenBCI headset.",
          "Designed an EEG protocol and band-power/CSP decoding pipeline for imagined movement directions, with permutation testing.",
        ],
      },
    ],
    media: [],
  },
  {
    id: "independent-research",
    category: "research",
    title: "Pain Intensity from Facial Expressions",
    org: "Independent Research",
    role: "Researcher",
    location: "Irvine, CA",
    dates: "Jun 2022 – Nov 2023",
    tags: ["Deep Learning", "YOLOv7", "InceptionV3", "Healthcare"],
    cover: "projects/independent-research/cover.jpg",
    summary:
      "Machine learning to help reduce ER overcrowding and improve early monitoring of ICU patients by estimating pain intensity from facial expressions.",
    highlights: [
      "Built and trained facial-analysis models (SVM, YOLOv7, InceptionV3, grayscale preprocessing) on 65,000+ images, reaching 70% accuracy.",
      "Published at the 3rd Int. Signal Processing, Communications and Engineering Management Conference (2023).",
    ],
    media: [],
  },
  {
    id: "pioneer-quantum",
    category: "research",
    title: "Noise in Quantum Monte Carlo Tree Search",
    org: "Pioneer Research Institute",
    role: "Researcher",
    location: "Irvine, CA",
    dates: "Jun – Aug 2023",
    tags: ["Quantum Computing", "Qiskit", "MCTS"],
    cover: "projects/pioneer-quantum/cover.jpg",
    summary:
      "Studied how noise affects Monte Carlo tree search run with quantum computation methods, advised by Prof. Anthony Hoffman (University of Notre Dame).",
    highlights: [
      "Simulated a one-dimensional quantum harmonic oscillator in Qiskit under three noise models: readout error, bit-flip noise with tensor product, and amplitude damping.",
      "Published in the Journal of Biomedical Data Science, vol. 4, no. 2 (2024).",
    ],
    media: [],
  },

  // ───────────── INTERNSHIPS ─────────────
  {
    id: "certis-vla",
    category: "internship",
    title: "VLA Manipulation on a Dual-Arm Robot",
    org: "Certis",
    role: "Robotics Intern",
    location: "Singapore",
    dates: "Jun – Aug 2026",
    tags: ["ROS 2", "VLA", "Manipulation", "TensorRT"],
    cover: "projects/certis-vla/cover.jpg",
    summary:
      "Deployed Galaxea's G0.5 vision-language-action model zero-shot on a dual-arm R1 Pro and benchmarked it on six manipulation tasks.",
    highlights: [
      "Ran G0.5 zero-shot on a dual-arm R1 Pro (two 7-DoF arms), streaming 16-step action chunks from a GPU workstation to the robot over ROS 2.",
      "Built a Python launch pipeline for the policy server, robot client, and instruction scheduler in place of the vendor web UI.",
      "Added a ROS 2 intervention layer that pauses arm and gripper commands on a safety flag and hands control back to the policy.",
      "Collected Meta Quest VR teleop demos and benchmarked 6 manipulation tasks at 50–85% success (72% mean).",
      "Prototyped a world-model feedback loop using FoundationStereo (TensorRT) depth and NVIDIA PointWorld.",
    ],
    media: [
      { type: "link", url: "https://github.com/Michellewang375/Galaxea_robot", label: "Robot code" },
      { type: "link", url: "https://github.com/Michellewang375/Galaxea-client", label: "Client code" },
      // { type: "youtube", id: "VIDEO_ID", caption: "Pick-and-place demo" },
      // { type: "pdf", src: "projects/certis-vla/final-presentation.pdf", caption: "Final presentation" },
    ],
  },
  {
    id: "tcl-video",
    category: "internship",
    title: "Extending Text-to-Video Diffusion",
    org: "TCL Research America",
    role: "Research Intern",
    location: "San Jose, CA",
    dates: "Jul 2024 – Feb 2025",
    tags: ["Diffusion", "LoRA", "Generative Video"],
    cover: "projects/tcl-video/cover.jpg",
    summary:
      "A three-stage pipeline that improves text-to-video diffusion quality at arbitrary resolutions and lengths.",
    highlights: [
      "Extended clips from 16 to 30+ frames with frame interpolation.",
      "Expanded video size from 512×512 to 512×1028 through outpainting while keeping quality with LoRA.",
      "Presented to 100+ researchers in the main program at ICNC 2025 in Hawaii.",
    ],
    media: [],
  },

  // ───────────── PROJECTS ─────────────
  {
    id: "football-tracking",
    category: "project",
    title: "Tracking Football Players in Field Coordinates",
    org: "EN.601.461 Computer Vision",
    role: "Course project (team of 2)",
    location: "JHU",
    dates: "Fall 2026",
    tags: ["Computer Vision", "YOLO", "BoT-SORT", "Homography"],
    cover: "projects/football-tracking/cover.jpg",
    summary:
      "Recovers every player's position on the field, in yards, from ordinary game video, the kind of tracking data only the NFL and big programs usually have.",
    highlights: [
      "Fit a per-frame homography from yard lines and hash marks, solving only for pan, tilt, roll and zoom for a stable fit.",
      "Detected players with YOLO and tracked them with BoT-SORT, then rejoined broken tracks and removed referees with SigLIP.",
      "0.62 yd median player-position error against the NFL's own sensors, from video alone (15 clips).",
      "0.15 yd typical field-mapping error; 71.3% IDF1, up from 59.2% in the first version.",
    ],
    media: [
      { type: "link", url: "https://github.com/szheng0312/CV-Final-Project", label: "Code" },
      { type: "link", url: "https://jhu.digication.com/michelle-wang-3/en-601-461-computer-vision", label: "Report & videos" },
    ],
  },
  {
    id: "led-music-sync",
    category: "project",
    title: "LED Music Sync",
    org: "Mastering Electronics",
    role: "Circuit design project",
    location: "JHU",
    dates: "Fall 2026",
    tags: ["Analog Circuits", "Op-Amps", "Breadboarding"],
    cover: "projects/led-music-sync/cover.jpg",
    summary: "An analog circuit that makes LEDs react to music picked up by a microphone, designed, simulated and built on a breadboard.",
    highlights: [
      "Designed and simulated the circuit, then built it on a breadboard with a microphone input and op-amp stages (LM348).",
      "Tested the build with a function generator and oscilloscope, and documented where the built circuit differed from simulation.",
    ],
    media: [],
  },
  {
    id: "dots-and-boxes",
    category: "project",
    title: "Dots and Boxes Finite State Machine",
    org: "EN.520.142 Digital Systems Fundamentals",
    role: "Course project (team of 4)",
    location: "JHU",
    dates: "",
    tags: ["Digital Logic", "FSM", "Hardware"],
    cover: "projects/dots-and-boxes/cover.jpg",
    summary:
      "A hardware finite state machine that plays a 3×4 game of Dots and Boxes, with a switch system for moves and a scoring system built from adders and flip-flops.",
    highlights: [
      "Built the switch display and connector board for drawing edges, with the extra-turn rule when a square is completed.",
      "Built the scoring system from adders and flip-flops driving a score display.",
    ],
    media: [
      { type: "link", url: "https://jhu.digication.com/michelle-wang-3/en-520-142-digital-systems-fundamentals", label: "Demo & photos" },
      { type: "link", url: "https://docs.google.com/document/d/1i348saFQQ5INuswKqrMLgmQ5f5YGbmalBzjocNV37kE/edit?usp=sharing", label: "Final report" },
    ],
  },
  {
    id: "anthrodesign",
    category: "project",
    title: "Food and Recovery in the Hospital",
    org: "EN.501.121 AnthroDesign for Health Care",
    role: "Design research (team of 4)",
    location: "JHU",
    dates: "Fall 2025",
    tags: ["Human-Centered Design", "Ethnography", "Healthcare"],
    cover: "projects/anthrodesign/cover.jpg",
    summary:
      "Ethnographic design research at Johns Hopkins Hospital on what patients eat after surgery and treatment, with a focus on patients with ME/CFS.",
    highlights: [
      "Collected field notes, interviews, and photos with informed consent, and analyzed them as a team.",
      "Produced an ethnographic video presentation on the role of food in patient recovery.",
    ],
    media: [{ type: "link", url: "https://jhu.digication.com/anthrodesign-1/about-me", label: "Team portfolio" }],
  },
  {
    id: "acm-olympics",
    category: "project",
    title: "CS OlympICS Website",
    org: "ACM at JHU",
    role: "Front-end Developer",
    location: "Baltimore, MD",
    dates: "Sep 2025 – Present",
    tags: ["Next.js", "Tailwind CSS"],
    cover: "projects/acm-olympics/cover.jpg",
    summary: "Website for the annual CS OlympICS competition, built with a team of seven.",
    highlights: ["Built the homepage interface and the past-winners page in Next.js and Tailwind CSS."],
    media: [],
  },

  /* ───────── TEMPLATE — copy everything between the braces ─────────
  {
    id: "my-new-project",               // also the folder name: projects/my-new-project/
    category: "project",                // "research", "internship", or "project"
    title: "Project Title",
    org: "Where",
    role: "Your role",
    location: "City, ST",
    dates: "Month YYYY – Month YYYY",
    tags: ["Tag", "Tag"],
    cover: "projects/my-new-project/cover.jpg",
    summary: "One or two sentences shown on the homepage card.",
    highlights: [
      "What you did, with a number if you have one.",
    ],
    media: [
      { type: "image", src: "projects/my-new-project/photo1.jpg", caption: "..." },
    ],
  },
  ─────────────────────────────────────────────────────────────── */
];
