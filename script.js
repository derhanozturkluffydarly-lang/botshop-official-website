const translations = {
  en: {
    navFeatures: "Features",
    navCommunity: "Community",
    navYoutube: "YouTube ↗",
    addBot: "Add to Discord",
    eyebrow: "YOUR COMMUNITY, UPGRADED",
    heroTitle: 'One bot.<br><span>Your whole</span><br>community.',
    heroDescription: "Make your Discord more fun, rewarding, and organized with the tools your community actually wants.",
    exploreFeatures: "Explore features",
    builtFor: "Built for your server",
    englishFrench: "Available in English & French",
    liveGiveaway: "LIVE GIVEAWAY",
    giftCardDrop: "Gift card drop",
    yourBalance: "YOUR BALANCE",
    supportTicket: "SUPPORT TICKET",
    ticketResolved: "Ready when you are",
    builtForEvery: "MADE FOR EVERY KIND OF SERVER",
    scrollToExplore: "SCROLL TO EXPLORE",
    allInOne: "ALL THE GOOD STUFF, ALL IN ONE PLACE",
    economy: "Economy",
    giveaways: "Giveaways",
    support: "Support",
    music: "Music",
    community: "Community",
    featuresEyebrow: "WHAT BOTSHOP CAN DO",
    featuresTitle: 'A little bit of<br><span>everything.</span>',
    featuresIntro: "Bring rewards, entertainment, and helpful server tools together—without piling on a dozen bots.",
    economyTitle: "Economy that keeps things moving",
    economyDescription: "Daily rewards, virtual balances, VIP perks, and leaderboards give members a reason to come back.",
    leaderboards: "leaderboards",
    shopTitle: "A gift card shop, right in Discord",
    shopDescription: "Organize gift card offers, manage stock, and share redeem codes with configurable expiration.",
    giveawayTitle: "Giveaways worth showing up for",
    giveawayDescription: "Run button-to-join giveaways with automatic entries, random winners, and podium announcements.",
    ticketTitle: "Support that stays organized",
    ticketDescription: "Private tickets with unique references, staff claiming, progress updates, and custom statuses.",
    ticketPreview: "Ticket #BS-204 · In progress",
    serverTitle: "Your server, your settings",
    serverDescription: "Configure channels, scheduled announcements, permissions, language, and server-specific options.",
    communityTitle: "Made for gaming communities",
    communityDescription: "Bring members together around music, Roblox, gaming, shared invites, and community moments.",
    communityEyebrow: "COME HANG OUT",
    communityTitleLarge: 'The bot is just<br>the <span>beginning.</span>',
    communityIntro: "Join the official community for updates, events, and all things BOTSHOP.",
    joinDiscord: "Join the Discord",
    watchYoutube: "Watch on YouTube",
    createdBy: "Created by",
    footerNote: "Feature availability depends on your installed bot version and server configuration."
  },
  fr: {
    navFeatures: "Fonctionnalités",
    navCommunity: "Communauté",
    navYoutube: "YouTube ↗",
    addBot: "Ajouter à Discord",
    eyebrow: "VOTRE COMMUNAUTÉ, EN MIEUX",
    heroTitle: 'Un seul bot.<br><span>Toute votre</span><br>communauté.',
    heroDescription: "Rendez votre Discord plus vivant, motivant et organisé grâce aux outils que votre communauté aime.",
    exploreFeatures: "Découvrir les fonctions",
    builtFor: "Conçu pour votre serveur",
    englishFrench: "Disponible en anglais et en français",
    liveGiveaway: "CONCOURS EN COURS",
    giftCardDrop: "Cartes cadeaux",
    yourBalance: "VOTRE SOLDE",
    supportTicket: "TICKET DE SUPPORT",
    ticketResolved: "À votre disposition",
    builtForEvery: "POUR TOUS LES TYPES DE SERVEURS",
    scrollToExplore: "DÉFILER POUR EXPLORER",
    allInOne: "TOUT CE QU'IL FAUT, AU MÊME ENDROIT",
    economy: "Économie",
    giveaways: "Concours",
    support: "Support",
    music: "Musique",
    community: "Communauté",
    featuresEyebrow: "CE QUE BOTSHOP PEUT FAIRE",
    featuresTitle: 'Un peu de<br><span>tout.</span>',
    featuresIntro: "Réunissez récompenses, divertissement et outils utiles pour votre serveur, sans multiplier les bots.",
    economyTitle: "Une économie qui fait vivre le serveur",
    economyDescription: "Récompenses quotidiennes, soldes virtuels, avantages VIP et classements fidélisent vos membres.",
    leaderboards: "classements",
    shopTitle: "Une boutique de cartes cadeaux sur Discord",
    shopDescription: "Gérez les offres et les stocks, puis partagez des codes avec une durée de validité configurable.",
    giveawayTitle: "Des concours qui rassemblent",
    giveawayDescription: "Lancez des concours avec participation par bouton, inscriptions automatiques et gagnants tirés au sort.",
    ticketTitle: "Un support toujours bien organisé",
    ticketDescription: "Tickets privés avec références uniques, prise en charge par l'équipe, suivi et statuts personnalisés.",
    ticketPreview: "Ticket #BS-204 · En cours",
    serverTitle: "Votre serveur, vos réglages",
    serverDescription: "Configurez les salons, annonces planifiées, autorisations, langue et options par serveur.",
    communityTitle: "Pensé pour les communautés gaming",
    communityDescription: "Rassemblez vos membres autour de la musique, Roblox, du gaming et des moments partagés.",
    communityEyebrow: "REJOIGNEZ-NOUS",
    communityTitleLarge: 'Le bot n’est que<br>le <span>début.</span>',
    communityIntro: "Rejoignez la communauté officielle pour suivre les nouveautés, les événements et BOTSHOP.",
    joinDiscord: "Rejoindre le Discord",
    watchYoutube: "Voir sur YouTube",
    createdBy: "Créé par",
    footerNote: "Les fonctionnalités disponibles dépendent de la version installée du bot et des paramètres du serveur."
  }
};

const languageButton = document.querySelector(".language-switch");
const languageLabel = document.querySelector(".language-label");

function setLanguage(language) {
  const dictionary = translations[language];
  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const translation = dictionary[element.dataset.i18n];
    if (translation) element.innerHTML = translation;
  });

  languageLabel.textContent = language.toUpperCase();
  languageButton.setAttribute("aria-pressed", String(language === "fr"));
  languageButton.setAttribute(
    "aria-label",
    language === "en" ? "Passer le site en français" : "Switch website to English"
  );
  localStorage.setItem("botshop-language", language);
}

const savedLanguage = localStorage.getItem("botshop-language");
setLanguage(savedLanguage === "fr" ? "fr" : "en");
languageButton.addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "en" ? "fr" : "en");
});
document.querySelector("#year").textContent = new Date().getFullYear();
