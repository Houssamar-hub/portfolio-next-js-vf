import { Project } from '../types/Project';

export const projects: Project[] = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "Plateforme e-commerce complète avec panier, paiement et dashboard admin",
    longDescription: "Une solution e-commerce robuste développée avec Next.js, Stripe pour les paiements, et MongoDB pour la base de données. Inclut un système de gestion des stocks, des avis clients, et un tableau de bord admin pour la gestion des commandes et produits.",
    image: "/images/project1.jpg",
    technologies: ["Next.js", "TypeScript", "TailwindCSS", "Stripe", "MongoDB", "Redux Toolkit"],
    githubUrl: "https://github.com/jeandupont/ecommerce-platform",
    liveUrl: "https://ecommerce-demo.com",
    category: "fullstack",
    features: [
      "Authentification JWT",
      "Paiement Stripe intégré",
      "Dashboard admin",
      "Gestion des stocks en temps réel",
      "Système de recherche avancé"
    ],
    year: 2024
  },
  {
    id: 2,
    title: "TaskFlow - Gestion de projets",
    description: "Application de gestion de tâches et projets en équipe",
    longDescription: "TaskFlow est une application complète de gestion de projets inspirée de Trello et Asana. Elle permet aux équipes de collaborer efficacement avec des tableaux Kanban, des assignations de tâches, et un système de notifications en temps réel.",
    image: "/images/project2.jpg",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Socket.io", "TailwindCSS"],
    githubUrl: "https://github.com/jeandupont/taskflow",
    liveUrl: "https://taskflow-demo.com",
    category: "fullstack",
    features: [
      "Tableaux Kanban drag & drop",
      "Notifications en temps réel",
      "Gestion d'équipe",
      "Calendrier intégré",
      "Rapports et analytics"
    ],
    year: 2023
  },
  {
    id: 3,
    title: "WeatherApp",
    description: "Application météo avec prévisions et cartes interactives",
    longDescription: "Application météo moderne utilisant l'API OpenWeatherMap. Affiche les prévisions actuelles, sur 7 jours, et inclut des cartes météo interactives avec Leaflet.",
    image: "/images/project3.jpg",
    technologies: ["React", "TypeScript", "Vite", "OpenWeatherMap API", "Leaflet"],
    githubUrl: "https://github.com/jeandupont/weatherapp",
    liveUrl: "https://weatherapp-demo.com",
    category: "web",
    features: [
      "Recherche par ville",
      "Prévisions 7 jours",
      "Cartes météo interactives",
      "Mode sombre/clair",
      "Favoris"
    ],
    year: 2024
  },
  {
    id: 4,
    title: "Blog API",
    description: "API RESTful pour plateforme de blogging",
    longDescription: "API RESTful complète pour une plateforme de blogging avec authentification, gestion d'articles, commentaires et catégories. Documentation Swagger incluse.",
    image: "/images/project4.jpg",
    technologies: ["Node.js", "Express", "MongoDB", "JWT", "Swagger", "Jest"],
    githubUrl: "https://github.com/jeandupont/blog-api",
    category: "backend",
    features: [
      "Authentification JWT",
      "CRUD articles et commentaires",
      "Filtres et pagination",
      "Documentation Swagger",
      "Tests unitaires et d'intégration"
    ],
    year: 2023
  },
  {
    id: 5,
    title: "Portfolio Admin Dashboard",
    description: "Dashboard admin pour gestion de portfolio",
    longDescription: "Dashboard d'administration complet pour gérer les projets, compétences et messages de contact d'un portfolio.",
    image: "/images/project5.jpg",
    technologies: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "NextAuth.js"],
    githubUrl: "https://github.com/jeandupont/portfolio-admin",
    category: "fullstack",
    year: 2024
  },
  {
    id: 6,
    title: "Mobile Chat App",
    description: "Application de chat en temps réel",
    longDescription: "Application mobile de chat en temps réel développée avec React Native et Socket.io.",
    image: "/images/project6.jpg",
    technologies: ["React Native", "Socket.io", "Node.js", "MongoDB", "Expo"],
    githubUrl: "https://github.com/jeandupont/mobile-chat",
    category: "mobile",
    features: [
      "Messages en temps réel",
      "Chats privés et groupes",
      "Partage d'images",
      "Statut en ligne",
      "Notifications push"
    ],
    year: 2023
  }
];