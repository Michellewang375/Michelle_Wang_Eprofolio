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
//    { type: "video",   src: "projects/x/clip.mp4",  caption: "..." }      // short clips only (< ~50 MB); add loop: true to autoplay on repeat, poster: "x.jpg" for a still
//    { type: "youtube", id:  "dQw4w9WgXcQ",          caption: "..." }      // the part after watch?v=
//    { type: "drive",   id:  "1AbC...xyz",            caption: "..." }      // Google Drive file ID ("Anyone with the link")
//    { type: "pdf",     src: "projects/x/poster.pdf", caption: "..." }     // shown inline + open link
//    { type: "link",    url: "https://github.com/...", label: "Code" }      // shows as a button
//    { type: "heading", text: "Section name", note: "optional caption" }  // starts a new photo section
//      add layout: "carousel" to show that section's photos as a slideshow
//  hidden: true + parent: "<id>" keeps a sub-page off the homepage; list it in the parent's "children"
//  cardCover: "path.jpg"  (optional) a different image for the homepage card only
//
//  "toolkit" lists tools, equipment and skills at the bottom of the page, e.g.
//    toolkit: { "Software": ["Python", "Git"], "Equipment": ["Oscilloscope"] },
// ─────────────────────────────────────────────────────────────
window.PROJECTS = [
  // ───────────── RESEARCH ─────────────
  {
    id: "lcsr-arcade",
    category: "research",
    title: "Surgical Robotics Research at the ARCADE Lab",
    org: "JHU LCSR ARCADE Lab",
    role: "Researcher",
    location: "Baltimore, MD",
    dates: "Aug 2025 – Present",
    advisors: "Advised by Prof. Mathias Unberath",
    tags: ["Computer Vision", "Brain-Computer Interfaces", "Surgical Robotics"],
    cover: "projects/lcsr-arcade/cover.jpg",
    cardSummary: "Vision-based feature tracking for sinus surgery and a gaze + EEG interface for surgical robot control.",
    summary:
      "Two projects in the Laboratory for Computational Sensing and Robotics, both aimed at surgical robotics: vision-only feature tracking for endoscopic sinus surgery, and a gaze + EEG interface for controlling a surgical robot.",
    children: [
      {
        id: "sinus-tracking",
        blurb:
          "A pipeline that tracks features across endoscopic sinus surgery video with AllTracker and ORB, stores them in a database, and measures how consistently each feature matches from frame to frame, toward updating 3D surgical scene representations from video alone. With Jan Mangulabnan.",
      },
      {
        id: "bci-surgical",
        blurb:
          "A brain-computer interface that pairs gaze (where to look) with EEG (what to do) to control robotic arms, starting with a da Vinci surgical robot. Currently designing and validating the EEG experiment on a 16-channel dry OpenBCI headset. With Lalithkumar Seenivasan.",
      },
    ],
    media: [],
  },
  {
    id: "sinus-tracking",
    category: "research",
    parent: "lcsr-arcade",
    hidden: true,
    title: "Feature Tracking for Endoscopic Sinus Surgery",
    org: "JHU LCSR ARCADE Lab",
    role: "Researcher",
    location: "Baltimore, MD",
    dates: "Aug 2025 – Present",
    advisors: "With Jan Mangulabnan, under Prof. Mathias Unberath",
    tags: ["Computer Vision", "Feature Tracking", "PyTorch", "OpenCV", "SQLite"],
    cover: "projects/sinus-tracking/cover.jpg",
    summary:
      "A vision-only pipeline that tracks features across endoscopic sinus surgery video and stores them in a database, toward updating 3D surgical scene representations without external tracking hardware.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Built a pipeline that runs AllTracker on endoscopic frames to extract dense keypoints and descriptors, then tracks features over time with ORB (Oriented FAST and Rotated BRIEF).",
          "Designed a SQLite database that stores each frame's keypoints and descriptors, so features can be queried and compared across frames and sequences.",
          "Scored feature correspondence with cosine similarity, plotting the strongest (red) and weakest (green) matching keypoints on each frame and logging mean, median, standard deviation, minimum, and maximum per sequence to CSV.",
          "Visualized descriptors with three-component PCA mapped to RGB, with an eroded mask that keeps only the endoscope's field of view, to compare two databases side by side.",
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Mean descriptor cosine similarity of 0.996 and 0.999 (median 1.0) across frames on two preoperative sinus sequences.",
          "PCA colors stayed consistent for matching features in textured regions; low-texture regions gave weaker descriptors and gaps in the visualization, which points to where tracking needs help.",
        ],
      },
    ],
    toolkit: {"Software": ["Python", "PyTorch", "OpenCV", "NumPy", "SQLite", "scikit-learn", "Matplotlib", "Git"], "Methods": ["AllTracker (dense point tracking)", "ORB keypoints", "Cosine similarity", "Principal component analysis (PCA)", "Image masking"]},
    media: [
      { type: "link", url: "https://github.com/Michellewang375/t_alltracker", label: "Code" },
      { type: "heading", text: "Pipeline" },
      { type: "image", src: "projects/sinus-tracking/pipeline.jpg", caption: "Two databases are built from AllTracker and ORB tracking, compared with cosine similarity, and visualized with keypoint overlays and PCA" },
      { type: "heading", text: "Inputs and Outputs", layout: "carousel" },
      { type: "image", src: "projects/sinus-tracking/input.jpg", caption: "Input: a raw endoscopic sinus frame" },
      { type: "image", src: "projects/sinus-tracking/masked.jpg", caption: "Masked frame with the AllTracker grid, keeping only the endoscope's field of view" },
      { type: "image", src: "projects/sinus-tracking/feature-map.jpg", caption: "AllTracker feature map" },
      { type: "image", src: "projects/sinus-tracking/keypoints.jpg", caption: "Keypoints detected on a frame" },
      { type: "image", src: "projects/sinus-tracking/tracks.jpg", caption: "Tracked points across frames" },
      { type: "image", src: "projects/sinus-tracking/extremes.jpg", caption: "Database check: strongest (red) and weakest (green) keypoint correspondences between two frames" },
      { type: "image", src: "projects/sinus-tracking/pca.jpg", caption: "Side-by-side PCA of descriptors from the two databases; similar colors mean similar features" },
      { type: "heading", text: "Feature Map Over Time" },
      { type: "video", src: "projects/sinus-tracking/feature-map.mp4", poster: "projects/sinus-tracking/feature-map-poster.jpg", loop: true, caption: "AllTracker feature map over 50 frames" },
    ],
  },
  {
    id: "bci-surgical",
    category: "research",
    parent: "lcsr-arcade",
    hidden: true,
    title: "Brain-Computer Interface for Surgical Robotics",
    org: "JHU LCSR ARCADE Lab",
    role: "Researcher",
    location: "Baltimore, MD",
    dates: "2026 – Present",
    advisors: "With Lalithkumar Seenivasan, under Prof. Mathias Unberath",
    tags: ["EEG", "Brain-Computer Interfaces", "Signal Processing", "Machine Learning"],
    cover: "projects/bci-surgical/cover.jpg",
    summary:
      "A surgeon's virtual third arm needs two signals: gaze for where to look, and EEG for which way to move. This project tests the EEG half first: can a classifier recover an imagined up, down, left, or right from a 16-channel dry-electrode headset? In progress.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Designed the EEG experiment protocol: three conditions (body-part mapping, direction imagery, and a cue-only control), 160 cued trials per visit in four blocks, and pass/fail gates from signal quality through four-class decoding.",
          "Built the analysis pipeline: bad-channel detection, common average reference, 60 Hz notch, artifact rejection, then band-power + LDA, filter-bank CSP + LDA, and exploratory delta-band classifiers.",
          "Evaluated with leave-one-block-out cross-validation and label-shuffling permutation tests, plus controls (cue-only and frontal-only classifiers) that rule out decoding the cue or eye movements.",
          "Validated the pipeline on synthetic recordings: with a planted motor-imagery signal it reached 86% four-class and 99% left-vs-right accuracy, and stayed near chance on noise-only data.",
          "Planned replication on public datasets (Meng et al. 2016 and a dry Ultracortex dataset) before collecting new data.",
        ],
      },
    ],
    toolkit: {"Hardware": ["OpenBCI Cyton + Daisy (16 channels)", "Ultracortex Mark IV dry-electrode headset", "da Vinci surgical robot (target platform)"], "Software": ["Python", "OpenBCI GUI"], "Methods": ["Motor imagery", "Mu/beta band power", "Common spatial patterns (CSP)", "Linear discriminant analysis (LDA)", "Permutation testing", "Experiment design"]},
    media: [
      { type: "link", url: "projects/bci-surgical/eeg-protocol.pdf", label: "Experiment protocol (PDF)" },
      { type: "heading", text: "Recording Session" },
      { type: "video", src: "projects/bci-surgical/eeg-run.mp4", poster: "projects/bci-surgical/eeg-run-poster.jpg", caption: "A test run in the OpenBCI GUI: live EEG time series, FFT, and head plot from the headset" },
    ],
  },
  {
    id: "independent-research",
    category: "research",
    title: "Pain Intensity from Facial Expressions",
    org: "Independent Research",
    role: "Researcher",
    location: "Irvine, CA",
    dates: "Jun 2022 – Nov 2023",
    tags: ["Deep Learning", "Computer Vision", "InceptionV3", "Healthcare"],
    cover: "projects/independent-research/cover.jpg",
    cardSummary: "Deep learning that rates pain intensity on a 1–5 scale from facial expressions.",
    summary:
      "Deep learning that rates a patient's pain on a 1–5 scale from their facial expression, to help emergency departments prioritize patients and let ICUs monitor pain without constant supervision.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Framed the problem around emergency department overcrowding and ICU monitoring, mapping pain to the 1–5 intensity scale of the McGill Pain Questionnaire.",
          "Built the data pipeline: turned UNBC-McMaster shoulder-pain videos into frames, located faces with YOLOv7/YOLOv5 and OpenCV, and converted images to grayscale to reduce skin-tone bias and distractions.",
          "Trained and compared five CNN architectures (VGG16, VGG19, ResNet50, InceptionV3, MobileNet) for 50 epochs on an RTX 2080 Ti GPU; InceptionV3 reached the best validation accuracy at 84.8%.",
          "Tuned six optimizers (SGD, RMSprop, Adagrad, Adadelta, Adam, Adamax) and three learning rates; Adam at 0.0001 gave the best validation accuracy, 85.7%, with early stopping to limit overfitting.",
          "Tested the model on the Delaware Pain Database across Asian, Black, and White faces to check for racial bias, reaching 59–73% accuracy per pain level, and traced the weaker levels to eyes-closed images and limited severe-pain data.",
          "Wrote and published the paper, and presented the work at ISEF and as an oral presentation at the Northern California JSHS.",
        ],
      },
    ],
    recognition: [
      "Published at the 3rd International Signal Processing, Communications and Engineering Management Conference, Montreal, 2023",
      "International Science and Engineering Fair (ISEF), 2023",
      "Northern California Junior Science and Humanities Symposium (JSHS), oral presentation, 2023",
      "Monterey Science Fair: special IEEE award, 2023",
    ],
    toolkit: {"Software": ["Python", "YOLOv7", "InceptionV3", "SVM"], "Methods": ["Convolutional neural networks", "Image preprocessing", "Model training and evaluation"]},
    media: [
      { type: "link", url: "files/pain-intensity-paper.pdf", label: "Paper (PDF)" },
      { type: "link", url: "https://github.com/Michellewang375/categorizing_pain", label: "Code" },
      { type: "link", url: "projects/independent-research/isef-poster.pdf", label: "ISEF poster (PDF)" },
      { type: "link", url: "projects/independent-research/poster.pdf", label: "Poster (PDF)" },
      { type: "link", url: "projects/independent-research/jshs-presentation.pdf", label: "JSHS slides (PDF)" },
      { type: "heading", text: "Posters", layout: "carousel" },
      { type: "image", src: "projects/independent-research/isef-poster.jpg", caption: "ISEF 2023 poster" },
      { type: "image", src: "projects/independent-research/poster.jpg", caption: "Research poster board" },
      { type: "heading", text: "Presenting" },
      { type: "video", src: "projects/independent-research/isef-presentation.mp4", poster: "projects/independent-research/isef-presentation-poster.jpg", caption: "Recorded ISEF poster presentation" },
    ],
  },
  {
    id: "pioneer-quantum",
    category: "research",
    title: "Noise in Quantum Monte Carlo Tree Search",
    org: "Pioneer Research Institute",
    role: "Researcher",
    location: "Irvine, CA",
    dates: "Jun – Aug 2023",
    advisors: "Introduced to quantum computing by Prof. Anthony Hoffman (University of Notre Dame); independent project",
    tags: ["Quantum Computing", "Qiskit", "Monte Carlo Tree Search"],
    cover: "projects/pioneer-quantum/cover.jpg",
    cardSummary: "How three quantum noise models affect the accuracy of a quantum Monte Carlo tree search.",
    summary:
      "Tested how three quantum noise models affect a Monte Carlo tree search, to find which noise model keeps a quantum decision-tree search accurate enough for diagnostic AI.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Designed and carried out the study independently, from the initial idea to the conclusions, after an 8-hour introduction to quantum circuits, gates, noise, state vectors, entanglement, and core quantum algorithms.",
          "Implemented a Monte Carlo tree search in Qiskit that estimates the ground-state energy of a one-dimensional quantum harmonic oscillator, run for 100 trials of 3,048 nodes with a step size of 0.1.",
          "Simulated three noise models (readout error, bit-flip noise with tensor product, and amplitude damping) at low and high error rates and compared each against a noise-free baseline.",
          "Found readout error (rate 0.0001) closest to the noise-free result, with estimated energies of -0.07 to 0.1 and best child-node values of 1,470–1,550, making it the most suitable noise model for MCTS in diagnostic AI.",
          "Wrote and published the paper, and presented the work at ISEF, the Junior Science and Humanities Symposium (JSHS), and the California Science and Engineering Fair (CSEF).",
        ],
      },
    ],
    recognition: [
      "Published in the Journal of Biomedical Data Science, vol. 4, no. 2, 2024",
      "International Science and Engineering Fair (ISEF), 2024",
      "Junior Science and Humanities Symposium (JSHS), poster presentation, 2024",
      "California Science and Engineering Fair (CSEF), 2024",
      "Monterey Science Fair: special IEEE award, 2nd place in physics and astronomy, and US Air Force Award, 2024",
    ],
    toolkit: {"Software": ["Python", "Qiskit", "Jupyter Notebook"], "Methods": ["Monte Carlo tree search", "Quantum noise modeling (readout, bit-flip, amplitude damping)", "Quantum simulation"]},
    media: [
      { type: "link", url: "files/quantum-mcts-paper.pdf", label: "Paper (PDF)" },
      { type: "link", url: "projects/pioneer-quantum/csef-presentation.pdf", label: "CSEF slides (PDF)" },
      { type: "link", url: "https://github.com/Michellewang375/quantum_mcts", label: "Code" },
      { type: "link", url: "projects/pioneer-quantum/isef-poster.pdf", label: "ISEF poster (PDF)" },
      { type: "heading", text: "ISEF Poster" },
      { type: "image", src: "projects/pioneer-quantum/isef-poster.jpg", caption: "ISEF 2024 poster" },
      { type: "heading", text: "Presenting" },
      { type: "video", src: "projects/pioneer-quantum/jshs-presenting.mp4", poster: "projects/pioneer-quantum/jshs-presenting-poster.jpg", caption: "Presenting the poster at JSHS" },
      { type: "video", src: "projects/pioneer-quantum/poster-presentation.mp4", poster: "projects/pioneer-quantum/poster-presentation-poster.jpg", caption: "Recorded poster presentation" },
    ],
  },

  // ───────────── INTERNSHIPS ─────────────
  {
    id: "certis-vla",
    category: "internship",
    title: "VLA Manipulation and World Models on a Dual-Arm Robot",
    org: "Certis",
    role: "Robotics Intern",
    location: "Singapore",
    dates: "Jun – Aug 2026",
    tags: ["ROS 2", "VLA", "Manipulation", "World Models", "TensorRT"],
    cover: "projects/certis-vla/cover.jpg",
    cardSummary: "Deployed and benchmarked a VLA model on a dual-arm robot and built a live world-model pipeline.",
    summary:
      "Brought up Galaxea's R1 Pro, a wheeled robot with two 7-DoF arms, for learning-based manipulation. I deployed the G0.5 vision-language-action (VLA) model zero-shot and benchmarked it on six tabletop tasks. I also collected demonstrations in VR and in simulation, and built a live world-model pipeline that predicts how the scene will move from the robot's head stereo cameras.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Deployed G0.5 zero-shot on the R1 Pro with a split client–robot setup: the policy runs on a GPU workstation and streams 16-step action chunks to the robot over ROS 2.",
          "Built a Python launch pipeline for the policy server, robot client, and instruction scheduler in place of the vendor web UI, and debugged ROS 2 QoS mismatches and VPN networking between the workstation and robot.",
          "Added a ROS 2 intervention layer that pauses arm and gripper commands on a safety flag and then hands control back to the VLA.",
          "Brought up Meta Quest VR teleoperation for the robot (headset app, robot SDK sessions, networking) and collected teleop demonstrations.",
          "Generated scripted bimanual block-stacking demonstrations in the GalaxeaManipSim simulator using its motion planner.",
          "Built a live world-model pipeline that streams the head stereo pair to the workstation, runs FoundationStereo depth on TensorRT, and feeds NVIDIA PointWorld with the robot URDF to predict future scene point clouds.",
          "Wrote setup and troubleshooting runbooks for VR teleop, the VLA, FoundationStereo, and PointWorld so the team could rerun everything.",
        ],
      },
      {
        heading: "VLA Evaluation",
        bullets: [
          "G0.5 takes a language instruction, the robot's joint state, and an embodiment ID; a vision-language model plans a subtask and bounding box, and an action codec turns action tokens into robot motion.",
          "Tested the action verbs and objects in the top 50% of Galaxea's own success ratings, on an 80 cm table with the front of the chassis lined up with the table edge.",
          "Success rates: pick up the black umbrella (85%), pick up the umbrella and place it in the brown box (85%), put the umbrella on the box (80%), pick up the black pen (73%), press the button (60%), hand over the umbrella (50%). Overall (72%).",
          "Observations: the policy moves only one arm at a time, retries a grasp when it misses, performs better with more action steps per chunk, and needs higher-friction grippers.",
        ],
      },
      {
        heading: "Demos",
        bullets: [
          "Put the umbrella in the box (85% success)",
          "Pick up the umbrella (85% success)",
          "Put the umbrella on the box (80% success)",
          "Pick up the pen (73% success)",
          "Keyboard",
          "Fold clothes",
        ],
        link: { url: "project.html?id=certis-demos", label: "Photos and videos of every trial →" },
      },
      {
        heading: "World Model Pipeline",
        bullets: [
          "Streamed the robot's head stereo pair to the workstation, where FoundationStereo builds a dense depth map and colored point cloud, and NVIDIA PointWorld combines it with the robot's URDF to predict where each point will move.",
          "Exported FoundationStereo to TensorRT, fixing FP16/FP32 precision and input-size mismatches.",
          "Ported PointWorld to the R1 Pro: PyTorch builds for the Blackwell GPU, URDF mesh paths, checkpoint normalization, and the camera inputs it expects.",
        ],
        layout: "carousel",
        media: [
          { type: "image", src: "projects/certis-vla/foundationstereo.jpg", caption: "FoundationStereo: dense, colored point cloud from the head stereo pair (same frame as the PointWorld result)" },
          { type: "image", src: "projects/certis-vla/pointworld.jpg", caption: "PointWorld on the same frame: predicted future points (red) with displacement lines (orange)" },
          { type: "video", src: "projects/certis-vla/pointworld-2.mp4", poster: "projects/certis-vla/pointworld-2-poster.jpg", caption: "PointWorld running live on the tabletop scene: predicted future points shown in red." },
          { type: "video", src: "projects/certis-vla/pointworld.mp4", poster: "projects/certis-vla/pointworld-poster.jpg", caption: "Live PointWorld output. Red points are the scene predicted a set number of steps into the future; orange lines map each future point back to its current position." },
        ],
      },
    ],
    toolkit: {
      "Software": ["ROS 2", "Python", "Fast DDS", "Docker", "TensorRT", "ONNX", "PyTorch", "CUDA", "Git", "Linux"],
      "Models": ["Galaxea G0.5 VLA", "FoundationStereo", "NVIDIA PointWorld"],
      "Simulation & Visualization": ["GalaxeaManipSim", "Viser"],
      "Hardware": ["Galaxea R1 Pro dual-arm robot", "Meta Quest VR (teleoperation)", "NVIDIA GPU workstation"],
    },
    media: [
      { type: "link", url: "projects/certis-vla/slides.pdf", label: "Slides (PDF)" },
      { type: "link", url: "https://github.com/Michellewang375/Galaxea_robot", label: "Robot code" },
      { type: "link", url: "https://github.com/Michellewang375/Galaxea-client", label: "Client code" },
      { type: "heading", text: "Simulation", layout: "carousel" },
      { type: "image", src: "projects/certis-vla/sim-code.jpg", caption: "Collecting 100 scripted block-stacking demos in GalaxeaManipSim (R1ProBlocksStackEasy) with the bimanual motion planner" },
      { type: "video", src: "projects/certis-vla/sim-demo.mp4", poster: "projects/certis-vla/sim-demo.jpg", loop: true, caption: "One collected demo: the R1 Pro stacking blocks in simulation" },
      { type: "heading", text: "Robot Cameras", layout: "cameras" },
      { type: "image", src: "projects/certis-vla/cam-left.jpg", caption: "Left camera" },
      { type: "image", src: "projects/certis-vla/cam-right.jpg", caption: "Right camera" },
      { type: "image", src: "projects/certis-vla/cam-head.jpg", caption: "Head camera, streamed live to the teleop interface" },
      { type: "heading", text: "Final Presentation" },
      { type: "image", src: "projects/certis-vla/presentation.jpg", caption: "Presenting my results to the CTO of Robotics and his team" },
      { type: "link", url: "https://youtu.be/2LVIGTd6zqw", label: "Watch the presentation ↗", inline: true },
    ],
  },
  {
    id: "certis-demos",
    hidden: true,
    parent: "certis-vla",
    category: "internship",
    title: "VLA Trial Demos",
    org: "Certis",
    role: "Robotics Intern",
    location: "Singapore",
    dates: "Jun – Aug 2026",
    tags: ["VLA", "Manipulation", "R1 Pro"],
    cover: "projects/certis-demos/put-in-box.jpg",
    summary:
      "Photos and videos of the trials I ran with the G0.5 VLA on the Galaxea R1 Pro. Each section shows the task setup and a recorded run.",
    media: [
      { type: "heading", text: "Put the Umbrella in the Box", layout: "pair", note: "Pick up the black umbrella and place it in the brown box (85% success)" },
      { type: "image", src: "projects/certis-demos/put-in-box.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/put-in-box.mp4", poster: "projects/certis-demos/put-in-box-poster.jpg", caption: "Trial run" },
      { type: "heading", text: "Pick Up the Umbrella", layout: "pair", note: "Pick up the black umbrella (85% success)" },
      { type: "image", src: "projects/certis-demos/umbrella.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/umbrella.mp4", poster: "projects/certis-demos/umbrella-poster.jpg", caption: "Trial run" },
      { type: "heading", text: "Put the Umbrella on the Box", layout: "pair", note: "Put the black umbrella on the box (80% success)" },
      { type: "image", src: "projects/certis-demos/put-on-box.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/put-on-box.mp4", poster: "projects/certis-demos/put-on-box-poster.jpg", caption: "Trial run" },
      { type: "heading", text: "Pick Up the Pen", layout: "pair", note: "Pick up the black pen (73% success)" },
      { type: "image", src: "projects/certis-demos/pick-up-pen.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/pick-up-pen.mp4", poster: "projects/certis-demos/pick-up-pen-poster.jpg", caption: "Trial run" },
      { type: "heading", text: "Keyboard", layout: "pair", note: "Reaching for the keyboard" },
      { type: "image", src: "projects/certis-demos/keyboard.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/keyboard.mp4", poster: "projects/certis-demos/keyboard-poster.jpg", caption: "Trial run" },
      { type: "heading", text: "Fold Clothes", layout: "pair", note: "Folding a shirt with both arms" },
      { type: "image", src: "projects/certis-demos/fold-clothes.jpg", caption: "Setup" },
      { type: "video", src: "projects/certis-demos/fold-clothes.mp4", poster: "projects/certis-demos/fold-clothes-poster.jpg", caption: "Trial run" },
    ],
  },
  {
    id: "tcl-video",
    category: "internship",
    title: "Arbitrary-Size Text-to-Video Generation",
    org: "TCL Research America",
    role: "Research Intern",
    location: "San Jose, CA",
    dates: "Jul 2024 – Feb 2025",
    advisors: "With Ugur Demir and Prof. Aggelos K. Katsaggelos (Northwestern University)",
    tags: ["Generative AI", "Diffusion Models", "Video Generation", "Computer Vision"],
    cover: "projects/tcl-video/cover.jpg",
    cardSummary: "A training-free pipeline for text-to-video generation at any size and length, published at ICNC 2025.",
    summary:
      "Text-to-video diffusion models are trained on small, square, 16-frame clips and break down when asked for other sizes or lengths. We built a three-stage pipeline that generates videos at any size and length from existing pretrained models, with no retraining, and published it at the International Conference on Computing, Networking and Communications (ICNC) 2025.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Owned the temporal-extension stage: built the video frame interpolation step that generates new frames between existing ones, taking clips from 16 to 28+ frames for longer, smoother motion.",
          "Integrated interpolation as the final stage after AnimateDiff generation and video outpainting, so it runs on the outpainted, full-size video without changing its content.",
          "Kept the interpolated frames consistent with the motion already in the video, avoiding the choppy, rough transitions of AnimateDiff's fixed 16-frame output.",
          "Contributed to the team's comparisons against AnimateDiff's native and forced-size outputs, which showed our pipeline keeps the subject and texture at 1024×512 and 512×1024.",
          "Co-authored the paper and presented the work to 100+ researchers in the main program of ICNC 2025 in Honolulu.",
        ],
      },
      {
        heading: "Pipeline",
        bullets: [
          "Base video: AnimateDiff turns the text prompt into a 512×512, 16-frame video at the size it was trained on.",
          "Spatial extension: a video-aware outpainting model processes the whole clip at once and fills in new content beyond the original borders, guided by the same prompt.",
          "Temporal extension: frame interpolation generates new frames between existing ones to reach the desired length and smooth the motion.",
          "Each stage uses an existing pretrained model, so the pipeline needs no extra training, runs without large compute clusters, and any stage can be swapped for a better model later.",
        ],
        layout: "carousel",
        media: [
          { type: "image", src: "projects/tcl-video/pipeline.jpg", caption: "Three-stage pipeline: text-to-video generation, video outpainting, and frame interpolation" },
          { type: "image", src: "projects/tcl-video/outpainting.jpg", caption: "Video outpainting: square base frames extended to a wider size" },
          { type: "image", src: "projects/tcl-video/interpolation.jpg", caption: "Frame interpolation: new frames (red) generated between existing ones" },
        ],
      },
      {
        heading: "Results",
        bullets: [
          "At 1024×512 and 512×1024 with 28 frames, AnimateDiff on its own changes the scene, producing out-of-proportion subjects or degraded textures.",
          "Our pipeline reaches the same sizes while keeping the base video's subject, context, and texture quality.",
          "Quality holds across a wide range of sizes, with gradual loss of fine detail only when the target is far larger than the 512×512 training size.",
        ],
        media: [
          { type: "image", src: "projects/tcl-video/results.jpg", caption: "Top: AnimateDiff at its native size. Middle: AnimateDiff forced to a larger size loses the scene. Bottom: our pipeline keeps it." },
        ],
      },
    ],
    toolkit: {"Models": ["Stable Diffusion", "AnimateDiff", "FILM (frame interpolation)", "Video outpainting models"], "Methods": ["Video frame interpolation", "Text-to-video diffusion", "Latent diffusion", "LoRA", "Temporal consistency"]},
    media: [
      { type: "link", url: "files/rethinking-video-generation-paper.pdf", label: "Paper (PDF)" },
      { type: "link", url: "projects/tcl-video/slides.pdf", label: "Slides (PDF)" },
      { type: "link", url: "https://youtu.be/xOs99rVCIi4?t=510", label: "Presentation video" },
      { type: "heading", text: "ICNC 2025 Presentation" },
      { type: "image", src: "projects/tcl-video/icnc-presenting.jpg", caption: "Presenting at ICNC 2025 in Honolulu" },
      { type: "youtube", id: "xOs99rVCIi4", start: 510, caption: "Full presentation recording. My part begins at 8:30." },
    ],
  },

  // ───────────── PROJECTS ─────────────
  {
    id: "football-tracking",
    category: "project",
    title: "Tracking Football Players in Field Coordinates",
    org: "",
    role: "Team of 2",
    location: "Johns Hopkins University",
    dates: "Fall 2026",
    tags: ["Computer Vision", "Multi-Object Tracking", "Object Detection", "Homography", "PyTorch", "OpenCV"],
    cover: "projects/football-tracking/cover.jpg",
    cardSummary: "Tracking American football players' field positions in yards from broadcast video.",
    summary:
      "Developed a pipeline that recovers American football players' field positions in yards from broadcast video, combining per-frame field homography with player detection and tracking, validated against NFL Next Gen Stats sensor data.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Led the player detection and tracking stage: YOLO26x detection with non-maximum suppression and on-field filtering, linked across frames with BoT-SORT using camera motion from the field homography.",
          "Tuned tracker thresholds with a grid search over 10 clips and built post-tracking cleanup in field coordinates: track stitching, short-track removal, gap interpolation, and zero-shot referee filtering with SigLIP.",
          "Ran an ablation study that raised IDF1 from 59.2% to 73.5%, with most gains from better handling of pile-ups.",
        ],
      },
      {
        heading: "Results (15 clips, NFL Helmet Assignment dataset)",
        bullets: [
          "0.62 yd median player-position error against the NFL's sensor positions, from video alone.",
          "71.3% IDF1 and 82.4% recall across all 15 clips.",
          "0.15 yd typical field-mapping error, with 90% of in-play frames passing the fit check.",
          "0.69 yd agreement between sideline and end zone cameras on the same play, a label-free quality check.",
        ],
      },
    ],
    toolkit: {"Software": ["Python", "PyTorch", "OpenCV", "NumPy", "SciPy", "Matplotlib", "Ultralytics YOLO26x", "BoT-SORT", "EasyOCR", "SigLIP (Hugging Face)", "Git"], "Methods": ["Homography estimation", "Object detection", "Multi-object tracking", "Grid search", "Ablation study"], "Data": ["NFL Helmet Assignment dataset (Kaggle)", "NFL Next Gen Stats"]},
    media: [
      { type: "link", url: "https://github.com/szheng0312/CV-Final-Project", label: "Code" },
      { type: "link", url: "projects/football-tracking/report.pdf", label: "Report (PDF)" },
      { type: "link", url: "projects/football-tracking/slides.pdf", label: "Slides (PDF)" },
      { type: "video", src: "projects/football-tracking/play1.mp4", loop: true, caption: "Play 1. Top left: field homography (yard lines in green, hash marks in pink). Top right: tracked players with ids. Bottom: the same players on a top-down field in yards." },
      { type: "video", src: "projects/football-tracking/play2.mp4", loop: true, caption: "Play 2, same layout." },
      { type: "video", src: "projects/football-tracking/play3.mp4", loop: true, caption: "Play 3, same layout." },
      { type: "video", src: "projects/football-tracking/presentation.mp4", poster: "projects/football-tracking/presentation-poster.jpg", caption: "Final presentation recording" },
    ],
  },
  {
    id: "led-music-sync",
    category: "project",
    title: "LED Music Sync",
    org: "",
    role: "Individual project",
    location: "Johns Hopkins University",
    dates: "Fall 2026",
    tags: ["Analog Circuit Design", "Active & Passive Filters", "LTspice", "Breadboarding", "Oscilloscope"],
    cover: "projects/led-music-sync/cover.jpg",
    cardSummary: "An analog circuit that splits music into bass, mid, and treble bands and flashes LEDs for each.",
    summary:
      "Designed, simulated, and built an analog circuit that splits music from a microphone into bass, midrange, and treble bands and flashes a separate group of LEDs for each band.",
    sections: [
      {
        heading: "Contributions",
        bullets: [
          "Designed a five-stage circuit: electret microphone bias, a 15.6 Hz AC-coupling filter, three non-inverting op-amp amplifiers (gain 221, 46.9 dB), RC filters for bass (below 234 Hz), midrange (192 Hz to 2.67 kHz), and treble (above 2.26 kHz), and 2N3904 transistor LED drivers.",
          "Derived every component value from datasheets and first principles, then verified each stage and the full circuit in LTspice, with corner frequencies within 0.4% of calculated values.",
          "Built and tested the circuit stage by stage, measuring Bode plots with a function generator and oscilloscope and LED currents with a multimeter.",
          "Re-simulated part substitutions (OP484 to NE5532, parallel capacitors) before building, and debugged bench issues including split breadboard rails, supply current limiting, and probe attenuation.",
        ],
      },
      {
        heading: "Results",
        bullets: [
          "Measured frequency response matched the as-built simulation within about 1 dB in every passband.",
          "LED driver currents matched simulation within 1% (10.4 mA bass, 14.0 mA treble).",
          "Each LED group flashed with its own band of the music in a live test.",
        ],
      },
    ],
    toolkit: {"Equipment": ["Tektronix AFG3022B function generator", "Tektronix TDS2024 oscilloscope", "Agilent E3630A power supply", "Digital multimeter", "Breadboard"], "Components": ["Electret microphone", "NE5532 op-amps", "2N3904 BJTs", "RC filters", "LEDs"], "Software": ["LTspice", "Excel"], "Skills": ["Filter design", "Bode plot measurement", "Circuit debugging"]},
    media: [
      { type: "link", url: "projects/led-music-sync/report.pdf", label: "Report (PDF)" },
      { type: "heading", text: "Final Build" },
      { type: "image", src: "projects/led-music-sync/full-board.jpg", caption: "Microphone and coupling, amplifiers, filters, and LED drivers (left to right)" },
      { type: "image", src: "projects/led-music-sync/testing.jpg", caption: "Measuring a stage with oscilloscope probes" },
      { type: "heading", text: "Demo" },
      { type: "video", src: "projects/led-music-sync/final-demo.mp4", poster: "projects/led-music-sync/final-demo-poster.jpg", caption: "Final demo with music near the microphone" },
      { type: "video", src: "projects/led-music-sync/snap-test.mp4", poster: "projects/led-music-sync/snap-test-poster.jpg", caption: "Snap test: broadband sounds light more than one group" },
      { type: "heading", text: "Design and Verification", layout: "carousel" },
      { type: "image", src: "projects/led-music-sync/block-diagram.png", caption: "Block diagram" },
      { type: "image", src: "projects/led-music-sync/schematic.png", caption: "Complete circuit" },
      { type: "image", src: "projects/led-music-sync/sim-bode.png", caption: "LTspice Bode plot for each band" },
      { type: "image", src: "projects/led-music-sync/measured-bode.png", caption: "Measured versus expected gain for each band" },
    ],
  },
  {
    id: "dots-and-boxes",
    category: "project",
    title: "Dots and Boxes Finite State Machine",
    org: "",
    role: "Team of 4",
    location: "Johns Hopkins University",
    dates: "Spring 2026",
    tags: ["Digital Logic Design", "Finite State Machines", "Circuit Simulation", "Sequential Logic", "Breadboarding", "CAD"],
    cover: "projects/dots-and-boxes/cover.jpg",
    cardCover: "projects/dots-and-boxes/card.jpg",
    cardSummary: "A hardware Mealy machine that plays Dots and Boxes, with score logic and 7-segment displays.",
    summary:
      "Designed, simulated, and built a hardware Mealy machine that plays a 3×4 game of Dots and Boxes: a switch-and-LED game board, flip-flop score storage, an adder chain that totals each player's score, and BCD logic driving 7-segment score displays.",
    highlights: [
      "Designed, simulated, and wired the switch system: 31 switches and 6 four-input AND gates that detect completed squares and light edge and player LEDs on a CAD-designed display.",
      "Connected the switch system to the D flip-flop score storage, using each square's AND output as a one-time clock edge to record which player claimed it.",
      "Organized the board layout and reduced wiring clutter across the multi-breadboard build.",
    ],
    toolkit: {"Components": ["SN74HC21 4-input AND gates", "D flip-flops (74LS175)", "4-bit adders", "2:1 multiplexers", "7-segment displays and drivers", "Slide switches", "LEDs and resistors"], "Tools": ["Logic simulator", "CAD and 3D printing", "Breadboarding", "Digital multimeter"], "Concepts": ["Mealy state machines", "Sequential logic", "Binary to BCD conversion"]},
    media: [
      { type: "link", url: "projects/dots-and-boxes/report.pdf", label: "Report (PDF)" },
      { type: "heading", text: "Our Machine", layout: "carousel" },
      { type: "image", src: "projects/dots-and-boxes/machine-1.jpg", caption: "Final hardware: game board display, connector board, and scoring system" },
      { type: "image", src: "projects/dots-and-boxes/machine-2.jpg", caption: "The full machine" },
      { type: "image", src: "projects/dots-and-boxes/machine-3.jpg", caption: "A work in progress" },
      { type: "heading", text: "Simulation", note: "Full machine and component simulations built before the hardware.", layout: "carousel" },
      { type: "image", src: "projects/dots-and-boxes/sim-1.jpg", caption: "Full machine simulation" },
      { type: "image", src: "projects/dots-and-boxes/sim-2.jpg", caption: "4-bit adder" },
      { type: "image", src: "projects/dots-and-boxes/sim-3.jpg", caption: "7-segment driver" },
      { type: "image", src: "projects/dots-and-boxes/sim-4.jpg", caption: "Binary to BCD conversion" },
      { type: "image", src: "projects/dots-and-boxes/sim-5.jpg", caption: "LED display logic" },
      { type: "heading", text: "Video Demo" },
      { type: "video", src: "projects/dots-and-boxes/machine_working_vid.mp4", poster: "projects/dots-and-boxes/machine_working_vid-poster.jpg", caption: "Playing the game on the switch display" },
      { type: "video", src: "projects/dots-and-boxes/score_display.mp4", poster: "projects/dots-and-boxes/score_display-poster.jpg", caption: "Score display updating as squares are claimed" },
      { type: "heading", text: "Switch Display", layout: "carousel" },
      { type: "image", src: "projects/dots-and-boxes/switch-1.jpg", caption: "Connector board" },
      { type: "image", src: "projects/dots-and-boxes/switch-2.jpg", caption: "Numbering system of each edge, corresponding to the connector board" },
      { type: "image", src: "projects/dots-and-boxes/switch-3.jpg", caption: "Connection board to the switch display (caterpillar or firework?)" },
      { type: "image", src: "projects/dots-and-boxes/switch-4.jpg", caption: "Grounding of all LEDs and switches" },
      { type: "image", src: "projects/dots-and-boxes/switch-5.jpg", caption: "CAD display board. White LEDs are the edges; blue and red represent the squares. Rectangular holes are for the switches." },
      { type: "image", src: "projects/dots-and-boxes/switch-6.jpg", caption: "Testing of the LEDs" },
      { type: "image", src: "projects/dots-and-boxes/switch-7.jpg", caption: "Initial testing of the display system (4-input AND chips) before mounting onto the CAD" },
      { type: "image", src: "projects/dots-and-boxes/switch-8.jpg", caption: "Wiring behind the display (ground, power, data from switch, and resistor connection of all LEDs and switches)" },
      { type: "heading", text: "Scoring System", layout: "carousel" },
      { type: "image", src: "projects/dots-and-boxes/scoring-1.jpg", caption: "Scoring system (lower left: adders, lower right: flip-flops, top: score display)" },
      { type: "image", src: "projects/dots-and-boxes/scoring-2.jpg", caption: "Output of the switches to the D flip-flop player score storing system" },
      { type: "image", src: "projects/dots-and-boxes/scoring-3.jpg", caption: "Score display (one per player, max score is 12)" },
      { type: "image", src: "projects/dots-and-boxes/scoring-5.jpg", caption: "D flip-flops that store player turns, taking input from the switch system" },
      { type: "image", src: "projects/dots-and-boxes/scoring-4.jpg", caption: "Testing of adder logic" },
      { type: "image", src: "projects/dots-and-boxes/scoring-6.jpg", caption: "The switches (left) and the adders (right)" },
    ],
  },
  {
    id: "anthrodesign",
    category: "project",
    title: "Food and Recovery in the Hospital",
    org: "",
    role: "Team of 4",
    location: "Johns Hopkins University",
    dates: "Fall 2025",
    tags: ["Human-Centered Design", "Qualitative Research", "Interviewing", "Data Analysis"],
    cover: "projects/anthrodesign/cover.jpg",
    portfolio: { url: "https://jhu.digication.com/anthrodesign-1/about-me", label: "View the full team ePortfolio on Digication" },
    cardSummary: "Ethnographic design research on post-surgical patient nutrition at Johns Hopkins Hospital.",
    summary:
      "Conducted ethnographic design research at Johns Hopkins Hospital on post-surgical patient nutrition, focusing on patients with ME/CFS, to inform more equitable hospital meal distribution.",
    highlights: [
      "Collected and analyzed field notes, interviews, and photographs under informed consent.",
      "Produced an ethnographic video presentation on the role of food in patient recovery.",
    ],
    toolkit: {"Methods": ["Ethnographic fieldwork", "Interviews", "Field notes", "Photo documentation", "Informed consent"], "Tools": ["OneDrive", "Adobe Rush"]},
    media: [
      { type: "heading", text: "Presentation" },
      { type: "youtube", id: "8UrYrrcYUHM", caption: "Ethnographic video presentation" },
    ],
  },
  {
    id: "acm-olympics",
    category: "project",
    title: "CS OlympICS Website",
    org: "ACM at JHU",
    role: "Front-end Developer",
    location: "Baltimore, MD",
    dates: "Sep 2025 – Present",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    cover: "projects/acm-olympics/cover.jpg",
    cardSummary: "Website for JHU's annual CS field day, with registration and a live scoreboard.",
    summary: "Website for JHU OlympiCS, the CS department's annual field day, with registration, a live scoreboard, rules, and event history. Built with a team of seven.",
    highlights: [
      "Built the homepage, with its content stored in JSON so organizers can update it without changing code.",
      "Built the History page of past winners with a photo gallery component, plus an admin page and API route that let organizers edit the history.",
      "Collaborated through GitHub pull requests and code review.",
    ],
    toolkit: {"Software": ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL (Neon)", "NextAuth", "Vercel", "Git and GitHub"]},
    media: [
      { type: "link", url: "https://olympics.jhuacm.com/", label: "Live site" },
      { type: "link", url: "https://github.com/acmjhu/OlympiCS-Website", label: "Code" },
    ],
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
    toolkit: { "Software": ["..."], "Hardware": ["..."] },
    highlights: [
      "What you did, with a number if you have one.",
    ],
    media: [
      { type: "image", src: "projects/my-new-project/photo1.jpg", caption: "..." },
    ],
  },
  ─────────────────────────────────────────────────────────────── */
];
