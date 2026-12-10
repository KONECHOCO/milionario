import type { Language } from '../types';

export interface ProStrings {
  proTitle: string;
  proSubtitle: string;
  benefitNoAds: string;
  benefitLifelines: string;
  benefitPacks: string;
  benefitStats: string;
  benefitThemes: string;
  benefitDaily: string;
  buy: string;
  oneTime: string;
  restore: string;
  restored: string;
  nothingToRestore: string;
  thanks: string;
  error: string;
  onlyInApp: string;
  badge: string;
  getPro: string;
  locked: string;
  playMarathon: string;
  marathonDesc: string;
  marathonBest: string;
  packsTitle: string;
  packDesc: string;
  playDaily2: string;
  daily2Desc: string;
  daily2Done: string;
  streakShield: string;
  themesTitle: string;
  themeGold: string;
  themeEmerald: string;
  themeRuby: string;
  themeSapphire: string;
  categoryStats: string;
  categoryStatsLocked: string;
  settingsTitle: string;
  privacyOptions: string;
  extraLifelineVideo: string;
  extraLifelinePro: string;
  revivePro: string;
}

export const PRO_TRANSLATIONS: Record<Language, ProStrings> = {
  it: {
    proTitle: 'Milionario PRO',
    proSubtitle: 'Un solo acquisto, per sempre. Nessun abbonamento.',
    benefitNoAds: 'Zero pubblicità: niente video, niente banner',
    benefitLifelines: 'Aiuto extra 50:50 e seconda possibilità senza video',
    benefitPacks: 'Modalità Maratona (30 domande, 10 milioni) e 3 pacchetti di domande esclusivi',
    benefitStats: 'Statistiche dettagliate per categoria',
    benefitThemes: '4 temi colore per lo studio e badge PRO',
    benefitDaily: 'Seconda Sfida del giorno e serie protetta se salti un giorno',
    buy: 'Sblocca PRO',
    oneTime: 'pagamento unico',
    restore: 'Ripristina acquisti',
    restored: 'Acquisto ripristinato: benvenuto in PRO!',
    nothingToRestore: 'Nessun acquisto PRO trovato per questo account.',
    thanks: 'Grazie! Milionario PRO è attivo.',
    error: 'Acquisto non completato. Riprova tra poco.',
    onlyInApp: 'L\'acquisto è disponibile nell\'app per iPhone, iPad e Android.',
    badge: 'PRO',
    getPro: 'Passa a PRO',
    locked: 'Solo PRO',
    playMarathon: 'MARATONA (30 DOMANDE)',
    marathonDesc: 'Sfida di resistenza fino a €10.000.000, con 2 traguardi sicuri.',
    marathonBest: 'Record Maratona',
    packsTitle: 'Pacchetti esclusivi',
    packDesc: '10 domande inedite a tema',
    playDaily2: 'SFIDA DEL GIORNO BIS',
    daily2Desc: 'Altre 10 domande a tempo, ogni giorno.',
    daily2Done: 'Già giocata oggi: torna domani!',
    streakShield: 'Serie protetta: puoi saltare un giorno senza perderla',
    themesTitle: 'Tema dello studio',
    themeGold: 'Oro',
    themeEmerald: 'Smeraldo',
    themeRuby: 'Rubino',
    themeSapphire: 'Zaffiro',
    categoryStats: 'Precisione per categoria',
    categoryStatsLocked: 'Sblocca PRO per vedere la tua precisione in ogni categoria.',
    settingsTitle: 'Impostazioni',
    privacyOptions: 'Opzioni privacy annunci',
    extraLifelineVideo: 'Aiuto extra (video)',
    extraLifelinePro: 'Aiuto extra PRO',
    revivePro: 'SECONDA POSSIBILITÀ PRO',
  },
  en: {
    proTitle: 'Millionaire PRO',
    proSubtitle: 'One purchase, forever. No subscription.',
    benefitNoAds: 'Zero ads: no videos, no banners',
    benefitLifelines: 'Extra 50:50 and second chance without videos',
    benefitPacks: 'Marathon mode (30 questions, 10 million) and 3 exclusive question packs',
    benefitStats: 'Detailed stats by category',
    benefitThemes: '4 studio colour themes and a PRO badge',
    benefitDaily: 'A second Daily Challenge and a streak that survives a missed day',
    buy: 'Unlock PRO',
    oneTime: 'one-time payment',
    restore: 'Restore purchases',
    restored: 'Purchase restored: welcome to PRO!',
    nothingToRestore: 'No PRO purchase found for this account.',
    thanks: 'Thank you! Millionaire PRO is active.',
    error: 'Purchase not completed. Please try again shortly.',
    onlyInApp: 'The purchase is available in the app for iPhone, iPad and Android.',
    badge: 'PRO',
    getPro: 'Go PRO',
    locked: 'PRO only',
    playMarathon: 'MARATHON (30 QUESTIONS)',
    marathonDesc: 'An endurance climb to €10,000,000 with 2 safe havens.',
    marathonBest: 'Marathon record',
    packsTitle: 'Exclusive packs',
    packDesc: '10 brand-new themed questions',
    playDaily2: 'BONUS DAILY CHALLENGE',
    daily2Desc: '10 more timed questions, every day.',
    daily2Done: 'Already played today: come back tomorrow!',
    streakShield: 'Protected streak: you can miss one day without losing it',
    themesTitle: 'Studio theme',
    themeGold: 'Gold',
    themeEmerald: 'Emerald',
    themeRuby: 'Ruby',
    themeSapphire: 'Sapphire',
    categoryStats: 'Accuracy by category',
    categoryStatsLocked: 'Unlock PRO to see your accuracy in every category.',
    settingsTitle: 'Settings',
    privacyOptions: 'Ad privacy options',
    extraLifelineVideo: 'Extra lifeline (video)',
    extraLifelinePro: 'PRO extra lifeline',
    revivePro: 'PRO SECOND CHANCE',
  },
  es: {
    proTitle: 'Millonario PRO',
    proSubtitle: 'Un solo pago, para siempre. Sin suscripción.',
    benefitNoAds: 'Cero anuncios: sin vídeos ni banners',
    benefitLifelines: '50:50 extra y segunda oportunidad sin vídeos',
    benefitPacks: 'Modo Maratón (30 preguntas, 10 millones) y 3 packs de preguntas exclusivos',
    benefitStats: 'Estadísticas detalladas por categoría',
    benefitThemes: '4 temas de color para el plató e insignia PRO',
    benefitDaily: 'Un segundo Reto diario y racha protegida si te saltas un día',
    buy: 'Desbloquear PRO',
    oneTime: 'pago único',
    restore: 'Restaurar compras',
    restored: 'Compra restaurada: ¡bienvenido a PRO!',
    nothingToRestore: 'No se ha encontrado ninguna compra PRO para esta cuenta.',
    thanks: '¡Gracias! Millonario PRO está activo.',
    error: 'Compra no completada. Inténtalo de nuevo en un momento.',
    onlyInApp: 'La compra está disponible en la app para iPhone, iPad y Android.',
    badge: 'PRO',
    getPro: 'Hazte PRO',
    locked: 'Solo PRO',
    playMarathon: 'MARATÓN (30 PREGUNTAS)',
    marathonDesc: 'Una escalada de resistencia hasta 10.000.000 € con 2 niveles seguros.',
    marathonBest: 'Récord Maratón',
    packsTitle: 'Packs exclusivos',
    packDesc: '10 preguntas temáticas inéditas',
    playDaily2: 'RETO DIARIO EXTRA',
    daily2Desc: '10 preguntas más con tiempo, cada día.',
    daily2Done: 'Ya jugado hoy: ¡vuelve mañana!',
    streakShield: 'Racha protegida: puedes saltarte un día sin perderla',
    themesTitle: 'Tema del plató',
    themeGold: 'Oro',
    themeEmerald: 'Esmeralda',
    themeRuby: 'Rubí',
    themeSapphire: 'Zafiro',
    categoryStats: 'Precisión por categoría',
    categoryStatsLocked: 'Desbloquea PRO para ver tu precisión en cada categoría.',
    settingsTitle: 'Ajustes',
    privacyOptions: 'Opciones de privacidad de anuncios',
    extraLifelineVideo: 'Comodín extra (vídeo)',
    extraLifelinePro: 'Comodín extra PRO',
    revivePro: 'SEGUNDA OPORTUNIDAD PRO',
  },
  fr: {
    proTitle: 'Millionnaire PRO',
    proSubtitle: 'Un seul achat, pour toujours. Sans abonnement.',
    benefitNoAds: 'Zéro publicité : ni vidéos ni bannières',
    benefitLifelines: '50:50 supplémentaire et seconde chance sans vidéo',
    benefitPacks: 'Mode Marathon (30 questions, 10 millions) et 3 packs de questions exclusifs',
    benefitStats: 'Statistiques détaillées par catégorie',
    benefitThemes: '4 thèmes de couleur pour le plateau et un badge PRO',
    benefitDaily: 'Un second Défi du jour et une série protégée si vous sautez un jour',
    buy: 'Débloquer PRO',
    oneTime: 'paiement unique',
    restore: 'Restaurer les achats',
    restored: 'Achat restauré : bienvenue dans PRO !',
    nothingToRestore: 'Aucun achat PRO trouvé pour ce compte.',
    thanks: 'Merci ! Millionnaire PRO est activé.',
    error: 'Achat non finalisé. Réessayez dans un instant.',
    onlyInApp: 'L\'achat est disponible dans l\'app pour iPhone, iPad et Android.',
    badge: 'PRO',
    getPro: 'Passer PRO',
    locked: 'PRO uniquement',
    playMarathon: 'MARATHON (30 QUESTIONS)',
    marathonDesc: 'Une ascension d\'endurance jusqu\'à 10 000 000 € avec 2 paliers.',
    marathonBest: 'Record Marathon',
    packsTitle: 'Packs exclusifs',
    packDesc: '10 questions inédites à thème',
    playDaily2: 'DÉFI DU JOUR BONUS',
    daily2Desc: '10 questions chronométrées de plus, chaque jour.',
    daily2Done: 'Déjà joué aujourd\'hui : revenez demain !',
    streakShield: 'Série protégée : vous pouvez sauter un jour sans la perdre',
    themesTitle: 'Thème du plateau',
    themeGold: 'Or',
    themeEmerald: 'Émeraude',
    themeRuby: 'Rubis',
    themeSapphire: 'Saphir',
    categoryStats: 'Précision par catégorie',
    categoryStatsLocked: 'Débloquez PRO pour voir votre précision dans chaque catégorie.',
    settingsTitle: 'Réglages',
    privacyOptions: 'Options de confidentialité des annonces',
    extraLifelineVideo: 'Joker bonus (vidéo)',
    extraLifelinePro: 'Joker bonus PRO',
    revivePro: 'SECONDE CHANCE PRO',
  },
  de: {
    proTitle: 'Millionär PRO',
    proSubtitle: 'Einmal kaufen, für immer. Kein Abo.',
    benefitNoAds: 'Keine Werbung: keine Videos, keine Banner',
    benefitLifelines: 'Extra-50:50 und zweite Chance ohne Videos',
    benefitPacks: 'Marathon-Modus (30 Fragen, 10 Millionen) und 3 exklusive Fragenpakete',
    benefitStats: 'Detaillierte Statistiken nach Kategorie',
    benefitThemes: '4 Farbthemen fürs Studio und ein PRO-Abzeichen',
    benefitDaily: 'Eine zweite Tages-Challenge und eine Serie, die einen verpassten Tag übersteht',
    buy: 'PRO freischalten',
    oneTime: 'Einmalzahlung',
    restore: 'Käufe wiederherstellen',
    restored: 'Kauf wiederhergestellt: willkommen bei PRO!',
    nothingToRestore: 'Für dieses Konto wurde kein PRO-Kauf gefunden.',
    thanks: 'Danke! Millionär PRO ist aktiv.',
    error: 'Kauf nicht abgeschlossen. Bitte gleich erneut versuchen.',
    onlyInApp: 'Der Kauf ist in der App für iPhone, iPad und Android verfügbar.',
    badge: 'PRO',
    getPro: 'PRO holen',
    locked: 'Nur PRO',
    playMarathon: 'MARATHON (30 FRAGEN)',
    marathonDesc: 'Ein Ausdauer-Aufstieg bis 10.000.000 € mit 2 Sicherheitsstufen.',
    marathonBest: 'Marathon-Rekord',
    packsTitle: 'Exklusive Pakete',
    packDesc: '10 neue Themenfragen',
    playDaily2: 'BONUS-TAGES-CHALLENGE',
    daily2Desc: '10 weitere Fragen mit Zeitlimit, jeden Tag.',
    daily2Done: 'Heute schon gespielt: komm morgen wieder!',
    streakShield: 'Geschützte Serie: du kannst einen Tag auslassen, ohne sie zu verlieren',
    themesTitle: 'Studio-Thema',
    themeGold: 'Gold',
    themeEmerald: 'Smaragd',
    themeRuby: 'Rubin',
    themeSapphire: 'Saphir',
    categoryStats: 'Trefferquote nach Kategorie',
    categoryStatsLocked: 'Schalte PRO frei, um deine Trefferquote in jeder Kategorie zu sehen.',
    settingsTitle: 'Einstellungen',
    privacyOptions: 'Datenschutzoptionen für Werbung',
    extraLifelineVideo: 'Extra-Joker (Video)',
    extraLifelinePro: 'PRO-Extra-Joker',
    revivePro: 'PRO ZWEITE CHANCE',
  },
};
