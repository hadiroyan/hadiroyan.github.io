// Set to "https://hadrolabs.id" once that site is live. Projects with a slug then link to their page there.
export const hadrolabsUrl = "";

export const retailhub = {
  title: "RetailHub",
  slug: "retailhub",
  description:
    "A platform for running several stores from one system. Each store has its own products, staff, suppliers and orders, and what a person can do depends on their role in that store.",
  tags: ["Java", "Quarkus", "PostgreSQL", "Vue.js"],
  githubUrl: "https://github.com/hadiroyan/retailhub",
  screenshot: {
    src: "/images/projects/retailhub-explore.webp",
    alt: "RetailHub's Explore products page with three watches, their prices and Add buttons",
    caption: "Customers browse products from every store.",
  },
};

export const projects = [
  {
    title: "Planet Explorer",
    slug: "planet-explorer",
    description:
      "A Flutter app for browsing the eight planets, with key facts for each one.",
    tags: ["Flutter", "Dart", "BLoC"],
    githubUrl: "https://github.com/hadiroyan/planet_explorer_app",
  },
  {
    title: "Spring Vue Auth Demo",
    slug: "spring-vue-auth",
    description:
      "Login for a Spring Boot and Vue.js app, by email or Google account.",
    tags: ["Spring Boot", "Vue.js", "PostgreSQL", "OAuth2"],
    githubUrl: "https://github.com/hadiroyan/spring-vue-auth-demo",
  },
  {
    title: "Warung Pintar",
    slug: "warung-pintar",
    description:
      "An Android stock app for small shops that reads expiry dates with the camera.",
    tags: ["Android", "Kotlin", "CameraX", "Retrofit"],
    githubUrl: "https://github.com/hadiroyan/warung-pintar",
  },
  {
    title: "Story App",
    description:
      "An Android app for sharing photo stories and seeing where they were posted.",
    tags: ["Android", "Kotlin", "Paging 3", "Google Maps"],
    githubUrl: "https://github.com/hadiroyan/story-app-android",
  },
  {
    title: "School Management API",
    description:
      "A REST API for students and courses, linked many-to-many in MySQL.",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL"],
    githubUrl: "https://github.com/hadiroyan/spring-boot-rest-api-mysql",
  },
  // {
  //   title: "Open Music API",
  //   description:
  //     "Full-featured music backend utilizing message queuing for enhanced latency performance",
  //   tags: ["Node.js", "PostgreSQL", "REDIS", "RabbitMQ"],
  //   githubUrl: "https://github.com/hadiroyan/openmusic-api-back-end",
  // },
];
