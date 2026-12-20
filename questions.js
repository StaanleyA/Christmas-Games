// =====================================================================
//  QUESTION BANK — edit this file to change topics.
//  Rules:
//   • For multiple-choice questions, put the CORRECT answer FIRST in "a".
//     The game shuffles the options on screen, so position doesn't matter.
//   • Millionaire: 4 options, "lvl" 1 (easy) to 3 (hard). Each game picks
//     3 easy + 4 medium + 3 hard, so keep at least that many of each.
//   • Chase: exactly 3 options. Keep 15+ questions.
//   • Catchphrase: emoji clue + answer. "alt" = other accepted answers.
//   • Lingo: 5-letter words only.
//   • Conundrums: 9-letter words only.
// =====================================================================

window.QUESTIONS = {
  millionaire: [
    // ---- Level 1 (easy)
    { lvl: 1, q: "How many reindeer pull Santa's sleigh, including Rudolph?", a: ["9", "8", "7", "12"] },
    { lvl: 1, q: "What colour are mistletoe berries usually?", a: ["White", "Red", "Black", "Blue"] },
    { lvl: 1, q: "How many sides does a hexagon have?", a: ["6", "5", "7", "8"] },
    { lvl: 1, q: "On the first day of Christmas, my true love gave to me…", a: ["A partridge in a pear tree", "Two turtle doves", "Five gold rings", "A golden goose"] },
    { lvl: 1, q: "Which planet is known as the Red Planet?", a: ["Mars", "Venus", "Jupiter", "Mercury"] },
    { lvl: 1, q: "Which fruit is the main ingredient in guacamole?", a: ["Avocado", "Lime", "Pear", "Kiwi"] },
    { lvl: 1, q: "How many players does a football team have on the pitch?", a: ["11", "10", "12", "9"] },
    { lvl: 1, q: "Which Christmas film features a boy called Kevin left behind by his family?", a: ["Home Alone", "Elf", "The Grinch", "Jingle All the Way"] },
    // ---- Level 2 (medium)
    { lvl: 2, q: "Which country gives London the Trafalgar Square Christmas tree every year?", a: ["Norway", "Sweden", "Finland", "Denmark"] },
    { lvl: 2, q: "What is the capital city of Nigeria?", a: ["Abuja", "Lagos", "Ibadan", "Kano"] },
    { lvl: 2, q: "Who wrote 'A Christmas Carol'?", a: ["Charles Dickens", "Jane Austen", "Thomas Hardy", "Lewis Carroll"] },
    { lvl: 2, q: "What is the currency of Nigeria?", a: ["Naira", "Cedi", "Rand", "Shilling"] },
    { lvl: 2, q: "What is the largest ocean on Earth?", a: ["Pacific", "Atlantic", "Indian", "Arctic"] },
    { lvl: 2, q: "Which element has the chemical symbol Fe?", a: ["Iron", "Lead", "Fluorine", "Silver"] },
    { lvl: 2, q: "How many minutes are there in a day?", a: ["1,440", "1,240", "1,400", "1,640"] },
    { lvl: 2, q: "What is the longest river in Africa?", a: ["Nile", "Congo", "Niger", "Zambezi"] },
    { lvl: 2, q: "How many tennis Grand Slam tournaments are there each year?", a: ["4", "3", "5", "6"] },
    { lvl: 2, q: "Jollof rice gets its colour mainly from…", a: ["Tomatoes and peppers", "Saffron", "Turmeric", "Beetroot"] },
    // ---- Level 3 (hard)
    { lvl: 3, q: "Which country invented the Christmas cracker?", a: ["United Kingdom", "Germany", "France", "USA"] },
    { lvl: 3, q: "In what year did Nigeria gain independence?", a: ["1960", "1957", "1963", "1966"] },
    { lvl: 3, q: "What is the smallest bone in the human body?", a: ["Stapes", "Incus", "Malleus", "Patella"] },
    { lvl: 3, q: "Who composed the music for 'The Nutcracker' ballet?", a: ["Tchaikovsky", "Mozart", "Beethoven", "Bach"] },
    { lvl: 3, q: "How many hearts does an octopus have?", a: ["3", "1", "2", "8"] },
    { lvl: 3, q: "Which letter does not appear in the name of any US state?", a: ["Q", "J", "X", "Z"] },
    { lvl: 3, q: "Mount Kilimanjaro is in which country?", a: ["Tanzania", "Kenya", "Uganda", "Ethiopia"] },
    { lvl: 3, q: "Which gas makes up most of the Earth's atmosphere?", a: ["Nitrogen", "Oxygen", "Carbon dioxide", "Argon"] },
  ],

  chase: [
    { q: "What is 7 × 8?", a: ["56", "54", "64"] },
    { q: "Which animal is called 'the ship of the desert'?", a: ["Camel", "Horse", "Elephant"] },
    { q: "Boxing Day falls on which date?", a: ["26 December", "27 December", "24 December"] },
    { q: "Who wrote the Harry Potter books?", a: ["J.K. Rowling", "Roald Dahl", "Enid Blyton"] },
    { q: "How many continents are there?", a: ["7", "6", "5"] },
    { q: "At what temperature does water boil, in Celsius?", a: ["100°", "90°", "120°"] },
    { q: "Which instrument usually has 88 keys?", a: ["Piano", "Organ", "Accordion"] },
    { q: "What is the capital of Ghana?", a: ["Accra", "Kumasi", "Lagos"] },
    { q: "Mix blue and yellow paint and you get…", a: ["Green", "Purple", "Orange"] },
    { q: "What is the closest star to Earth?", a: ["The Sun", "Proxima Centauri", "Sirius"] },
    { q: "How many days are in a leap year?", a: ["366", "365", "364"] },
    { q: "Which sport uses a shuttlecock?", a: ["Badminton", "Squash", "Tennis"] },
    { q: "In a web address, what does 'www' stand for?", a: ["World Wide Web", "World Web Window", "Wide World Web"] },
    { q: "Which country is shaped like a boot?", a: ["Italy", "Spain", "Greece"] },
    { q: "What is the largest planet in our solar system?", a: ["Jupiter", "Saturn", "Neptune"] },
    { q: "How many strings does a standard guitar have?", a: ["6", "4", "7"] },
    { q: "Which month has the fewest days?", a: ["February", "April", "November"] },
    { q: "Egusi soup is made with which seeds?", a: ["Melon seeds", "Sunflower seeds", "Pumpkin seeds"] },
    { q: "What is the snowman called in Disney's 'Frozen'?", a: ["Olaf", "Sven", "Kristoff"] },
    { q: "Which language has the most native speakers?", a: ["Mandarin Chinese", "English", "Spanish"] },
    { q: "How many weeks are in a year?", a: ["52", "50", "48"] },
    { q: "What do bees make?", a: ["Honey", "Silk", "Wax paper"] },
  ],

  catchphrase: [
    { clue: "🌧️🐱🐶", answer: "Raining cats and dogs" },
    { clue: "🧩🎂", answer: "Piece of cake" },
    { clue: "🔨🧊", answer: "Break the ice" },
    { clue: "⏰🪰", answer: "Time flies" },
    { clue: "🥶🦶", answer: "Cold feet" },
    { clue: "🛋️🥔", answer: "Couch potato" },
    { clue: "🧠⛈️", answer: "Brainstorm" },
    { clue: "🧈🪰", answer: "Butterfly" },
    { clue: "🌲🍎", answer: "Pineapple", alt: ["Pine apple"] },
    { clue: "⭐🐟", answer: "Starfish" },
    { clue: "⬆️🌙", answer: "Over the moon" },
    { clue: "❄️⚽", answer: "Snowball" },
    { clue: "⬇️⛅", answer: "Under the weather" },
    { clue: "🏠1️⃣👦", answer: "Home Alone" },
    { clue: "🦶⚽", answer: "Football" },
  ],

  lingo: [
    "ANGEL", "CAROL", "CANDY", "FROST", "MERRY", "HOLLY", "JOLLY", "CHEER", "FEAST",
    "LIGHT", "PARTY", "TOAST", "SANTA", "SLEEP", "STORY", "MAGIC", "CRISP", "GRAVY",
    "SAUCE", "TREAT", "BRAVE", "PLANT", "HOUSE", "MUSIC", "SMILE", "DANCE", "WATCH",
    "PIANO", "LEMON", "GHOST", "TIGER", "OCEAN", "CLOCK",
  ],

  conundrums: [
    "CHRISTMAS", "SNOWFLAKE", "CHOCOLATE", "BREAKFAST", "FIREWORKS",
    "MISTLETOE", "ADVENTURE", "CELEBRATE", "TELEPHONE", "SPRINKLES",
  ],
};
