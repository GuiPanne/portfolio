import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "portfolio",
    name: "Portfolio",
    description: "Ce portfolio — Next.js 14, Tailwind CSS, Framer Motion, sans dépendance UI externe.",
    richDescription:
      "Portfolio personnel construit avec Next.js 14 App Router, TypeScript, Tailwind CSS et Framer Motion. " +
      "Thème entièrement paramétrable via CSS custom properties avec quatre palettes de couleurs chaudes " +
      "(Sienne, Olive, Argile, Brume). Canvas animé interactif dans le Hero qui réagit au mouvement de " +
      "la souris. Développé en pilotant la génération de code par IA, avec revue et validation systématique du résultat. " + 
      "Cette expérience m'a permis d'évaluer concrètement les apports et les limites de ces outils en contexte réel.",
    category: "perso",
    language: "TypeScript",
    images: [],
    githubUrl: "https://github.com/GuiPanne/portfolio",
    tags: ["Next.js", "Framer Motion", "TypeScript", "Tailwind"],
  },
  {
    id: "boxstory",
    name: "Box Story",
    description: "Jeu de point-and-click narratif développé en C# WPF, sans framework de jeu, avec assets entièrement originaux.",
    richDescription:
      "Jeu d'une dizaine d'énigmes racontant l'histoire d'un artiste revenant dans la maison de ses parents après leur décès. L'ensemble des assets (sons, musiques, graphismes) ont été créés spécifiquement pour le projet ou adaptés à partir de ressources libres de droits. Les illustrations sont l'œuvre de Zoé Martin, qui a également contribué au développement.",
    category: "perso",
    language: "C#",
    images: ["/projects/box/enigme.png", "/projects/box/1.png"],
    githubUrl: "https://github.com/GuiPanne/PnC_BoxStory",
    tags: ["C#", "WPF", "Jeu", "Enigme", "Graphisme", "Musique"],
    collaborators: [
      { name: "Zoé Martin", githubUrl: "https://github.com/MartinZoe" },
    ],
  },
  {
    id: "jeu-sae",
    name: "The Graal Of IUT",
    description: "Jeu en pixel art de type roguelike réalisé en équipe de 3 en une semaine, en C# avec framework fourni par l'IUT.",
    richDescription:
      "Jeu en pixel art inspiré de The Binding of Isaac : le joueur progresse de salle en salle en éliminant les ennemis. Réalisé en une semaine en équipe de trois, c'est mon premier projet de développement de jeu vidéo en collaboration. Développé avec Mathis Vincent et Romain Zervo.",
    category: "iut",
    language: "C#",
    images: [],
    tags: ["C#", "Jeu", "Pixel Art"],
    collaborators: [
      { name: "Mathis Vincent", githubUrl: "https://github.com/MarcusIsLion" },
      { name: "Romain Zervo",   githubUrl: "https://github.com/romainZer" },
    ],
  },
  {
    id: "menu-sae",
    name: "Shakers",
    description: "Application web de commande de cocktails en temps réel, avec interface client et interface de gestion pour le personnel.",
    richDescription:
      "Application web développée en Angular (front) et C# ASP.NET (API back). L'interface client permet de parcourir la carte et de passer commande ; l'interface personnel permet de suivre et gérer les commandes en temps réel. Projet réalisé en équipe de cinq. ",
    category: "iut",
    language: "C#",
    images: [],
    tags: ["Angular", "Web", "C#", "Cocktail", "API"],
    collaborators: [
      { name: "Ahwa Dembele", githubUrl: "https://github.com/ahwadembele" },
      { name: "Tony Odde",   githubUrl: "https://github.com/Tony-Odde" },
      { name: "Malo Mouron",   githubUrl: "https://github.com/malomouron" },
      { name: "Leo Richard de Vesvrotte",   githubUrl: "https://github.com/Leo-Richard-de-Vesvrotte" },
    ],
  },
  {
    id: "api-cim",
    name: "Groupe Elabor - API Cim",
    description: "API REST centralisant l'accès aux données métier d'une application de gestion de cimetières.",
    richDescription:
      "API REST développée en C# (.NET) dans le cadre de mon alternance chez Groupe Elabor. Elle centralise l'accès aux données issues de plusieurs sources et simplifie l'intégration avec les autres composants de l'écosystème applicatif. Secret professionnel oblige, les détails d'architecture ne sont pas publiés.",
    category: "pro",
    language: "C#",
    images: [],
    tags: ["C#", "API", ],
  },
  {
    id: "qrcode-elabor",
    name: "Groupe Elabor - QrCode",
    description: "Outil interne de génération de QR codes avec système de redirection pour garantir la pérennité des liens.",
    richDescription:
      "Application développée en Python (Flask) et PHP, permettant de générer des QR codes pointant vers une URL de redirection interne plutôt que directement vers la cible. Ce système de redirection assure que les QR codes déjà imprimés restent valides même si l'URL de destination change.",
    category: "pro",
    language: "C#",
    images: [],
    tags: ["python", "php", "QR Code", 'Flask', 'API'],
  },
  {
    id: "ciad-analyse-image",
    name: "CIAD - Analyse de plan d'évacuation",
    description: "Outil de détection automatique des éléments d'un plan d'évacuation par analyse d'image (OpenCV, TensorFlow).",
    richDescription:
      "Outil développé en Python pour analyser automatiquement des images de plans d'évacuation et y détecter les éléments clés (salles, portes, issues de secours). Utilise OpenCV pour le traitement d'image et TensorFlow pour améliorer la précision de détection. Interface utilisateur réalisée avec Tkinter.",
    category: "pro",
    language: "Python",
    images: [],
    tags: ["Python", "OpenCV", "TensorFlow", "Tkinter"],
  },
  {
    id: "ciad-domotic",
    name: "CIAD - Mise en place de capteurs IoT",
    description: "Pipeline de collecte et d'analyse de données issues de capteurs IoT via MQTT et Docker.",
    richDescription:
      "Mise en place d'un pipeline de collecte de données provenant d'un réseau de capteurs IoT, en utilisant le protocole MQTT pour la communication et Docker pour le déploiement des services. Le tout fonctionne dans un réseau isolé et restreint.",
    category: "pro",
    language: "Python",
    images: [],
    tags: ["Python", "Docker", "MQTT"],
  },
];
