
export const projectsData = [
  {
    id: 1,
    title: "Baleen Engine",
    description:
      "A peer-to-peer Docker image distribution engine that synchronizes container images directly between machines on a local network without relying on a central registry. Implements OCI-layer synchronization, secure peer communication, and transfer management.",
    techStack: [
      "Go",
      "React",
      "TypeScript",
      "Docker",
      "Buildx",
      "bbolt",
      "Zeroconf",
      "TLS 1.3",
      "TCP",
    ],
    githubLink: "https://github.com/BGYKanishka/baleen-engine",
    auxLink: {
      url: "https://hub.docker.com/r/yehankanishka/baleen-engine",
      label: "Docker Hub",
    },
    featured: true,
    status: "Completed",
    type: "systems",
    highlights: [
      "OCI-layer delta synchronization",
      "Zero-config mDNS peer discovery",
      "Multi-architecture Docker builds",
      "Pause, resume & bandwidth throttling",
    ],
  },

  {
    id: 2,
    title: "Bookfair Stall Reservation System",
    description:
      "A full-stack stall reservation platform for the Colombo International Bookfair at BMICH. Supports reservation workflows, role-based access, and QR-based attendee verification, with an AWS deployment designed for availability and automated delivery.",
    techStack: [
      "Java",
      "Spring Boot",
      "React",
      "PostgreSQL",
      "AWS",
      "Terraform",
      "Docker",
      "GitHub Actions",
      "ZXing",
    ],
    githubLink: "https://github.com/BGYKanishka/architecture_project",
    auxLink: {
      url: "https://bookfair.larmora.com/",
      label: "Live Demo",
    },
    featured: true,
    status: "Completed",
    type: "fullstack",
    highlights: [
      "Cognito OAuth2",
      "Multi-AZ AWS infrastructure",
      "Terraform infrastructure as code",
      "Zero-SSH CI/CD using ECR & SSM",
    ],
  },

  {
    id: 3,
    title: "UOK Connect",
    description:
      "A student project portal for the University of Kelaniya, designed to simplify project submissions, reservations, and academic collaboration. Includes secure authentication, role-based access, and validated file uploads.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "Asgardeo OAuth",
      "Zustand",
      "Cloudinary",
    ],
    githubLink: "https://github.com/BGYKanishka/Student_Project_Portal",
    auxLink: {
      url: "https://student-project-portal-mu6m.vercel.app/",
      label: "Live Demo",
    },
    featured: true,
    status: "Completed",
    type: "fullstack",
    highlights: [
      "OIDC authentication with PKCE & JWKS",
      "CSP, rate limiting & file validation",
      "PostgreSQL schema optimization",
      "Asynchronous event-driven notifications",
    ],
  },

  {
    id: 4,
    title: "Butler",
    description:
      "An on-device multimodal AI meeting assistant for macOS that combines speech transcription, screen analysis, and contextual question answering. Uses locally running AI models to keep meeting data on the user's machine.",
    techStack: [
      "Swift",
      "C++",
      "SwiftUI",
      "AVFoundation",
      "ScreenCaptureKit",
      "Metal",
      "whisper.cpp",
      "llama.cpp",
      "SQLite",
    ],
    githubLink: "https://github.com/BGYKanishka/butler",
    auxLink: {
      url: "https://github.com/BGYKanishka/butler/releases/download/v1.0.1/Butler.dmg",
      label: "Download .dmg",
    },
    featured: true,
    status: "Completed",
    type: "ai",
    highlights: [
      "VAD + Whisper ASR",
      "Qwen2.5-VL-7B vision integration",
      "Local RAG with SQLite FTS5",
      "Automatic screen-sharing protection",
    ],
  },

  {
    id: 5,
    title: "TeaRoutePay",
    description:
      "A distributed microservices platform for managing regional tea transportation and farmer payments. Handles leaf collection records, weight tracking, deduction calculations, and monthly payment processing, with low-connectivity rural environments in mind.",
    techStack: [
      "Microservices",
      "Distributed Systems",
      "Backend Architecture",
      "REST API",
      "Docker",
    ],
    githubLink:
      "https://github.com/seng31242-tea-route-pay-2026/tea-collection-payment-system",
    auxLink: null,
    featured: true,
    status: "Ongoing",
    type: "distributed",
    highlights: [
      "Event-driven payment processing",
      "Automated deduction calculations",
      "Low-connectivity environment support",
      "Isolated databases per service",
    ],
  },

  {
    id: 6,
    title: "YehanOS",
    description:
      "A minimal x86 operating system built from scratch to explore computer architecture, boot processes, and low-level hardware interaction. Includes a custom bootloader, kernel core, basic I/O functionality, and QEMU-based emulation.",
    techStack: [
      "Assembly (NASM)",
      "C",
      "QEMU",
      "FAT12",
      "x86 Architecture",
      "WSL",
    ],
    githubLink: "https://github.com/BGYKanishka/YehanOS",
    auxLink: null,
    featured: false,
    status: "Completed",
    type: "systems",
    highlights: [
      "Custom 512-byte bootloader",
      "Bare-metal kernel in C & Assembly",
      "Low-level hardware interaction",
      "QEMU x86 emulation",
    ],
  },
];
