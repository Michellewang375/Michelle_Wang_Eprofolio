// ─────────────────────────────────────────────────────────────
//  SITE INFO — your name, intro, links, publications.
//  Edit the text between the quotes. Keep the commas.
// ─────────────────────────────────────────────────────────────
window.SITE = {
  name: "Michelle Wang",
  tagline: "Computer Science & Electrical Engineering at Johns Hopkins",
  intro:
    "I am an undergraduate in Computer Science and Electrical Engineering at Johns Hopkins University, with research interests in surgical robotics, robotic manipulation, and AI. " +
    "As a research assistant in the LCSR ARCADE Lab under Prof. Mathias Unberath, I work on vision-based 3D scene reconstruction for endoscopic sinus surgery and on a brain-computer interface that combines EEG and gaze to control a da Vinci surgical robot. " +
    "As a robotics intern at Certis, I deployed and benchmarked a vision-language-action model on a dual-arm robot and built a world-model pipeline that predicts how a scene will move. " +
    "Previously, at TCL Research America, I co-authored an ICNC 2025 paper on arbitrary-size text-to-video generation, and I have published independent research on deep-learning pain detection and noise in quantum Monte Carlo tree search.",
  photo: "assets/img/headshot.jpg", // optional — delete the file path ("") to hide

  links: [
    { label: "School Email", url: "mailto:mwang216@jh.edu" },
    { label: "Personal Email", url: "mailto:michellewang375@gmail.com" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/michelle-wang-7769b6353/" },
    { label: "GitHub", url: "https://github.com/Michellewang375" },
    { label: "Resume", url: "files/resume.pdf" },
  ],

  interests: ["Surgical Robotics", "Robotic Manipulation", "Artificial Intelligence"],

  // Your name is bolded automatically wherever "M. Wang" appears.
  awards: [
    { title: "United States Presidential Scholars Program", detail: "California candidate (2025)" },
    { title: "Monterey Science Fair", detail: "Special IEEE award (2024), 2nd place in physics and astronomy (2024), US Air Force Award (2024), special IEEE award (2023)" },
  ],

  publications: [
    {
      authors: "U. Demir, C. Chen, A. Zhao, N. Wang, M. Wang, D. Li",
      title: "Rethinking video generation: Overcoming the limits of pretrained models",
      venue: "Proc. Int. Conf. Computing, Networking and Communications (ICNC), Honolulu, HI, 2025, pp. 617–621",
      pdf: "files/rethinking-video-generation-paper.pdf", // e.g. "files/rethinking-video-generation.pdf"
      link: "",
    },
    {
      authors: "M. Wang",
      title: "Experimentation of noise on quantum Monte Carlo tree search",
      venue: "Journal of Biomedical Data Science, vol. 4, no. 2, pp. 39–50, 2024",
      pdf: "files/quantum-mcts-paper.pdf",
      link: "",
    },
    {
      authors: "M. Wang",
      title: "Categorizing pain intensity through facial recognition using deep learning",
      venue: "Proc. 3rd Int. Signal Processing, Communications and Engineering Management Conf., Montreal, QC, 2023, pp. 484–490",
      pdf: "files/pain-intensity-paper.pdf",
      link: "",
    },
  ],
};
