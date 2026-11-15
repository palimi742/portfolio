export const projects = [
  {
    id: "grocery-pos",
    island: "Loguetown",
    title: "Grocery Store POS",
    category: "DATABASE APPLICATION · NOV 2026",
    description:
      "A team-built grocery store point-of-sale system with a React frontend, an Express API, and a MySQL database.",
    tags: ["React", "Node.js", "Express", "MySQL"],
    detail:
      "The project pairs a relational grocery-store schema and seed data with an API and a browser interface for store operations.",
    repository: "https://github.com/palimi742/database-team-7",
    x: "24%",
    y: "24%",
    position: { x: "28%", y: "19%" },
    label: "Explore Loguetown: Grocery Store POS",
    shortTitle: "Grocery Store POS",
  },
  {
    id: "cinema",
    island: "Water Seven",
    title: "Movie discovery & favorites",
    category: "WEB APPLICATION · OCT 2026",
    description:
      "Movie search and popular titles powered by TMDB, with favorites that stay saved between visits.",
    tags: ["React", "JavaScript", "React Router", "TMDB API"],
    detail:
      "Reusable components handle loading and error states. React Context manages favorites, local storage preserves them, and React Router connects search and favorites views.",
    x: "14%",
    y: "47%",
    bearing: -45,
    position: {
      x: "20%",
      y: "42%",
    },
    label: "Explore Water Seven: Movie discovery",
    shortTitle: "Movie discovery",
  },
  {
    id: "vision",
    island: "Ohara",
    title: "Making sense of pixels",
    category: "COMPUTER VISION · FEB 2026",
    description:
      "A computer vision and compression framework built from the fundamentals. Identify structural regions, find their centers, and reduce binary image data by up to 80%.",
    tags: ["Python", "Otsu’s thresholding", "Run-length encoding"],
    detail:
      "Implemented Otsu’s thresholding from scratch, manual blob coloring to isolate and filter regions and calculate centroids, plus a run-length encoder and decoder.",
    x: "32%",
    y: "77%",
    bearing: 135,
    position: {
      x: "40%",
      y: "73%",
    },
    label: "Explore Ohara: Computer vision",
    shortTitle: "Computer vision",
  },
  {
    id: "signal",
    island: "Skypiea",
    title: "From noise to color",
    category: "IMAGE PROCESSING · APR 2026",
    description:
      "A signal-processing engine for periodic noise removal, grayscale-to-color mapping, and green-screen background replacement.",
    tags: ["Python", "2D DFT", "Chroma keying"],
    detail:
      "Manual forward and inverse 2D Fourier transforms, custom band-reject filters, intensity slicing, sine-based color mapping, and Euclidean pixel-distance thresholds.",
    x: "75%",
    y: "74%",
    bearing: 65,
    position: {
      x: "80%",
      y: "67%",
    },
    label: "Explore Skypiea: Signal processing",
    shortTitle: "Signal processing",
  },
  {
    id: "bookmarks",
    island: "Sabaody",
    title: "A home for saved links",
    category: "BROWSER EXTENSION · JUN 2026",
    description:
      "A bookmarking extension with persistent URL storage and a live list that stays synchronized through Firebase database listeners.",
    tags: ["JavaScript", "Firebase", "HTML / CSS"],
    detail:
      "Save URLs, open bookmarks, and clear entries through a simple interface backed by Firebase Realtime Database.",
    x: "79%",
    y: "32%",
    bearing: 30,
    position: {
      x: "72%",
      y: "28%",
    },
    label: "Explore Sabaody: Browser extension",
    shortTitle: "Browser extension",
  },
  {
    id: "pirates",
    island: "Wano",
    title: "Pirates vs. Marines",
    category: "GAME DEVELOPMENT · APR 2024",
    description:
      "A C++ game with character training, combat progression, and player stats that can be saved and loaded.",
    tags: ["C++", "Object-oriented design"],
    detail:
      "Polymorphism, inheritance, and classes drive character interactions and gameplay. File-based persistence preserves player progress.",
    x: "50%",
    y: "48%",
    bearing: -10,
    position: {
      x: "50%",
      y: "44%",
    },
    label: "Explore Wano: C++ game",
    shortTitle: "C++ game",
  },
];
