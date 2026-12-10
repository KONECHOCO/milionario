import type { Language, Question } from '../types';

/**
 * Question packs exclusive to Milionario Pro. Same compact format as questionBank.ts:
 * [question, correct, wrong, wrong, wrong]; a one-element entry reuses the English options.
 * A pack game is a 10-question ladder that uses only that pack's questions.
 */
export type ProPackId = 'screen' | 'sport' | 'cosmos';

type Entry = [string, ...string[]];
type Row = { tier: number; category: string; text: Record<Language, Entry> };
const q = (tier: number, category: string, text: Record<Language, Entry>): Row => ({ tier, category, text });

const PACK_ROWS: Record<ProPackId, Row[]> = {
  screen: [
    q(1, 'Cinema', {
      it: ['Come si chiama il cowboy giocattolo protagonista di "Toy Story"?', 'Woody', 'Buzz', 'Rex', 'Slinky'],
      en: ['What is the name of the toy cowboy who stars in "Toy Story"?', 'Woody', 'Buzz', 'Rex', 'Slinky'],
      es: ['¿Cómo se llama el vaquero de juguete protagonista de "Toy Story"?'],
      fr: ['Comment s\'appelle le cow-boy jouet héros de « Toy Story » ?'],
      de: ['Wie heißt der Spielzeug-Cowboy, die Hauptfigur in „Toy Story"?'],
    }),
    q(1, 'Music', {
      it: ['Quante corde ha una chitarra classica standard?', '6', '4', '5', '8'],
      en: ['How many strings does a standard classical guitar have?', '6', '4', '5', '8'],
      es: ['¿Cuántas cuerdas tiene una guitarra clásica estándar?'],
      fr: ['Combien de cordes a une guitare classique standard ?'],
      de: ['Wie viele Saiten hat eine klassische Standardgitarre?'],
    }),
    q(1, 'Cinema', {
      it: ['Di che colore è l\'orco Shrek?', 'Verde', 'Blu', 'Marrone', 'Grigio'],
      en: ['What colour is the ogre Shrek?', 'Green', 'Blue', 'Brown', 'Grey'],
      es: ['¿De qué color es el ogro Shrek?', 'Verde', 'Azul', 'Marrón', 'Gris'],
      fr: ['De quelle couleur est l\'ogre Shrek ?', 'Vert', 'Bleu', 'Marron', 'Gris'],
      de: ['Welche Farbe hat der Oger Shrek?', 'Grün', 'Blau', 'Braun', 'Grau'],
    }),
    q(2, 'Music', {
      it: ['Da quale città provenivano i Beatles?', 'Liverpool', 'Londra', 'Manchester', 'Dublino'],
      en: ['Which city did the Beatles come from?', 'Liverpool', 'London', 'Manchester', 'Dublin'],
      es: ['¿De qué ciudad eran los Beatles?', 'Liverpool', 'Londres', 'Mánchester', 'Dublín'],
      fr: ['De quelle ville venaient les Beatles ?', 'Liverpool', 'Londres', 'Manchester', 'Dublin'],
      de: ['Aus welcher Stadt stammten die Beatles?', 'Liverpool', 'London', 'Manchester', 'Dublin'],
    }),
    q(2, 'Cinema', {
      it: ['Chi ha diretto il film "Titanic" del 1997?', 'James Cameron', 'Steven Spielberg', 'Ridley Scott', 'Christopher Nolan'],
      en: ['Who directed the 1997 film "Titanic"?', 'James Cameron', 'Steven Spielberg', 'Ridley Scott', 'Christopher Nolan'],
      es: ['¿Quién dirigió la película "Titanic" de 1997?'],
      fr: ['Qui a réalisé le film « Titanic » de 1997 ?'],
      de: ['Wer führte 1997 bei dem Film „Titanic" Regie?'],
    }),
    q(2, 'Music', {
      it: ['Quanti tasti ha un pianoforte moderno standard?', '88', '76', '92', '64'],
      en: ['How many keys does a standard modern piano have?', '88', '76', '92', '64'],
      es: ['¿Cuántas teclas tiene un piano moderno estándar?'],
      fr: ['Combien de touches compte un piano moderne standard ?'],
      de: ['Wie viele Tasten hat ein modernes Standardklavier?'],
    }),
    q(3, 'Cinema', {
      it: ['Quale film ha vinto il primo premio Oscar come miglior film?', 'Ali', 'Via col vento', 'Casablanca', 'Metropolis'],
      en: ['Which film won the very first Academy Award for Best Picture?', 'Wings', 'Gone with the Wind', 'Casablanca', 'Metropolis'],
      es: ['¿Qué película ganó el primer Óscar a la mejor película?', 'Alas', 'Lo que el viento se llevó', 'Casablanca', 'Metrópolis'],
      fr: ['Quel film a remporté le tout premier Oscar du meilleur film ?', 'Les Ailes', 'Autant en emporte le vent', 'Casablanca', 'Metropolis'],
      de: ['Welcher Film gewann den allerersten Oscar als bester Film?', 'Flügel aus Stahl', 'Vom Winde verweht', 'Casablanca', 'Metropolis'],
    }),
    q(3, 'Music', {
      it: ['Chi ha composto "Le quattro stagioni"?', 'Antonio Vivaldi', 'Johann Sebastian Bach', 'Giuseppe Verdi', 'Wolfgang Amadeus Mozart'],
      en: ['Who composed "The Four Seasons"?', 'Antonio Vivaldi', 'Johann Sebastian Bach', 'Giuseppe Verdi', 'Wolfgang Amadeus Mozart'],
      es: ['¿Quién compuso "Las cuatro estaciones"?'],
      fr: ['Qui a composé « Les Quatre Saisons » ?'],
      de: ['Wer komponierte „Die vier Jahreszeiten"?'],
    }),
    q(3, 'Cinema', {
      it: ['In quale città è ambientato il film "La dolce vita" di Fellini?', 'Roma', 'Milano', 'Napoli', 'Venezia'],
      en: ['In which city is Fellini\'s film "La Dolce Vita" set?', 'Rome', 'Milan', 'Naples', 'Venice'],
      es: ['¿En qué ciudad transcurre la película "La dolce vita" de Fellini?', 'Roma', 'Milán', 'Nápoles', 'Venecia'],
      fr: ['Dans quelle ville se déroule le film « La dolce vita » de Fellini ?', 'Rome', 'Milan', 'Naples', 'Venise'],
      de: ['In welcher Stadt spielt Fellinis Film „La dolce vita"?', 'Rom', 'Mailand', 'Neapel', 'Venedig'],
    }),
    q(4, 'Music', {
      it: ['Quante sinfonie completò Ludwig van Beethoven?', '9', '7', '12', '41'],
      en: ['How many symphonies did Ludwig van Beethoven complete?', '9', '7', '12', '41'],
      es: ['¿Cuántas sinfonías completó Ludwig van Beethoven?'],
      fr: ['Combien de symphonies Ludwig van Beethoven a-t-il achevées ?'],
      de: ['Wie viele Sinfonien vollendete Ludwig van Beethoven?'],
    }),
    q(4, 'Cinema', {
      it: ['Chi ha composto la colonna sonora di "C\'era una volta il West"?', 'Ennio Morricone', 'Nino Rota', 'John Williams', 'Hans Zimmer'],
      en: ['Who composed the score of "Once Upon a Time in the West"?', 'Ennio Morricone', 'Nino Rota', 'John Williams', 'Hans Zimmer'],
      es: ['¿Quién compuso la banda sonora de "Hasta que llegó su hora"?'],
      fr: ['Qui a composé la musique d\'« Il était une fois dans l\'Ouest » ?'],
      de: ['Wer komponierte die Musik zu „Spiel mir das Lied vom Tod"?'],
    }),
    q(4, 'Music', {
      it: ['In quale città è nato Wolfgang Amadeus Mozart?', 'Salisburgo', 'Vienna', 'Praga', 'Monaco di Baviera'],
      en: ['In which city was Wolfgang Amadeus Mozart born?', 'Salzburg', 'Vienna', 'Prague', 'Munich'],
      es: ['¿En qué ciudad nació Wolfgang Amadeus Mozart?', 'Salzburgo', 'Viena', 'Praga', 'Múnich'],
      fr: ['Dans quelle ville est né Wolfgang Amadeus Mozart ?', 'Salzbourg', 'Vienne', 'Prague', 'Munich'],
      de: ['In welcher Stadt wurde Wolfgang Amadeus Mozart geboren?', 'Salzburg', 'Wien', 'Prag', 'München'],
    }),
    q(5, 'Cinema', {
      it: ['Quale fu il primo lungometraggio animato della Disney?', 'Biancaneve e i sette nani', 'Pinocchio', 'Fantasia', 'Bambi'],
      en: ['What was Disney\'s first animated feature film?', 'Snow White and the Seven Dwarfs', 'Pinocchio', 'Fantasia', 'Bambi'],
      es: ['¿Cuál fue el primer largometraje animado de Disney?', 'Blancanieves y los siete enanitos', 'Pinocho', 'Fantasía', 'Bambi'],
      fr: ['Quel fut le premier long métrage d\'animation de Disney ?', 'Blanche-Neige et les Sept Nains', 'Pinocchio', 'Fantasia', 'Bambi'],
      de: ['Was war Disneys erster abendfüllender Zeichentrickfilm?', 'Schneewittchen und die sieben Zwerge', 'Pinocchio', 'Fantasia', 'Bambi'],
    }),
    q(5, 'Music', {
      it: ['Chi ha composto l\'opera "Turandot"?', 'Giacomo Puccini', 'Giuseppe Verdi', 'Gioachino Rossini', 'Gaetano Donizetti'],
      en: ['Who composed the opera "Turandot"?', 'Giacomo Puccini', 'Giuseppe Verdi', 'Gioachino Rossini', 'Gaetano Donizetti'],
      es: ['¿Quién compuso la ópera "Turandot"?'],
      fr: ['Qui a composé l\'opéra « Turandot » ?'],
      de: ['Wer komponierte die Oper „Turandot"?'],
    }),
    q(5, 'Cinema', {
      it: ['In che anno si tenne la prima Mostra del Cinema di Venezia?', '1932', '1946', '1925', '1951'],
      en: ['In which year was the first Venice Film Festival held?', '1932', '1946', '1925', '1951'],
      es: ['¿En qué año se celebró el primer Festival de Cine de Venecia?'],
      fr: ['En quelle année s\'est tenue la première Mostra de Venise ?'],
      de: ['In welchem Jahr fanden die ersten Filmfestspiele von Venedig statt?'],
    }),
  ],
  sport: [
    q(1, 'Sports', {
      it: ['Quanti giocatori ha in campo una squadra di calcio?', '11', '9', '10', '12'],
      en: ['How many players does a football (soccer) team have on the pitch?', '11', '9', '10', '12'],
      es: ['¿Cuántos jugadores tiene en el campo un equipo de fútbol?'],
      fr: ['Combien de joueurs une équipe de football a-t-elle sur le terrain ?'],
      de: ['Wie viele Spieler hat eine Fußballmannschaft auf dem Platz?'],
    }),
    q(1, 'Sports', {
      it: ['Quanti cerchi ci sono nel simbolo olimpico?', '5', '4', '6', '7'],
      en: ['How many rings are there in the Olympic symbol?', '5', '4', '6', '7'],
      es: ['¿Cuántos aros tiene el símbolo olímpico?'],
      fr: ['Combien d\'anneaux compte le symbole olympique ?'],
      de: ['Wie viele Ringe hat das olympische Symbol?'],
    }),
    q(1, 'Sports', {
      it: ['In quale sport si usa una racchetta e una pallina gialla su un campo con la rete?', 'Tennis', 'Golf', 'Pallavolo', 'Hockey'],
      en: ['Which sport uses a racket and a yellow ball on a court with a net?', 'Tennis', 'Golf', 'Volleyball', 'Hockey'],
      es: ['¿Qué deporte se juega con raqueta y pelota amarilla en una pista con red?', 'Tenis', 'Golf', 'Voleibol', 'Hockey'],
      fr: ['Quel sport se joue avec une raquette et une balle jaune sur un court avec filet ?', 'Tennis', 'Golf', 'Volley-ball', 'Hockey'],
      de: ['Welcher Sport wird mit Schläger und gelbem Ball auf einem Platz mit Netz gespielt?', 'Tennis', 'Golf', 'Volleyball', 'Hockey'],
    }),
    q(2, 'Sports', {
      it: ['Quanto è lunga una maratona?', '42,195 km', '40 km', '21,097 km', '50 km'],
      en: ['How long is a marathon?', '42.195 km', '40 km', '21.097 km', '50 km'],
      es: ['¿Cuánto mide una maratón?', '42,195 km', '40 km', '21,097 km', '50 km'],
      fr: ['Quelle est la longueur d\'un marathon ?', '42,195 km', '40 km', '21,097 km', '50 km'],
      de: ['Wie lang ist ein Marathon?', '42,195 km', '40 km', '21,097 km', '50 km'],
    }),
    q(2, 'Sports', {
      it: ['Di che colore è la maglia del leader del Tour de France?', 'Gialla', 'Rosa', 'Verde', 'Rossa'],
      en: ['What colour is the jersey worn by the Tour de France leader?', 'Yellow', 'Pink', 'Green', 'Red'],
      es: ['¿De qué color es el maillot del líder del Tour de Francia?', 'Amarillo', 'Rosa', 'Verde', 'Rojo'],
      fr: ['De quelle couleur est le maillot du leader du Tour de France ?', 'Jaune', 'Rose', 'Vert', 'Rouge'],
      de: ['Welche Farbe hat das Trikot des Führenden der Tour de France?', 'Gelb', 'Rosa', 'Grün', 'Rot'],
    }),
    q(2, 'Sports', {
      it: ['Quanti punti vale un canestro da oltre l\'arco nel basket?', '3', '2', '4', '1'],
      en: ['How many points is a basket from beyond the arc worth in basketball?', '3', '2', '4', '1'],
      es: ['¿Cuántos puntos vale una canasta desde más allá del arco en baloncesto?'],
      fr: ['Combien de points vaut un panier tiré derrière l\'arc au basket ?'],
      de: ['Wie viele Punkte zählt ein Korb von jenseits der Dreierlinie im Basketball?'],
    }),
    q(3, 'Sports', {
      it: ['Quale nazione ha vinto il primo Mondiale di calcio nel 1930?', 'Uruguay', 'Argentina', 'Brasile', 'Italia'],
      en: ['Which country won the first FIFA World Cup in 1930?', 'Uruguay', 'Argentina', 'Brazil', 'Italy'],
      es: ['¿Qué país ganó el primer Mundial de fútbol en 1930?', 'Uruguay', 'Argentina', 'Brasil', 'Italia'],
      fr: ['Quel pays a remporté la première Coupe du monde de football en 1930 ?', 'Uruguay', 'Argentine', 'Brésil', 'Italie'],
      de: ['Welches Land gewann 1930 die erste Fußball-Weltmeisterschaft?', 'Uruguay', 'Argentinien', 'Brasilien', 'Italien'],
    }),
    q(3, 'Sports', {
      it: ['Su quale superficie si gioca il torneo di Wimbledon?', 'Erba', 'Terra rossa', 'Cemento', 'Moquette'],
      en: ['On which surface is Wimbledon played?', 'Grass', 'Clay', 'Hard court', 'Carpet'],
      es: ['¿Sobre qué superficie se juega Wimbledon?', 'Hierba', 'Tierra batida', 'Pista dura', 'Moqueta'],
      fr: ['Sur quelle surface se joue Wimbledon ?', 'Gazon', 'Terre battue', 'Dur', 'Moquette'],
      de: ['Auf welchem Belag wird Wimbledon gespielt?', 'Rasen', 'Sand', 'Hartplatz', 'Teppich'],
    }),
    q(3, 'Sports', {
      it: ['Quanti giocatori ha in campo una squadra di pallavolo?', '6', '5', '7', '9'],
      en: ['How many players does a volleyball team have on court?', '6', '5', '7', '9'],
      es: ['¿Cuántos jugadores tiene en la pista un equipo de voleibol?'],
      fr: ['Combien de joueurs une équipe de volley-ball a-t-elle sur le terrain ?'],
      de: ['Wie viele Spieler hat eine Volleyballmannschaft auf dem Feld?'],
    }),
    q(4, 'Sports', {
      it: ['In quale città si sono svolte le prime Olimpiadi moderne nel 1896?', 'Atene', 'Parigi', 'Londra', 'Roma'],
      en: ['Which city hosted the first modern Olympic Games in 1896?', 'Athens', 'Paris', 'London', 'Rome'],
      es: ['¿Qué ciudad acogió los primeros Juegos Olímpicos modernos en 1896?', 'Atenas', 'París', 'Londres', 'Roma'],
      fr: ['Quelle ville a accueilli les premiers Jeux olympiques modernes en 1896 ?', 'Athènes', 'Paris', 'Londres', 'Rome'],
      de: ['Welche Stadt war 1896 Gastgeber der ersten Olympischen Spiele der Neuzeit?', 'Athen', 'Paris', 'London', 'Rom'],
    }),
    q(4, 'Sports', {
      it: ['Quanti minuti dura un tempo di una partita di rugby a 15?', '40', '45', '35', '30'],
      en: ['How many minutes does each half of a rugby union match last?', '40', '45', '35', '30'],
      es: ['¿Cuántos minutos dura cada tiempo de un partido de rugby a 15?'],
      fr: ['Combien de minutes dure chaque mi-temps d\'un match de rugby à XV ?'],
      de: ['Wie viele Minuten dauert eine Halbzeit im Rugby Union?'],
    }),
    q(4, 'Sports', {
      it: ['Quale punteggio è il massimo con tre freccette in un unico turno?', '180', '150', '171', '200'],
      en: ['What is the highest score possible with three darts in one turn?', '180', '150', '171', '200'],
      es: ['¿Cuál es la puntuación máxima con tres dardos en un solo turno?'],
      fr: ['Quel est le score maximal possible avec trois fléchettes en un tour ?'],
      de: ['Was ist die höchstmögliche Punktzahl mit drei Darts in einer Aufnahme?'],
    }),
    q(5, 'Sports', {
      it: ['Quanto pesa (in grammi) un pallone ufficiale da calcio, al massimo, a inizio partita?', '450', '400', '500', '550'],
      en: ['What is the maximum weight (in grams) of an official football at the start of a match?', '450', '400', '500', '550'],
      es: ['¿Cuál es el peso máximo (en gramos) de un balón oficial de fútbol al inicio del partido?'],
      fr: ['Quel est le poids maximal (en grammes) d\'un ballon de football officiel au début du match ?'],
      de: ['Wie schwer (in Gramm) darf ein offizieller Fußball zu Spielbeginn höchstens sein?'],
    }),
    q(5, 'Sports', {
      it: ['Quanti metri è lunga una piscina olimpionica?', '50', '25', '33', '100'],
      en: ['How many metres long is an Olympic swimming pool?', '50', '25', '33', '100'],
      es: ['¿Cuántos metros mide una piscina olímpica?'],
      fr: ['Combien de mètres mesure un bassin olympique ?'],
      de: ['Wie viele Meter lang ist ein olympisches Schwimmbecken?'],
    }),
    q(5, 'Sports', {
      it: ['In quale sport si assegna la "Stanley Cup"?', 'Hockey su ghiaccio', 'Football americano', 'Baseball', 'Golf'],
      en: ['In which sport is the Stanley Cup awarded?', 'Ice hockey', 'American football', 'Baseball', 'Golf'],
      es: ['¿En qué deporte se entrega la Copa Stanley?', 'Hockey sobre hielo', 'Fútbol americano', 'Béisbol', 'Golf'],
      fr: ['Dans quel sport décerne-t-on la coupe Stanley ?', 'Hockey sur glace', 'Football américain', 'Baseball', 'Golf'],
      de: ['In welcher Sportart wird der Stanley Cup vergeben?', 'Eishockey', 'American Football', 'Baseball', 'Golf'],
    }),
  ],
  cosmos: [
    q(1, 'Space', {
      it: ['Qual è il pianeta più vicino al Sole?', 'Mercurio', 'Venere', 'Marte', 'Terra'],
      en: ['Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Mars', 'Earth'],
      es: ['¿Qué planeta está más cerca del Sol?', 'Mercurio', 'Venus', 'Marte', 'Tierra'],
      fr: ['Quelle planète est la plus proche du Soleil ?', 'Mercure', 'Vénus', 'Mars', 'Terre'],
      de: ['Welcher Planet ist der Sonne am nächsten?', 'Merkur', 'Venus', 'Mars', 'Erde'],
    }),
    q(1, 'Science', {
      it: ['Qual è la formula chimica dell\'acqua?', 'H2O', 'CO2', 'O2', 'NaCl'],
      en: ['What is the chemical formula of water?', 'H2O', 'CO2', 'O2', 'NaCl'],
      es: ['¿Cuál es la fórmula química del agua?'],
      fr: ['Quelle est la formule chimique de l\'eau ?'],
      de: ['Wie lautet die chemische Formel von Wasser?'],
    }),
    q(1, 'Space', {
      it: ['Quale pianeta è famoso per i suoi grandi anelli?', 'Saturno', 'Marte', 'Mercurio', 'Venere'],
      en: ['Which planet is famous for its large rings?', 'Saturn', 'Mars', 'Mercury', 'Venus'],
      es: ['¿Qué planeta es famoso por sus grandes anillos?', 'Saturno', 'Marte', 'Mercurio', 'Venus'],
      fr: ['Quelle planète est célèbre pour ses grands anneaux ?', 'Saturne', 'Mars', 'Mercure', 'Vénus'],
      de: ['Welcher Planet ist für seine großen Ringe bekannt?', 'Saturn', 'Mars', 'Merkur', 'Venus'],
    }),
    q(2, 'Space', {
      it: ['Chi è stato il primo uomo a camminare sulla Luna?', 'Neil Armstrong', 'Buzz Aldrin', 'Jurij Gagarin', 'Michael Collins'],
      en: ['Who was the first person to walk on the Moon?', 'Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'],
      es: ['¿Quién fue la primera persona en caminar sobre la Luna?', 'Neil Armstrong', 'Buzz Aldrin', 'Yuri Gagarin', 'Michael Collins'],
      fr: ['Qui a été le premier homme à marcher sur la Lune ?', 'Neil Armstrong', 'Buzz Aldrin', 'Youri Gagarine', 'Michael Collins'],
      de: ['Wer betrat als erster Mensch den Mond?', 'Neil Armstrong', 'Buzz Aldrin', 'Juri Gagarin', 'Michael Collins'],
    }),
    q(2, 'Science', {
      it: ['Quale gas assorbono le piante per la fotosintesi?', 'Anidride carbonica', 'Ossigeno', 'Azoto', 'Elio'],
      en: ['Which gas do plants take in for photosynthesis?', 'Carbon dioxide', 'Oxygen', 'Nitrogen', 'Helium'],
      es: ['¿Qué gas absorben las plantas para la fotosíntesis?', 'Dióxido de carbono', 'Oxígeno', 'Nitrógeno', 'Helio'],
      fr: ['Quel gaz les plantes absorbent-elles pour la photosynthèse ?', 'Dioxyde de carbone', 'Oxygène', 'Azote', 'Hélium'],
      de: ['Welches Gas nehmen Pflanzen für die Fotosynthese auf?', 'Kohlendioxid', 'Sauerstoff', 'Stickstoff', 'Helium'],
    }),
    q(2, 'Space', {
      it: ['Qual è il pianeta più grande del Sistema solare?', 'Giove', 'Saturno', 'Nettuno', 'Urano'],
      en: ['Which is the largest planet in the Solar System?', 'Jupiter', 'Saturn', 'Neptune', 'Uranus'],
      es: ['¿Cuál es el planeta más grande del sistema solar?', 'Júpiter', 'Saturno', 'Neptuno', 'Urano'],
      fr: ['Quelle est la plus grande planète du Système solaire ?', 'Jupiter', 'Saturne', 'Neptune', 'Uranus'],
      de: ['Welcher ist der größte Planet des Sonnensystems?', 'Jupiter', 'Saturn', 'Neptun', 'Uranus'],
    }),
    q(3, 'Science', {
      it: ['Qual è il simbolo chimico dell\'oro?', 'Au', 'Ag', 'Or', 'Go'],
      en: ['What is the chemical symbol for gold?', 'Au', 'Ag', 'Or', 'Go'],
      es: ['¿Cuál es el símbolo químico del oro?'],
      fr: ['Quel est le symbole chimique de l\'or ?'],
      de: ['Was ist das chemische Symbol für Gold?'],
    }),
    q(3, 'Space', {
      it: ['Come si chiamava il primo satellite artificiale, lanciato nel 1957?', 'Sputnik 1', 'Explorer 1', 'Vostok 1', 'Apollo 1'],
      en: ['What was the name of the first artificial satellite, launched in 1957?', 'Sputnik 1', 'Explorer 1', 'Vostok 1', 'Apollo 1'],
      es: ['¿Cómo se llamaba el primer satélite artificial, lanzado en 1957?'],
      fr: ['Comment s\'appelait le premier satellite artificiel, lancé en 1957 ?'],
      de: ['Wie hieß der erste künstliche Satellit, der 1957 gestartet wurde?'],
    }),
    q(3, 'Science', {
      it: ['Quante ossa ha il corpo umano adulto?', '206', '186', '226', '256'],
      en: ['How many bones are there in the adult human body?', '206', '186', '226', '256'],
      es: ['¿Cuántos huesos tiene el cuerpo humano adulto?'],
      fr: ['Combien d\'os compte le corps humain adulte ?'],
      de: ['Wie viele Knochen hat der erwachsene menschliche Körper?'],
    }),
    q(4, 'Space', {
      it: ['Quanto impiega circa la luce del Sole a raggiungere la Terra?', '8 minuti', '8 secondi', '1 ora', '1 giorno'],
      en: ['Roughly how long does sunlight take to reach Earth?', '8 minutes', '8 seconds', '1 hour', '1 day'],
      es: ['¿Cuánto tarda aproximadamente la luz del Sol en llegar a la Tierra?', '8 minutos', '8 segundos', '1 hora', '1 día'],
      fr: ['Combien de temps la lumière du Soleil met-elle environ pour atteindre la Terre ?', '8 minutes', '8 secondes', '1 heure', '1 jour'],
      de: ['Wie lange braucht das Sonnenlicht ungefähr bis zur Erde?', '8 Minuten', '8 Sekunden', '1 Stunde', '1 Tag'],
    }),
    q(4, 'Science', {
      it: ['Qual è l\'elemento più abbondante nell\'universo?', 'Idrogeno', 'Elio', 'Ossigeno', 'Carbonio'],
      en: ['What is the most abundant element in the universe?', 'Hydrogen', 'Helium', 'Oxygen', 'Carbon'],
      es: ['¿Cuál es el elemento más abundante del universo?', 'Hidrógeno', 'Helio', 'Oxígeno', 'Carbono'],
      fr: ['Quel est l\'élément le plus abondant de l\'univers ?', 'Hydrogène', 'Hélium', 'Oxygène', 'Carbone'],
      de: ['Welches ist das häufigste Element im Universum?', 'Wasserstoff', 'Helium', 'Sauerstoff', 'Kohlenstoff'],
    }),
    q(4, 'Space', {
      it: ['Come si chiama la galassia più vicina alla Via Lattea tra le grandi galassie a spirale?', 'Andromeda', 'Triangolo', 'Sombrero', 'Vortice'],
      en: ['What is the nearest large spiral galaxy to the Milky Way?', 'Andromeda', 'Triangulum', 'Sombrero', 'Whirlpool'],
      es: ['¿Cuál es la gran galaxia espiral más cercana a la Vía Láctea?', 'Andrómeda', 'Triángulo', 'Sombrero', 'Remolino'],
      fr: ['Quelle est la grande galaxie spirale la plus proche de la Voie lactée ?', 'Andromède', 'Triangle', 'Sombrero', 'Tourbillon'],
      de: ['Welche große Spiralgalaxie ist der Milchstraße am nächsten?', 'Andromeda', 'Dreiecksnebel', 'Sombrero', 'Whirlpool'],
    }),
    q(5, 'Science', {
      it: ['Chi ha formulato la teoria della relatività generale?', 'Albert Einstein', 'Isaac Newton', 'Niels Bohr', 'Max Planck'],
      en: ['Who formulated the theory of general relativity?', 'Albert Einstein', 'Isaac Newton', 'Niels Bohr', 'Max Planck'],
      es: ['¿Quién formuló la teoría de la relatividad general?'],
      fr: ['Qui a formulé la théorie de la relativité générale ?'],
      de: ['Wer formulierte die Allgemeine Relativitätstheorie?'],
    }),
    q(5, 'Space', {
      it: ['Qual è la luna più grande di Saturno?', 'Titano', 'Encelado', 'Rea', 'Giapeto'],
      en: ['What is Saturn\'s largest moon?', 'Titan', 'Enceladus', 'Rhea', 'Iapetus'],
      es: ['¿Cuál es la luna más grande de Saturno?', 'Titán', 'Encélado', 'Rea', 'Jápeto'],
      fr: ['Quelle est la plus grande lune de Saturne ?', 'Titan', 'Encelade', 'Rhéa', 'Japet'],
      de: ['Welcher ist der größte Mond des Saturn?', 'Titan', 'Enceladus', 'Rhea', 'Iapetus'],
    }),
    q(5, 'Science', {
      it: ['Qual è la velocità della luce nel vuoto, arrotondata?', '300.000 km/s', '150.000 km/s', '30.000 km/s', '1.000.000 km/s'],
      en: ['What is the speed of light in a vacuum, rounded?', '300,000 km/s', '150,000 km/s', '30,000 km/s', '1,000,000 km/s'],
      es: ['¿Cuál es la velocidad de la luz en el vacío, redondeada?', '300.000 km/s', '150.000 km/s', '30.000 km/s', '1.000.000 km/s'],
      fr: ['Quelle est la vitesse de la lumière dans le vide, arrondie ?', '300 000 km/s', '150 000 km/s', '30 000 km/s', '1 000 000 km/s'],
      de: ['Wie hoch ist die Lichtgeschwindigkeit im Vakuum, gerundet?', '300.000 km/s', '150.000 km/s', '30.000 km/s', '1.000.000 km/s'],
    }),
  ],
};

const LANGS: Language[] = ['it', 'en', 'es', 'fr', 'de'];
const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 48);

export const PRO_PACK_IDS = Object.keys(PACK_ROWS) as ProPackId[];

export const PRO_PACK_QUESTIONS: Record<ProPackId, (Question & { tier: number })[]> = Object.fromEntries(
  PRO_PACK_IDS.map((pack) => [
    pack,
    PACK_ROWS[pack].map((row) => {
      const question = {} as Question['question'];
      const options = {} as Question['options'];
      for (const lang of LANGS) {
        const entry = row.text[lang];
        question[lang] = entry[0];
        options[lang] = (entry.length >= 5 ? entry.slice(1, 5) : row.text.en.slice(1, 5)) as [string, string, string, string];
      }
      return { id: `p-${pack}-${slug(row.text.en[0])}`, level: 0, tier: row.tier, category: row.category, question, options, correctAnswer: 0 };
    }),
  ]),
) as Record<ProPackId, (Question & { tier: number })[]>;

export const PRO_PACK_LABELS: Record<ProPackId, Record<Language, string>> = {
  screen: { it: 'Cinema e Musica', en: 'Film & Music', es: 'Cine y Música', fr: 'Cinéma & Musique', de: 'Film & Musik' },
  sport: { it: 'Campioni dello Sport', en: 'Sports Champions', es: 'Campeones del Deporte', fr: 'Champions du Sport', de: 'Sportchampions' },
  cosmos: { it: 'Scienza e Spazio', en: 'Science & Space', es: 'Ciencia y Espacio', fr: 'Science & Espace', de: 'Wissenschaft & Weltall' },
};
