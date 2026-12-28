export const categories = [
  "Security & Networking",
  "Full-Stack",
  "Systems & Back-End",
  "Work in Progress",
];

export const projects = [
  {
    name: "WPA2 Handshake Cracking Lab",
    category: "Security & Networking",
    description:
      "End-to-end WPA2-PSK attack on an authorized lab network: captured the 4-way handshake with bettercap, converted it with hcxtools, and cracked it offline in hashcat. Tuning hashcat from one thread to all 8 cores cut the crack from 2+ hours to about 10 minutes.",
    tech: ["bettercap", "hcxtools", "hashcat", "Kali Linux"],
    url: "https://github.com/AriusXX/wifi-security-lab",
  },
  {
    name: "Web Authentication Exploits",
    category: "Security & Networking",
    description:
      "Python scripts that break weak web auth: a timing side-channel that ranks likely usernames, an automated credential brute-forcer, and a blind SQL injection that extracts an admin password one character at a time via a binary search over response delays. Written and run against authorized coursework targets.",
    tech: ["Python", "requests", "SQL injection", "timing attacks"],
    url: "https://github.com/AriusXX/CS495-programs",
  },
  {
    name: "Multithreaded TCP File Server",
    category: "Security & Networking",
    description:
      "A sockets-based file-transfer server and client in C. The server spawns a detached thread per request to handle get, put, and dir concurrently, with a mutex-guarded connection counter and a live admin console.",
    tech: ["C", "POSIX sockets", "pthreads", "mutexes"],
    url: "https://github.com/AriusXX/CS333-Programs/tree/main/rockem_br25",
  },
  {
    name: "CineScout",
    category: "Full-Stack",
    description:
      "A conversational movie-discovery app driven by a Google Gemini agent that chains custom TMDB tools to search, filter, and recommend films. Containerized and deployed to Google Cloud Run, with every API key kept in Secret Manager instead of the code or image.",
    tech: ["Python", "Flask", "Gemini", "Docker", "Google Cloud Run"],
    url: "https://github.com/AriusXX/cinescout",
  },
  {
    name: "Connect4-Online",
    category: "Full-Stack",
    description:
      "A real-time two-player Connect 4 site: players create a room, share a six-character code, and play live in the browser. Full win and draw detection, rematches, in-game chat, and a live leaderboard. Built with Danner Snow.",
    tech: ["Node.js", "Express", "Socket.IO"],
    url: "https://github.com/AriusXX/Connect4-Online",
  },
  {
    name: "Multithreaded Password Hash Cracker",
    category: "Systems & Back-End",
    description:
      "A dictionary-attack hash cracker in C that detects the hash type (DES, MD5, SHA-256/512, bcrypt, yescrypt and more), extracts each salt, and splits the work across up to 24 threads with a shared work queue. Reports per-thread and total timing.",
    tech: ["C", "pthreads", "crypt", "hashing"],
    url: "https://github.com/AriusXX/CS333-Programs/tree/main/thread_hash_br25",
  },
  {
    name: "Archive Utility with Integrity Checks",
    category: "Systems & Back-End",
    description:
      "A Unix-style archiver in C that creates, lists, extracts, and validates its own archive format. Each member carries MD4 checksums over its header and data, so a tampered archive is caught on validation. Preserves permissions, timestamps, and ownership.",
    tech: ["C", "file I/O", "MD4", "Unix metadata"],
    url: "https://github.com/AriusXX/CS333-Programs/tree/main/arvik_br25",
  },
  {
    name: "Rapland Trivia Board Game",
    category: "Systems & Back-End",
    description:
      "An object-oriented C++ board game built on a custom templated doubly linked list. Uses an inheritance hierarchy of player types with different movement and trivia difficulty, plus operator overloading throughout the base class.",
    tech: ["C++", "templates", "inheritance", "operator overloading"],
    url: "https://github.com/AriusXX/CS302-programs/tree/main/cs302-001-program2",
  },
  {
    name: "Shamrock Race Simulation",
    category: "Systems & Back-End",
    description:
      "A C++ race simulator organized around a binary search tree of contestants. Uses an abstract base class with polymorphic race types, RTTI, and smart pointers (unique_ptr for nodes, shared_ptr for contestants) for automatic memory management.",
    tech: ["C++", "BST", "polymorphism", "smart pointers", "RTTI"],
    url: "https://github.com/AriusXX/CS302-programs/tree/main/cs302-001-program3",
  },
  {
    name: "Open-World RPG",
    category: "Work in Progress",
    description:
      "A 2D open-world RPG engine in C++ with SFML, built from scratch to practice object-oriented design: entity and component classes, game states, animation, hitboxes, a tile map loaded from text, and a moving camera.",
    tech: ["C++", "SFML", "OOP", "game states"],
    url: "https://github.com/AriusXX/open_world_rpg_cpp",
  },
];
