export const retailhub = {
  title: "RetailHub",
  description:
    "A platform for running several stores from one system. Each store has its own products, staff, suppliers and orders, and what a person can do depends on their role in that store.",
  points: [
    "Orders go from pending to processing, shipped and delivered, and can only be cancelled before shipping.",
    "Sending the same checkout twice returns the first order instead of creating another.",
    "Six roles, from customer to super admin, control access.",
  ],
  tags: ["Java", "Quarkus", "PostgreSQL", "Vue.js"],
  githubUrl: "https://github.com/hadiroyan/retailhub",
  screenshots: [
    {
      src: "/images/projects/retailhub-customer.webp",
      alt: "Customer's My Orders page in RetailHub with one shipped watch order",
      caption: "The customer follows the order.",
    },
    {
      src: "/images/projects/retailhub-store.webp",
      alt: "Store's Orders page in RetailHub listing the same shipped order, one in processing and one pending",
      caption: "The store receives and processes the same order.",
    },
  ],
};

export const planetExplorer = {
  title: "Planet Explorer",
  description:
    "A Flutter app for browsing the eight planets, with key facts for each one. It separates data, business rules and screens using Clean Architecture, with BLoC for state.",
  tags: ["Flutter", "Dart", "BLoC"],
  githubUrl: "https://github.com/hadiroyan/planet_explorer_app",
  images: [
    {
      src: "/images/projects/planet-explorer-home.webp",
      alt: "Planet Explorer home screen with cards for Mercury, Venus, Earth and Mars",
    },
    {
      src: "/images/projects/planet-explorer-detail.webp",
      alt: "Planet Explorer detail screen showing Earth and a short description",
    },
  ],
};

export const projects = [
  {
    title: "Spring Vue Auth Demo",
    description:
      "Login for a Spring Boot and Vue.js app, by email or Google account.",
    tags: ["Spring Boot", "Vue.js", "PostgreSQL", "OAuth2"],
    steps: [
      "Log in by email or Google",
      "Server sets access and refresh tokens in HttpOnly cookies",
      "Refresh token gets a new access token",
      "Logging out deletes the refresh token",
    ],
    githubUrl: "https://github.com/hadiroyan/spring-vue-auth-demo",
  },
  {
    title: "Warung Pintar",
    description:
      "An Android stock app for small shops that reads expiry dates with the camera.",
    tags: ["Android", "Kotlin", "CameraX", "Retrofit"],
    steps: [
      "Photograph the expiry date",
      "OCR service reads the date",
      "Check the result and save the product",
    ],
    githubUrl: "https://github.com/hadiroyan/warung-pintar",
  },
  {
    title: "Story App",
    description:
      "An Android app for sharing photo stories and seeing where they were posted.",
    tags: ["Android", "Kotlin", "Paging 3", "Google Maps"],
    steps: [
      "Log in",
      "Scroll stories, loaded page by page",
      "Post a photo story",
      "Open the map of stories",
    ],
    githubUrl: "https://github.com/hadiroyan/story-app-android",
  },
  {
    title: "School Management API",
    description:
      "A REST API for students and courses, linked many-to-many in MySQL.",
    tags: ["Java", "Spring Boot", "Spring Data JPA", "MySQL"],
    steps: ["Create a student", "Create a course", "Add the course to the student"],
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
