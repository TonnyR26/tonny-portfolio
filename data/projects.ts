type ProjectLink = {
  type: "mobile" | "web"
  url: string
  label: string
}

type Project = {
  title: string
  description: string
  stack: string[]
  icon: string
  links?: ProjectLink[]
}

export const projects: Project[] = [
  {
    title: "Explore Ranomafana – Site Web Touristique",
    description:
      "Conception et développement d'un site web vitrine dédié à la promotion touristique de Ranomafana et Ifanadiana. Le site présente les destinations, la biodiversité, les expériences touristiques et les informations utiles aux visiteurs. Intégration d'un accès direct au téléchargement de l'application mobile Explore Ranomafana au format APK. Développement avec Spring Boot et Thymeleaf, gestion du projet avec Gradle et conteneurisation avec Docker pour faciliter la construction et le déploiement sur Render. Le site propose une interface responsive et une expérience utilisateur orientée vers la découverte de la région.",
    stack: [
      "Java",
      "Spring Boot",
      "Thymeleaf",
      "Gradle",
      "HTML",
      "CSS",
      "JavaScript",
      "Docker",
      "Render",
      "Responsive Design",
    ],
    icon: "🌍",
    links: [
      {
        type: "web" as const,
        url: "https://ranomafana-guide-app.onrender.com/#application",
        label: "Visiter le site",
      },
    ],
  },
  {
    title: "Explore Ranomafana Ifanadiana",
    description:
      "Développement d'une application mobile dédiée à la découverte touristique de Ranomafana et Ifanadiana. L'application permet de consulter les hébergements, restaurants, piscines, sites touristiques et lieux à découvrir, avec intégration de cartes interactives et de Google Maps. Elle propose également la consultation de la météo en temps réel, des actualités et événements locaux ainsi qu'une présentation de la région. L'application est conçue avec une approche moderne et orientée expérience utilisateur, avec une architecture permettant notamment la gestion de données locales et le fonctionnement hors ligne de certaines fonctionnalités.",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "SQLite",
      "Leaflet",
      "Open-Meteo",
      "Google Maps",
      "UI/UX",
    ],
    icon: "🌿",
    links: [
      {
        type: "mobile" as const,
        url: "https://lemurcoffeehotel.com/downloads/Explore%20ranomafana.apk",
        label: "Voir l'application",
      },
    ],
  },

  {
    title: "Lemur Coffee Stay",
    description:
      "Développement d'une application mobile Android pour Lemur Coffee Hotel à Ranomafana. L'application permet aux utilisateurs de découvrir les différents types de chambres avec leurs photos et informations, de consulter les tarifs, de renseigner les détails de leur séjour et d'effectuer une réservation. Les réservations sont conservées localement et accessibles depuis une interface dédiée « My Reservations ». Intégration d'une fonctionnalité permettant d'ouvrir l'application e-mail du téléphone avec les informations de réservation préremplies afin de les envoyer directement à l'hôtel.",
    stack: [
      "Flutter",
      "Dart",
      "Android",
      "SharedPreferences",
      "Email",
      "UI/UX",
    ],
    icon: "🏨",
    links: [
      {
        type: "mobile" as const,
        url: "https://lemurcoffeehotel.com/downloads/Lemur%20coffee%20stay.apk",
        label: "Voir l'application",
      },
      {
        type: "web",
        url: "https://lemurcoffeehotel.com/",
        label: "Voir le site web",
      },
    ],
  },

  {
    title: "Employee Rewards (Module Odoo)",
    description:
      "Développement d'un module Odoo complet pour la gestion des récompenses des employés. Fonctionnalités clés : création, modification et suivi des récompenses (bonus, reconnaissance, points), workflow complet avec états Brouillon → Confirmée → Approuvée → Attribuée → Annulée, calcul automatique du nombre de récompenses par employé, génération de rapports PDF multi-record via QWeb, support pour l’impression ZPL pour étiquettes, validation des doublons par date, intégration de vues form et list modernes, et actions de reporting directement depuis la sélection (checkbox) dans la vue list. Le module est entièrement compatible avec Odoo 19 et utilise mail.thread et mail.activity.mixin pour le suivi et les notifications.",
    stack: ["Python", "Odoo 19", "QWeb", "ZPL", "PostgreSQL", "ORM"],
    icon: "🏆",
  },

  {
    title: "Lemur Coffee Hotel Ranomafana",
    description:
      "Création d'un site web complet pour Lemur Coffee Hotel à Ranomafana en utilisant WordPress, avec intégration responsive, présentation des chambres et optimisation SEO.",
    stack: ["WordPress", "HTML", "CSS", "JS"],
    icon: "🌐",
    links: [
      {
        type: "web" as const,
        url: "https://lemurcoffeehotel.com/",
        label: "Visiter le site",
      },
    ],
  },

  {
    title: "InfrasWorkflow (Module Dolibarr)",
    description:
      "Développement d'un module avancé pour Dolibarr : automatisation des acomptes monétaires et association aux factures finales. Gestion centralisée des extrafields (création, duplication, modification, suppression), mode poubelle et compatibilité Dolibarr 20 et plus.",
    stack: ["PHP", "Dolibarr", "ERP"],
    icon: "⚙️",
  },

  {
    title: "InfrassecureIBAN",
    description:
      "Développement d'une solution pour sécuriser la modification des IBAN dans Dolibarr et protéger les flux financiers.",
    stack: ["PHP", "Dolibarr", "Sécurité"],
    icon: "🔒",
  },

  {
    title: "InfraS2Bridge (Module Dolibarr)",
    description:
      "Développement d’un module Dolibarr permettant l’intégration de Bridge pour le paiement : génération de liens de paiement, synchronisation des statuts (payé, en attente, échoué), association automatique aux factures et tiers, traçabilité des transactions et compatibilité Dolibarr 20+.",
    stack: ["PHP", "Dolibarr", "Bridge API", "ERP", "Paiement"],
    icon: "💳",
  },

  {
    title: "Tempo ERP & CRM",
    description:
      "Participation à la création d'un ERP et CRM intégrés basés sur Python et Django, pour la gestion complète des processus métiers.",
    stack: ["Python", "Django", "ERP", "CRM"],
    icon: "📊",
  },

  {
    title: "Application Mobile Recettes",
    description:
      "Lead développeur sur un projet mobile permettant de partager des recettes et de connecter vendeurs et clients, utilisant Ionic, ASP.NET et Angular.",
    stack: ["Ionic", "Angular", "C#", "Mobile"],
    icon: "📱",
  },

  {
    title: "Application Mobile Réservation Bateau",
    description:
      "Lead développeur sur une application mobile de réservation de voyages en bateau, développée avec React Native et Django.",
    stack: ["React Native", "Django", "Mobile"],
    icon: "⛴️",
  },

  {
    title: "Sites Pompes Funèbres France",
    description:
      "Intégration et développement sur WordPress pour plusieurs sites de pompes funèbres en France, avec design responsive et optimisation SEO.",
    stack: ["WordPress", "HTML", "CSS", "JS"],
    icon: "🪦",
  },
];
