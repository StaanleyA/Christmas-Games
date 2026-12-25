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

// =====================================================================
//  NEW GAMES. All numbers below are made up or approximate; edit freely.
// =====================================================================

// PRICE IS RIGHT: approximate UK prices in £. Check and update before playing!
window.QUESTIONS.price = [
  { emoji: "🥛", name: "4 pints of semi-skimmed milk", desc: "Supermarket own brand", price: 1.55 },
  { emoji: "🍞", name: "Large white sliced loaf", desc: "800g, supermarket", price: 1.40 },
  { emoji: "🦃", name: "Frozen whole turkey", desc: "About 5kg, supermarket", price: 25 },
  { emoji: "🎄", name: "6ft real Christmas tree", desc: "Nordmann fir, garden centre", price: 55 },
  { emoji: "🍫", name: "Big tub of Christmas chocolates", desc: "About 600g", price: 6 },
  { emoji: "⛽", name: "1 litre of unleaded petrol", desc: "UK average", price: 1.35 },
  { emoji: "🎬", name: "One adult cinema ticket", desc: "UK average, evening", price: 8.50 },
  { emoji: "📮", name: "One first class stamp", desc: "Royal Mail", price: 1.70 },
  { emoji: "🍗", name: "Fried chicken family bucket", desc: "10 pieces", price: 19 },
  { emoji: "☕", name: "Large latte", desc: "High-street coffee chain", price: 3.80 },
  { emoji: "🍚", name: "10kg bag of basmati rice", desc: "Supermarket", price: 18 },
  { emoji: "📺", name: "55-inch 4K smart TV", desc: "Mid-range brand", price: 450 },
];

// POINTLESS: "n" = how many of 100 people gave that answer (0 = pointless!). Made up.
window.QUESTIONS.pointless = [
  { q: "Name a country beginning with the letter M", answers: [
    { a: "Mexico", n: 45 }, { a: "Morocco", n: 20 }, { a: "Malta", n: 18 }, { a: "Malaysia", n: 12 }, { a: "Madagascar", n: 10 },
    { a: "Monaco", n: 8 }, { a: "Mauritius", n: 7 }, { a: "Mali", n: 6 }, { a: "Maldives", n: 6 }, { a: "Mongolia", n: 5 },
    { a: "Mozambique", n: 4 }, { a: "Myanmar", n: 3, alt: ["Burma"] }, { a: "Malawi", n: 3 }, { a: "Moldova", n: 2 }, { a: "Montenegro", n: 2 },
    { a: "Mauritania", n: 1 }, { a: "Micronesia", n: 0 }, { a: "Marshall Islands", n: 0 } ] },
  { q: "Name one of Santa's reindeer (not Rudolph)", answers: [
    { a: "Dasher", n: 30 }, { a: "Dancer", n: 25 }, { a: "Cupid", n: 22 }, { a: "Prancer", n: 20 }, { a: "Vixen", n: 18 },
    { a: "Comet", n: 15 }, { a: "Blitzen", n: 12 }, { a: "Donner", n: 8, alt: ["Donder"] } ] },
  { q: "Name a London Underground line", answers: [
    { a: "Central", n: 40 }, { a: "Northern", n: 35 }, { a: "Victoria", n: 30 }, { a: "Circle", n: 30 }, { a: "Jubilee", n: 28 },
    { a: "Piccadilly", n: 25 }, { a: "District", n: 22 }, { a: "Elizabeth", n: 18 }, { a: "Bakerloo", n: 15 }, { a: "Metropolitan", n: 12 },
    { a: "Hammersmith & City", n: 6, alt: ["Hammersmith and City", "Hammersmith"] }, { a: "Waterloo & City", n: 3, alt: ["Waterloo and City", "Waterloo"] } ] },
  { q: "Name one of Nigeria's 36 states", answers: [
    { a: "Lagos", n: 60 }, { a: "Ogun", n: 15 }, { a: "Oyo", n: 14 }, { a: "Kano", n: 12 }, { a: "Rivers", n: 10 }, { a: "Enugu", n: 9 },
    { a: "Anambra", n: 8 }, { a: "Delta", n: 8 }, { a: "Edo", n: 7 }, { a: "Imo", n: 6 }, { a: "Kaduna", n: 6 }, { a: "Ondo", n: 5 },
    { a: "Osun", n: 4 }, { a: "Abia", n: 4 }, { a: "Ekiti", n: 3 }, { a: "Cross River", n: 3 }, { a: "Akwa Ibom", n: 3 }, { a: "Benue", n: 2 },
    { a: "Plateau", n: 2 }, { a: "Borno", n: 2 }, { a: "Kwara", n: 2 }, { a: "Bayelsa", n: 2 }, { a: "Adamawa", n: 1 }, { a: "Ebonyi", n: 1 },
    { a: "Kogi", n: 1 }, { a: "Niger", n: 1 }, { a: "Sokoto", n: 1 }, { a: "Bauchi", n: 1 }, { a: "Katsina", n: 1 }, { a: "Gombe", n: 0 },
    { a: "Jigawa", n: 0 }, { a: "Kebbi", n: 0 }, { a: "Nasarawa", n: 0 }, { a: "Taraba", n: 0 }, { a: "Yobe", n: 0 }, { a: "Zamfara", n: 0 } ] },
  { q: "Name a planet in our solar system (not Earth)", answers: [
    { a: "Mars", n: 50 }, { a: "Jupiter", n: 40 }, { a: "Saturn", n: 35 }, { a: "Venus", n: 25 }, { a: "Mercury", n: 20 },
    { a: "Neptune", n: 15 }, { a: "Uranus", n: 12 } ] },
  { q: "Name an actor who has played James Bond in a film", answers: [
    { a: "Daniel Craig", n: 50, alt: ["Craig"] }, { a: "Sean Connery", n: 45, alt: ["Connery"] }, { a: "Roger Moore", n: 35, alt: ["Moore"] },
    { a: "Pierce Brosnan", n: 30, alt: ["Brosnan"] }, { a: "Timothy Dalton", n: 8, alt: ["Dalton"] }, { a: "George Lazenby", n: 2, alt: ["Lazenby"] },
    { a: "David Niven", n: 0, alt: ["Niven"] } ] },
  { q: "Name a colour of the rainbow", answers: [
    { a: "Red", n: 50 }, { a: "Blue", n: 45 }, { a: "Green", n: 40 }, { a: "Orange", n: 35 }, { a: "Yellow", n: 35 },
    { a: "Violet", n: 15 }, { a: "Indigo", n: 10 } ] },
];

// 1% CLUB: "pct" = share of people expected to get it right. Correct answer FIRST.
window.QUESTIONS.onepct = [
  { pct: 90, q: "What comes next? 2, 4, 6, 8, …", a: ["10", "9", "12", "16"] },
  { pct: 80, q: "Which word can you make by rearranging the letters of LISTEN?", a: ["SILENT", "LENTIL", "STOLEN", "LINENS"] },
  { pct: 70, q: "A £20 jumper is reduced by 25%. What does it cost now?", a: ["£15", "£5", "£16", "£18"] },
  { pct: 60, q: "In a race, you overtake the person in 2nd place. What position are you in now?", a: ["2nd", "1st", "3rd", "Last"] },
  { pct: 50, q: "How many months of the year have 28 days?", a: ["12", "1", "2", "11"] },
  { pct: 40, q: "What is half of a quarter?", a: ["An eighth", "A half", "A sixth", "A quarter"] },
  { pct: 30, q: "What comes next? 1, 1, 2, 3, 5, 8, …", a: ["13", "11", "10", "16"] },
  { pct: 20, q: "A bat and a ball cost £1.10 in total. The bat costs £1 more than the ball. How much is the ball?", a: ["5p", "10p", "1p", "15p"] },
  { pct: 10, q: "5 machines take 5 minutes to make 5 widgets. How long do 100 machines take to make 100 widgets?", a: ["5 minutes", "100 minutes", "20 minutes", "1 minute"] },
  { pct: 5, q: "A clock shows 3:15. What is the angle between the hour hand and the minute hand?", a: ["7.5°", "0°", "15°", "22.5°"] },
  { pct: 1, q: "What letter comes next? O, T, T, F, F, S, S, E, …", a: ["N", "T", "E", "O"] },
];

// FAMILY FORTUNES: "We asked 100 people…". Numbers made up. "alt" = other accepted wordings.
window.QUESTIONS.fortunes = [
  { q: "Name something you'd find in a Christmas stocking", answers: [
    { a: "Chocolate", n: 30, alt: ["Chocolates", "Selection box"] }, { a: "Satsuma", n: 20, alt: ["Orange", "Clementine", "Tangerine"] },
    { a: "Socks", n: 14 }, { a: "Toy", n: 12, alt: ["Toys"] }, { a: "Sweets", n: 10, alt: ["Candy"] }, { a: "Money", n: 6, alt: ["Cash", "Coins"] } ] },
  { q: "Name something people do on Boxing Day", answers: [
    { a: "Eat leftovers", n: 28, alt: ["Leftovers", "Eat"] }, { a: "Go shopping", n: 24, alt: ["Shopping", "Sales"] },
    { a: "Watch football", n: 16, alt: ["Football"] }, { a: "Go for a walk", n: 12, alt: ["Walk"] }, { a: "Sleep", n: 10, alt: ["Nap", "Rest"] },
    { a: "Visit family", n: 6, alt: ["Family"] } ] },
  { q: "Name a popular Christmas film", answers: [
    { a: "Home Alone", n: 35 }, { a: "Elf", n: 22 }, { a: "The Grinch", n: 12, alt: ["Grinch"] }, { a: "Love Actually", n: 10 },
    { a: "Miracle on 34th Street", n: 6, alt: ["Miracle"] }, { a: "The Polar Express", n: 5, alt: ["Polar Express"] } ] },
  { q: "Name something you'd find at a Nigerian party", answers: [
    { a: "Jollof rice", n: 40, alt: ["Jollof"] }, { a: "Music", n: 18, alt: ["DJ", "Afrobeats"] }, { a: "Small chops", n: 12, alt: ["Puff puff"] },
    { a: "Aso ebi", n: 10, alt: ["Asoebi", "Matching outfits"] }, { a: "Dancing", n: 8, alt: ["Dance"] }, { a: "Spraying money", n: 6, alt: ["Money", "Spraying"] } ] },
  { q: "Name something people make a New Year's resolution about", answers: [
    { a: "Exercise", n: 30, alt: ["Gym", "Fitness", "Get fit"] }, { a: "Diet", n: 25, alt: ["Lose weight", "Eat healthy", "Weight"] },
    { a: "Quit smoking", n: 12, alt: ["Smoking"] }, { a: "Save money", n: 10, alt: ["Money", "Saving"] }, { a: "Drink less", n: 8, alt: ["Alcohol", "Drinking"] },
    { a: "Read more", n: 5, alt: ["Reading", "Books"] } ] },
  { q: "Name something that's red", answers: [
    { a: "Santa's suit", n: 22, alt: ["Santa", "Father Christmas"] }, { a: "Fire engine", n: 20, alt: ["Fire truck"] }, { a: "Apple", n: 15 },
    { a: "Strawberry", n: 12 }, { a: "Rose", n: 10 }, { a: "Post box", n: 8, alt: ["Postbox", "Letter box"] }, { a: "Tomato", n: 7 } ] },
];

// BLANKETY BLANK: everyone fills the blank; you score for matching other players. Use ___ for the blank.
window.QUESTIONS.blankety = [
  "Grandad was so tired after Christmas dinner, he fell asleep in the ___.",
  "Santa got stuck in the chimney because he ate too many ___.",
  "Mum's secret ingredient in her jollof rice is ___.",
  "The worst Christmas present ever is a pair of ___.",
  "I knew the party was a success when Uncle started dancing on the ___.",
  "The reindeer went on strike because Santa forgot to give them ___.",
  "My New Year's resolution is to stop eating ___.",
  "Auntie always brings ___ to every family party.",
  "The elves got caught stealing ___ from the workshop.",
  "The best thing about Boxing Day is the ___.",
];

// HANGMAN: words or phrases (letters and spaces only).
window.QUESTIONS.hangman = [
  "MINCE PIES", "JINGLE BELLS", "CHRISTMAS CRACKER", "SNOWMAN", "BOXING DAY", "JOLLOF RICE", "ROAST POTATOES",
  "STOCKING FILLER", "WINTER WONDERLAND", "SILENT NIGHT", "REINDEER", "MISTLETOE", "FAIRY LIGHTS", "SECRET SANTA",
];

// GUESS THE COUNTRY: 5 facts, hardest first. "alt" = other accepted names.
window.QUESTIONS.countries = [
  { name: "Japan", flag: "🇯🇵", facts: [
    "It is made up of thousands of islands, but four main ones.",
    "Its parliament is called the Diet.",
    "Its highest mountain is a volcano that is still classed as active.",
    "It gave the world sushi, karaoke and the bullet train.",
    "Its capital is Tokyo." ] },
  { name: "Brazil", flag: "🇧🇷", facts: [
    "It borders every country in South America except two.",
    "It is the world's biggest producer of coffee.",
    "Its people speak Portuguese.",
    "It has won the men's football World Cup five times.",
    "Rio de Janeiro holds its famous carnival." ] },
  { name: "Egypt", flag: "🇪🇬", facts: [
    "Most of its people live within a few miles of one river.",
    "Its currency is called the pound.",
    "The Suez Canal runs through it.",
    "Its capital, Cairo, is one of Africa's biggest cities.",
    "It is home to the pyramids of Giza." ] },
  { name: "Australia", flag: "🇦🇺", facts: [
    "Its capital city was purpose-built because two rival cities couldn't agree.",
    "It has more than 10,000 beaches.",
    "The Great Barrier Reef is off its coast.",
    "It is a country that covers a whole continent.",
    "Kangaroos and koalas live here." ] },
  { name: "Ghana", flag: "🇬🇭", facts: [
    "One of the world's largest man-made lakes, Lake Volta, is here.",
    "In 1957 it became the first country south of the Sahara to win independence from colonial rule.",
    "It used to be called the Gold Coast.",
    "Its jollof rivalry with Nigeria is legendary.",
    "Its capital is Accra." ] },
  { name: "Canada", flag: "🇨🇦", facts: [
    "It has the longest coastline of any country in the world.",
    "It has two official languages.",
    "It produces most of the world's maple syrup.",
    "Its national police, the Mounties, wear red jackets.",
    "Its capital is Ottawa and its biggest city is Toronto." ] },
  { name: "Italy", flag: "🇮🇹", facts: [
    "Two other independent countries sit completely inside its borders.",
    "It has more UNESCO World Heritage Sites than any other country.",
    "Its flag is green, white and red.",
    "Pizza and pasta come from here.",
    "On a map, it is shaped like a boot." ] },
  { name: "India", flag: "🇮🇳", facts: [
    "It officially recognises 22 languages.",
    "Since 2023 it has had the biggest population of any country.",
    "The game that became chess is thought to have started here.",
    "The Taj Mahal is here.",
    "Its capital is New Delhi." ] },
  { name: "Spain", flag: "🇪🇸", facts: [
    "Two of its cities are on the African mainland.",
    "One of its towns holds a festival where people throw tomatoes at each other.",
    "Paella comes from here.",
    "Real Madrid and Barcelona play here.",
    "Its capital is Madrid." ] },
  { name: "Mexico", flag: "🇲🇽", facts: [
    "Ancient civilisations here were drinking chocolate thousands of years ago.",
    "It has more Spanish speakers than any other country.",
    "It celebrates the Day of the Dead.",
    "Tacos and tequila come from here.",
    "It shares a long border with the USA." ] },
  { name: "Nigeria", flag: "🇳🇬", facts: [
    "Its capital moved inland in 1991.",
    "Its film industry makes more films each year than Hollywood.",
    "Its currency is the naira.",
    "It has the biggest population in Africa.",
    "It is home to Lagos, Afrobeats and the Super Eagles." ] },
  { name: "France", flag: "🇫🇷", facts: [
    "Thanks to its overseas territories, it covers more time zones than any other country.",
    "It is the most visited country in the world.",
    "The croissant is one of its most famous foods.",
    "The Eiffel Tower is here.",
    "Its capital is Paris." ] },
];

// MASTERMIND: quick-fire, 3 options, correct answer FIRST. The game also uses the Chase and Millionaire questions.
window.QUESTIONS.mastermind = [
  { q: "What is the capital of France?", a: ["Paris", "Lyon", "Marseille"] },
  { q: "How many legs does a spider have?", a: ["8", "6", "10"] },
  { q: "What is the chemical symbol for gold?", a: ["Au", "Ag", "Gd"] },
  { q: "Which planet is closest to the Sun?", a: ["Mercury", "Venus", "Mars"] },
  { q: "What is 12 × 12?", a: ["144", "124", "132"] },
  { q: "Who painted the Mona Lisa?", a: ["Leonardo da Vinci", "Michelangelo", "Raphael"] },
  { q: "What is the largest mammal?", a: ["Blue whale", "Elephant", "Giraffe"] },
  { q: "Which language is spoken in Brazil?", a: ["Portuguese", "Spanish", "French"] },
  { q: "What is the capital of Scotland?", a: ["Edinburgh", "Glasgow", "Aberdeen"] },
  { q: "At what temperature does water freeze, in Celsius?", a: ["0°", "32°", "-10°"] },
  { q: "In which year did World War II end?", a: ["1945", "1944", "1939"] },
  { q: "What is the largest country by area?", a: ["Russia", "Canada", "China"] },
  { q: "Which organ pumps blood around the body?", a: ["Heart", "Liver", "Lungs"] },
  { q: "What is the square root of 81?", a: ["9", "8", "7"] },
  { q: "Who was the first person to walk on the Moon?", a: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin"] },
  { q: "Which ocean lies between Africa and Australia?", a: ["Indian", "Atlantic", "Pacific"] },
  { q: "What is the main ingredient in hummus?", a: ["Chickpeas", "Lentils", "Peas"] },
  { q: "How many hours are there in a week?", a: ["168", "148", "186"] },
  { q: "What is the hardest natural substance?", a: ["Diamond", "Quartz", "Granite"] },
  { q: "What is the capital of Kenya?", a: ["Nairobi", "Mombasa", "Kampala"] },
  { q: "Which gas do plants take in from the air?", a: ["Carbon dioxide", "Oxygen", "Nitrogen"] },
  { q: "What is a baby kangaroo called?", a: ["Joey", "Cub", "Kid"] },
  { q: "How many players does a netball team have on court?", a: ["7", "6", "9"] },
  { q: "What colour is an emerald?", a: ["Green", "Blue", "Red"] },
  { q: "What is the fairy called in Peter Pan?", a: ["Tinker Bell", "Wendy", "Tiger Lily"] },
  { q: "What is 15% of 200?", a: ["30", "15", "20"] },
  { q: "Which country is home to the kiwi bird?", a: ["New Zealand", "Australia", "South Africa"] },
  { q: "Who wrote 'Romeo and Juliet'?", a: ["William Shakespeare", "Charles Dickens", "Geoffrey Chaucer"] },
  { q: "What is the capital of Japan?", a: ["Tokyo", "Kyoto", "Osaka"] },
  { q: "How many bones are in an adult human body?", a: ["206", "186", "226"] },
  { q: "What is the currency of Japan?", a: ["Yen", "Won", "Yuan"] },
  { q: "Which bird is a symbol of peace?", a: ["Dove", "Eagle", "Robin"] },
  { q: "What is a word that reads the same backwards called?", a: ["Palindrome", "Anagram", "Acronym"] },
  { q: "What is the smallest continent?", a: ["Australia", "Europe", "Antarctica"] },
  { q: "What is the capital of Spain?", a: ["Madrid", "Barcelona", "Seville"] },
  { q: "Which blood type is known as the universal donor?", a: ["O negative", "AB positive", "A positive"] },
  { q: "How many minutes are in an hour and a half?", a: ["90", "80", "100"] },
  { q: "What colour do you get mixing red and white?", a: ["Pink", "Purple", "Orange"] },
  { q: "What is the great bell in London's Elizabeth Tower called?", a: ["Big Ben", "Great Tom", "Old Bailey"] },
  { q: "Which sport is played at Wimbledon?", a: ["Tennis", "Cricket", "Golf"] },
];

// =====================================================================
//  EXTRA QUESTIONS (added to the banks above)
// =====================================================================
const QX = window.QUESTIONS;

QX.millionaire.push(
  { lvl: 1, q: "Which animal is known as the 'King of the Jungle'?", a: ["Lion", "Tiger", "Elephant", "Gorilla"] },
  { lvl: 1, q: "What colour is a ripe banana?", a: ["Yellow", "Green", "Red", "Purple"] },
  { lvl: 1, q: "How many days are there in a week?", a: ["7", "5", "6", "8"] },
  { lvl: 1, q: "What do caterpillars turn into?", a: ["Butterflies", "Beetles", "Bees", "Spiders"] },
  { lvl: 1, q: "Which shape has four equal sides and four right angles?", a: ["Square", "Rectangle", "Triangle", "Pentagon"] },
  { lvl: 1, q: "What is the opposite of 'hot'?", a: ["Cold", "Warm", "Wet", "Dry"] },
  { lvl: 1, q: "What is traditionally left out for Santa in the UK?", a: ["A mince pie", "A cupcake", "A doughnut", "A pancake"] },
  { lvl: 1, q: "Which sense do you use your nose for?", a: ["Smell", "Taste", "Touch", "Hearing"] },
  { lvl: 1, q: "What is 10 + 15?", a: ["25", "20", "30", "35"] },
  { lvl: 1, q: "London is the capital of which country?", a: ["United Kingdom", "France", "Ireland", "Australia"] },
  { lvl: 1, q: "What is the name of the cowboy toy in 'Toy Story'?", a: ["Woody", "Buzz", "Rex", "Jessie"] },
  { lvl: 1, q: "How many wheels does a tricycle have?", a: ["3", "2", "4", "1"] },
  { lvl: 2, q: "What is the capital of Australia?", a: ["Canberra", "Sydney", "Melbourne", "Perth"] },
  { lvl: 2, q: "Who was South Africa's first Black president?", a: ["Nelson Mandela", "Thabo Mbeki", "Jacob Zuma", "Desmond Tutu"] },
  { lvl: 2, q: "Which country hosted the 2012 Summer Olympics?", a: ["United Kingdom", "China", "Brazil", "Greece"] },
  { lvl: 2, q: "How many strings does a violin have?", a: ["4", "5", "6", "3"] },
  { lvl: 2, q: "Which vitamin do we mainly get from sunlight?", a: ["Vitamin D", "Vitamin C", "Vitamin A", "Vitamin B12"] },
  { lvl: 2, q: "Which famous ship sank on its first voyage in 1912?", a: ["Titanic", "Lusitania", "Mary Rose", "Britannic"] },
  { lvl: 2, q: "What is the largest desert in Africa?", a: ["Sahara", "Kalahari", "Namib", "Gobi"] },
  { lvl: 2, q: "In which city is the Colosseum?", a: ["Rome", "Athens", "Paris", "Madrid"] },
  { lvl: 2, q: "What is the main language spoken in Argentina?", a: ["Spanish", "Portuguese", "Italian", "English"] },
  { lvl: 2, q: "How many players does a rugby union team have on the pitch?", a: ["15", "13", "11", "12"] },
  { lvl: 2, q: "Which Nigerian star released the album 'Made in Lagos'?", a: ["Wizkid", "Burna Boy", "Davido", "Tiwa Savage"] },
  { lvl: 2, q: "Which is the hottest planet in our solar system?", a: ["Venus", "Mercury", "Mars", "Jupiter"] },
  { lvl: 2, q: "Which metal is a liquid at room temperature?", a: ["Mercury", "Lead", "Tin", "Aluminium"] },
  { lvl: 2, q: "Who wrote the novel 'Things Fall Apart'?", a: ["Chinua Achebe", "Wole Soyinka", "Chimamanda Ngozi Adichie", "Ben Okri"] },
  { lvl: 2, q: "What is the currency of South Africa?", a: ["Rand", "Naira", "Shilling", "Cedi"] },
  { lvl: 2, q: "What is the capital of Canada?", a: ["Ottawa", "Toronto", "Vancouver", "Montreal"] },
  { lvl: 3, q: "Which element has the atomic number 1?", a: ["Hydrogen", "Helium", "Oxygen", "Carbon"] },
  { lvl: 3, q: "In which year did the Berlin Wall fall?", a: ["1989", "1991", "1987", "1985"] },
  { lvl: 3, q: "Who was the first African to win the Nobel Prize in Literature?", a: ["Wole Soyinka", "Chinua Achebe", "Ben Okri", "Nadine Gordimer"] },
  { lvl: 3, q: "What is the longest bone in the human body?", a: ["Femur", "Tibia", "Humerus", "Fibula"] },
  { lvl: 3, q: "Which planet has the shortest day?", a: ["Jupiter", "Earth", "Mercury", "Mars"] },
  { lvl: 3, q: "What is the chemical formula for table salt?", a: ["NaCl", "KCl", "NaOH", "CaCO3"] },
  { lvl: 3, q: "Who painted the ceiling of the Sistine Chapel?", a: ["Michelangelo", "Leonardo da Vinci", "Raphael", "Donatello"] },
  { lvl: 3, q: "Which is the only mammal capable of true flight?", a: ["Bat", "Flying squirrel", "Sugar glider", "Flying lemur"] },
  { lvl: 3, q: "In which year did humans first land on the Moon?", a: ["1969", "1965", "1971", "1967"] },
  { lvl: 3, q: "What is the largest organ of the human body?", a: ["Skin", "Liver", "Brain", "Lungs"] },
  { lvl: 3, q: "Which is the deepest ocean?", a: ["Pacific", "Atlantic", "Indian", "Southern"] },
  { lvl: 3, q: "How many sides does a dodecagon have?", a: ["12", "10", "11", "20"] },
);

QX.chase.push(
  { q: "What is the capital of Italy?", a: ["Rome", "Milan", "Venice"] },
  { q: "How many teaspoons make a tablespoon?", a: ["3", "2", "4"] },
  { q: "Which fruit has its seeds on the outside?", a: ["Strawberry", "Raspberry", "Kiwi"] },
  { q: "What is a group of lions called?", a: ["A pride", "A pack", "A herd"] },
  { q: "What is the tallest animal in the world?", a: ["Giraffe", "Elephant", "Camel"] },
  { q: "What is the capital of Ireland?", a: ["Dublin", "Cork", "Galway"] },
  { q: "How many sides does an octagon have?", a: ["8", "6", "10"] },
  { q: "Which planet is famous for its rings?", a: ["Saturn", "Mars", "Venus"] },
  { q: "Who wrote 'Charlie and the Chocolate Factory'?", a: ["Roald Dahl", "J.K. Rowling", "David Walliams"] },
  { q: "What is Scotland's national animal?", a: ["Unicorn", "Lion", "Stag"] },
  { q: "What is a baby cat called?", a: ["Kitten", "Cub", "Pup"] },
  { q: "In which country is the Taj Mahal?", a: ["India", "Pakistan", "Nepal"] },
  { q: "What is 9 × 9?", a: ["81", "72", "99"] },
  { q: "Which colour is NOT on the Nigerian flag?", a: ["Red", "Green", "White"] },
  { q: "What is the biggest city in Nigeria?", a: ["Lagos", "Abuja", "Kano"] },
  { q: "Which drink is made from fermented grapes?", a: ["Wine", "Beer", "Cider"] },
  { q: "What is the plural of 'mouse'?", a: ["Mice", "Mouses", "Meese"] },
  { q: "How many weeks are in a fortnight?", a: ["2", "4", "1"] },
  { q: "What is the bear called in 'The Jungle Book'?", a: ["Baloo", "Paddington", "Rupert"] },
  { q: "Which body part has a pupil and an iris?", a: ["Eye", "Ear", "Tongue"] },
  { q: "What does a thermometer measure?", a: ["Temperature", "Pressure", "Speed"] },
  { q: "Which sea creature has eight arms?", a: ["Octopus", "Crab", "Jellyfish"] },
  { q: "Which detective lived at 221B Baker Street?", a: ["Sherlock Holmes", "Hercule Poirot", "Miss Marple"] },
  { q: "What is the capital of Germany?", a: ["Berlin", "Munich", "Frankfurt"] },
  { q: "Which bird is famous for copying human speech?", a: ["Parrot", "Pigeon", "Owl"] },
  { q: "What colour do you get mixing red and yellow?", a: ["Orange", "Purple", "Brown"] },
  { q: "How many minutes are in two hours?", a: ["120", "100", "200"] },
  { q: "Which country's football team is called the Super Eagles?", a: ["Nigeria", "Ghana", "Cameroon"] },
  { q: "What is the opposite of 'ancient'?", a: ["Modern", "Old", "Antique"] },
  { q: "What is the currency of the USA?", a: ["Dollar", "Euro", "Peso"] },
);

QX.catchphrase.push(
  { clue: "🦁👑", answer: "The Lion King", alt: ["Lion King"] },
  { clue: "🍎👁️", answer: "Apple of my eye" },
  { clue: "🐘🏠", answer: "Elephant in the room" },
  { clue: "🍯🌙", answer: "Honeymoon" },
  { clue: "🔥🪵", answer: "Firewood" },
  { clue: "🐟🍟", answer: "Fish and chips" },
  { clue: "⏰⬆️", answer: "Time's up", alt: ["Times up", "Time up"] },
  { clue: "🐝👑", answer: "Queen bee" },
  { clue: "🍒🔝", answer: "Cherry on top" },
  { clue: "🐔🥚", answer: "Chicken and egg" },
  { clue: "🌶️🍫", answer: "Hot chocolate" },
  { clue: "🥶🦃", answer: "Cold turkey" },
  { clue: "🌙🚶", answer: "Moonwalk", alt: ["Moon walk"] },
  { clue: "❄️🌍", answer: "Snow globe", alt: ["Snowglobe"] },
  { clue: "📚🐛", answer: "Bookworm", alt: ["Book worm"] },
  { clue: "🦶🖨️", answer: "Footprint", alt: ["Foot print"] },
  { clue: "☀️🌻", answer: "Sunflower", alt: ["Sun flower"] },
  { clue: "🌧️🎀", answer: "Rainbow", alt: ["Rain bow"] },
);

QX.lingo.push(
  "APPLE", "BEACH", "BREAD", "CHAIR", "CLOUD", "DREAM", "EARTH", "FLAME", "GLASS", "GRAPE", "HAPPY", "HEART", "HONEY",
  "JUICE", "KNIFE", "LAUGH", "MONEY", "NIGHT", "OLIVE", "PEACH", "QUEEN", "RIVER", "SHEEP", "SPOON", "STORM", "SUGAR",
  "TABLE", "TRAIN", "WATER", "ZEBRA", "SNAKE", "BRUSH", "CROWN", "DRINK",
);

QX.conundrums.push(
  "CHAMPIONS", "BUTTERFLY", "DANGEROUS", "DIFFERENT", "EDUCATION", "FURNITURE", "HAPPINESS", "IMPORTANT",
  "KNOWLEDGE", "MOUNTAINS", "NEWSPAPER", "PINEAPPLE", "TRIANGLES", "UMBRELLAS", "VEGETABLE", "WONDERFUL",
);

QX.price.push(
  { emoji: "🥚", name: "6 free-range eggs", desc: "Medium, supermarket", price: 2.00 },
  { emoji: "🍌", name: "One loose banana", desc: "Supermarket", price: 0.20 },
  { emoji: "🍕", name: "Large takeaway pizza", desc: "Big chain, one topping", price: 22 },
  { emoji: "🎢", name: "Adult day ticket to a big UK theme park", desc: "Bought on the gate", price: 65 },
  { emoji: "🚗", name: "Filling a car with 50 litres of petrol", desc: "UK average", price: 68 },
  { emoji: "🍔", name: "Fast-food burger meal", desc: "Medium size", price: 7.50 },
  { emoji: "🧻", name: "9 rolls of toilet paper", desc: "Supermarket own brand", price: 4.50 },
  { emoji: "🎮", name: "A brand-new big video game", desc: "Standard edition", price: 70 },
  { emoji: "🍾", name: "A bottle of supermarket prosecco", desc: "75cl", price: 8 },
  { emoji: "📱", name: "The newest standard iPhone", desc: "Base model, bought from Apple", price: 799 },
  { emoji: "🧥", name: "A Christmas jumper", desc: "High-street shop", price: 25 },
  { emoji: "🥧", name: "Box of 6 mince pies", desc: "Supermarket own brand", price: 1.50 },
  { emoji: "🍵", name: "Box of 80 tea bags", desc: "Supermarket own brand", price: 2.50 },
);

QX.pointless.push(
  { q: "Name a vegetable often served with Christmas dinner", answers: [
    { a: "Potatoes", n: 60, alt: ["Roast potatoes", "Roasties", "Potato"] }, { a: "Carrots", n: 45, alt: ["Carrot"] }, { a: "Brussels sprouts", n: 40, alt: ["Sprouts"] },
    { a: "Parsnips", n: 35, alt: ["Parsnip"] }, { a: "Peas", n: 15 }, { a: "Red cabbage", n: 10, alt: ["Cabbage"] }, { a: "Broccoli", n: 8 },
    { a: "Cauliflower", n: 6, alt: ["Cauliflower cheese"] }, { a: "Swede", n: 3 }, { a: "Green beans", n: 3, alt: ["Beans"] }, { a: "Leeks", n: 1, alt: ["Leek"] },
    { a: "Kale", n: 1 }, { a: "Celeriac", n: 0 } ] },
  { q: "Name a country in Africa", answers: [
    { a: "Nigeria", n: 40 }, { a: "Egypt", n: 35 }, { a: "South Africa", n: 33 }, { a: "Ghana", n: 30 }, { a: "Kenya", n: 28 }, { a: "Morocco", n: 15 },
    { a: "Ethiopia", n: 12 }, { a: "Uganda", n: 8 }, { a: "Zimbabwe", n: 7 }, { a: "Tanzania", n: 6 }, { a: "Cameroon", n: 6 }, { a: "Senegal", n: 5 },
    { a: "Sierra Leone", n: 4 }, { a: "Algeria", n: 4 }, { a: "Tunisia", n: 3 }, { a: "Libya", n: 3 }, { a: "Rwanda", n: 3 }, { a: "Madagascar", n: 3 },
    { a: "Angola", n: 2 }, { a: "Zambia", n: 2 }, { a: "Somalia", n: 2 }, { a: "Sudan", n: 2 }, { a: "Mali", n: 2 }, { a: "Botswana", n: 2 }, { a: "Namibia", n: 2 },
    { a: "Gambia", n: 2, alt: ["The Gambia"] }, { a: "Congo", n: 2, alt: ["DR Congo", "DRC", "Democratic Republic of the Congo", "Republic of the Congo"] },
    { a: "Mozambique", n: 1 }, { a: "Liberia", n: 1 }, { a: "Ivory Coast", n: 1, alt: ["Cote d'Ivoire"] }, { a: "Malawi", n: 1 }, { a: "Niger", n: 1 },
    { a: "Chad", n: 1 }, { a: "Togo", n: 1 }, { a: "Benin", n: 1 }, { a: "Mauritius", n: 1 }, { a: "Burkina Faso", n: 0 }, { a: "Eritrea", n: 0 },
    { a: "Djibouti", n: 0 }, { a: "Gabon", n: 0 }, { a: "Lesotho", n: 0 }, { a: "Eswatini", n: 0, alt: ["Swaziland"] }, { a: "Mauritania", n: 0 },
    { a: "Burundi", n: 0 }, { a: "Comoros", n: 0 }, { a: "Cape Verde", n: 0, alt: ["Cabo Verde"] }, { a: "Seychelles", n: 0 }, { a: "South Sudan", n: 0 },
    { a: "Guinea", n: 0 }, { a: "Guinea-Bissau", n: 0, alt: ["Guinea Bissau"] }, { a: "Equatorial Guinea", n: 0 }, { a: "Central African Republic", n: 0, alt: ["CAR"] },
    { a: "Sao Tome and Principe", n: 0, alt: ["Sao Tome"] } ] },
  { q: "Name a Disney animated film (not Pixar)", answers: [
    { a: "Frozen", n: 40 }, { a: "The Lion King", n: 38, alt: ["Lion King"] }, { a: "Aladdin", n: 22 }, { a: "Beauty and the Beast", n: 20 }, { a: "Cinderella", n: 18 },
    { a: "Moana", n: 15 }, { a: "Snow White", n: 15, alt: ["Snow White and the Seven Dwarfs"] }, { a: "The Little Mermaid", n: 14, alt: ["Little Mermaid"] },
    { a: "Encanto", n: 12 }, { a: "Tangled", n: 10 }, { a: "Mulan", n: 9 }, { a: "Bambi", n: 8 }, { a: "Dumbo", n: 7 }, { a: "Pinocchio", n: 7 },
    { a: "Peter Pan", n: 6 }, { a: "Lilo & Stitch", n: 6, alt: ["Lilo and Stitch"] }, { a: "The Jungle Book", n: 6, alt: ["Jungle Book"] }, { a: "Zootopia", n: 5, alt: ["Zootropolis"] },
    { a: "Sleeping Beauty", n: 5 }, { a: "101 Dalmatians", n: 4, alt: ["One Hundred and One Dalmatians", "Dalmatians"] }, { a: "Pocahontas", n: 4 }, { a: "Hercules", n: 4 },
    { a: "Tarzan", n: 4 }, { a: "Lady and the Tramp", n: 3 }, { a: "The Princess and the Frog", n: 3, alt: ["Princess and the Frog"] }, { a: "Wreck-It Ralph", n: 3, alt: ["Wreck It Ralph"] },
    { a: "Robin Hood", n: 2 }, { a: "The Aristocats", n: 2, alt: ["Aristocats"] }, { a: "Big Hero 6", n: 2 }, { a: "Fantasia", n: 2 }, { a: "The Rescuers", n: 1, alt: ["Rescuers"] },
    { a: "The Emperor's New Groove", n: 1, alt: ["Emperors New Groove"] }, { a: "Bolt", n: 1 }, { a: "Wish", n: 1 }, { a: "Raya and the Last Dragon", n: 1, alt: ["Raya"] },
    { a: "Treasure Planet", n: 0 }, { a: "Atlantis: The Lost Empire", n: 0, alt: ["Atlantis"] }, { a: "Brother Bear", n: 0 }, { a: "Home on the Range", n: 0 },
    { a: "Chicken Little", n: 0 }, { a: "Meet the Robinsons", n: 0 }, { a: "The Black Cauldron", n: 0, alt: ["Black Cauldron"] }, { a: "Oliver & Company", n: 0, alt: ["Oliver and Company"] },
    { a: "Strange World", n: 0 } ] },
  { q: "Name a breed of dog", answers: [
    { a: "Labrador", n: 35 }, { a: "German Shepherd", n: 25, alt: ["Alsatian"] }, { a: "Poodle", n: 20 }, { a: "Golden Retriever", n: 18, alt: ["Retriever"] },
    { a: "Bulldog", n: 15 }, { a: "Pug", n: 14 }, { a: "Chihuahua", n: 14 }, { a: "Dachshund", n: 10, alt: ["Sausage dog"] }, { a: "Husky", n: 10 },
    { a: "Rottweiler", n: 9 }, { a: "Beagle", n: 9 }, { a: "Dalmatian", n: 8 }, { a: "Jack Russell", n: 8 }, { a: "Spaniel", n: 8, alt: ["Cocker Spaniel", "Springer Spaniel"] },
    { a: "Staffordshire Bull Terrier", n: 7, alt: ["Staffy", "Staffie"] }, { a: "French Bulldog", n: 6, alt: ["Frenchie"] }, { a: "Border Collie", n: 6, alt: ["Collie"] },
    { a: "Boxer", n: 6 }, { a: "Great Dane", n: 5 }, { a: "Shih Tzu", n: 5 }, { a: "Yorkshire Terrier", n: 5, alt: ["Yorkie"] }, { a: "Doberman", n: 5 },
    { a: "Greyhound", n: 5 }, { a: "Pomeranian", n: 4 }, { a: "Whippet", n: 3 }, { a: "Corgi", n: 3 }, { a: "Saint Bernard", n: 3, alt: ["St Bernard"] },
    { a: "Cockapoo", n: 3 }, { a: "Labradoodle", n: 3 }, { a: "Bichon Frise", n: 2, alt: ["Bichon"] }, { a: "Basset Hound", n: 2 }, { a: "Bloodhound", n: 2 },
    { a: "Schnauzer", n: 2 }, { a: "Cavapoo", n: 2 }, { a: "Newfoundland", n: 1 }, { a: "Shar Pei", n: 1 }, { a: "Akita", n: 1 }, { a: "Weimaraner", n: 1 },
    { a: "Samoyed", n: 1 }, { a: "Chow Chow", n: 1 }, { a: "Afghan Hound", n: 1 }, { a: "Lhasa Apso", n: 1 }, { a: "Maltese", n: 1 }, { a: "Pekingese", n: 1 },
    { a: "Vizsla", n: 0 }, { a: "Basenji", n: 0 }, { a: "Papillon", n: 0 }, { a: "Borzoi", n: 0 }, { a: "Saluki", n: 0 }, { a: "Bedlington Terrier", n: 0 } ] },
  { q: "Name a capital city in Europe", answers: [
    { a: "London", n: 40 }, { a: "Paris", n: 38 }, { a: "Rome", n: 25 }, { a: "Madrid", n: 22 }, { a: "Berlin", n: 22 }, { a: "Dublin", n: 15 },
    { a: "Amsterdam", n: 14 }, { a: "Lisbon", n: 12 }, { a: "Athens", n: 12 }, { a: "Brussels", n: 9 }, { a: "Vienna", n: 8 }, { a: "Prague", n: 7 },
    { a: "Warsaw", n: 6 }, { a: "Budapest", n: 6 }, { a: "Stockholm", n: 6 }, { a: "Moscow", n: 6 }, { a: "Oslo", n: 5 }, { a: "Copenhagen", n: 5 },
    { a: "Helsinki", n: 3 }, { a: "Edinburgh", n: 3 }, { a: "Kyiv", n: 3, alt: ["Kiev"] }, { a: "Bern", n: 2 }, { a: "Cardiff", n: 2 }, { a: "Reykjavik", n: 2 },
    { a: "Bucharest", n: 2 }, { a: "Belfast", n: 1 }, { a: "Sofia", n: 1 }, { a: "Belgrade", n: 1 }, { a: "Zagreb", n: 1 }, { a: "Minsk", n: 1 }, { a: "Riga", n: 1 },
    { a: "Valletta", n: 1 }, { a: "Luxembourg", n: 1 }, { a: "Monaco", n: 1 }, { a: "Vilnius", n: 0 }, { a: "Tallinn", n: 0 }, { a: "Ljubljana", n: 0 },
    { a: "Bratislava", n: 0 }, { a: "Skopje", n: 0 }, { a: "Tirana", n: 0 }, { a: "Sarajevo", n: 0 }, { a: "Podgorica", n: 0 }, { a: "Chisinau", n: 0 },
    { a: "Andorra la Vella", n: 0 }, { a: "San Marino", n: 0 }, { a: "Vaduz", n: 0 }, { a: "Vatican City", n: 0 }, { a: "Nicosia", n: 0 } ] },
  { q: "Name a sport at the Olympic Games (summer or winter)", answers: [
    { a: "Swimming", n: 35 }, { a: "Athletics", n: 30, alt: ["Running", "Track and field", "Sprinting"] }, { a: "Gymnastics", n: 25 }, { a: "Football", n: 15 },
    { a: "Cycling", n: 15 }, { a: "Basketball", n: 12 }, { a: "Boxing", n: 12 }, { a: "Tennis", n: 10 }, { a: "Rowing", n: 10 }, { a: "Diving", n: 8 },
    { a: "Hockey", n: 8 }, { a: "Volleyball", n: 6, alt: ["Beach volleyball"] }, { a: "Archery", n: 5 }, { a: "Judo", n: 4 }, { a: "Fencing", n: 4 }, { a: "Sailing", n: 4 },
    { a: "Weightlifting", n: 4 }, { a: "Wrestling", n: 4 }, { a: "Badminton", n: 4 }, { a: "Table tennis", n: 4, alt: ["Ping pong"] }, { a: "Taekwondo", n: 3 },
    { a: "Equestrian", n: 3, alt: ["Horse riding", "Showjumping", "Dressage"] }, { a: "Triathlon", n: 3 }, { a: "Rugby sevens", n: 3, alt: ["Rugby"] }, { a: "Skiing", n: 3 },
    { a: "Handball", n: 2 }, { a: "Water polo", n: 2 }, { a: "Golf", n: 2 }, { a: "Shooting", n: 2 }, { a: "Canoeing", n: 2, alt: ["Kayaking"] }, { a: "Skateboarding", n: 2 },
    { a: "Ice hockey", n: 2 }, { a: "Figure skating", n: 2, alt: ["Ice skating"] }, { a: "Snowboarding", n: 2 }, { a: "Surfing", n: 1 }, { a: "Sport climbing", n: 1, alt: ["Climbing"] },
    { a: "Breaking", n: 1, alt: ["Breakdancing"] }, { a: "Curling", n: 1 }, { a: "Bobsleigh", n: 1 }, { a: "Modern pentathlon", n: 0, alt: ["Pentathlon"] },
    { a: "Biathlon", n: 0 }, { a: "Luge", n: 0 }, { a: "Skeleton", n: 0 } ] },
  { q: "Name a play by William Shakespeare", answers: [
    { a: "Romeo and Juliet", n: 50 }, { a: "Hamlet", n: 35 }, { a: "Macbeth", n: 35 }, { a: "Othello", n: 12 }, { a: "A Midsummer Night's Dream", n: 12, alt: ["Midsummer Nights Dream"] },
    { a: "King Lear", n: 10 }, { a: "The Tempest", n: 8, alt: ["Tempest"] }, { a: "Julius Caesar", n: 8 }, { a: "Much Ado About Nothing", n: 6 }, { a: "The Merchant of Venice", n: 6, alt: ["Merchant of Venice"] },
    { a: "Twelfth Night", n: 5 }, { a: "The Taming of the Shrew", n: 4, alt: ["Taming of the Shrew"] }, { a: "As You Like It", n: 3 }, { a: "Richard III", n: 3 }, { a: "Henry V", n: 3 },
    { a: "Antony and Cleopatra", n: 2 }, { a: "The Winter's Tale", n: 1, alt: ["Winters Tale"] }, { a: "Titus Andronicus", n: 1 }, { a: "Measure for Measure", n: 1 },
    { a: "All's Well That Ends Well", n: 1, alt: ["Alls Well That Ends Well"] }, { a: "The Comedy of Errors", n: 1, alt: ["Comedy of Errors"] }, { a: "Richard II", n: 1 },
    { a: "Henry IV", n: 1 }, { a: "The Merry Wives of Windsor", n: 1, alt: ["Merry Wives of Windsor"] }, { a: "Coriolanus", n: 0 }, { a: "Timon of Athens", n: 0 },
    { a: "Cymbeline", n: 0 }, { a: "Pericles", n: 0 }, { a: "The Two Gentlemen of Verona", n: 0, alt: ["Two Gentlemen of Verona"] }, { a: "Love's Labour's Lost", n: 0, alt: ["Loves Labours Lost"] },
    { a: "Troilus and Cressida", n: 0 }, { a: "King John", n: 0 }, { a: "Henry VI", n: 0 }, { a: "Henry VIII", n: 0 } ] },
  { q: "Name a Christmas song or carol", answers: [
    { a: "Jingle Bells", n: 30 }, { a: "Silent Night", n: 20 }, { a: "Last Christmas", n: 18 }, { a: "All I Want for Christmas Is You", n: 18, alt: ["All I Want for Christmas"] },
    { a: "White Christmas", n: 15 }, { a: "Rudolph the Red-Nosed Reindeer", n: 12, alt: ["Rudolph"] }, { a: "Away in a Manger", n: 10 },
    { a: "We Wish You a Merry Christmas", n: 9 }, { a: "Fairytale of New York", n: 9 }, { a: "O Come All Ye Faithful", n: 8 }, { a: "Deck the Halls", n: 7 },
    { a: "Hark the Herald Angels Sing", n: 6 }, { a: "Do They Know It's Christmas", n: 6, alt: ["Do They Know Its Christmas"] }, { a: "Let It Snow", n: 6 },
    { a: "Santa Claus Is Coming to Town", n: 6 }, { a: "Merry Christmas Everyone", n: 5 }, { a: "Frosty the Snowman", n: 5 }, { a: "The Twelve Days of Christmas", n: 5, alt: ["12 Days of Christmas", "Twelve Days of Christmas"] },
    { a: "Joy to the World", n: 4 }, { a: "Little Drummer Boy", n: 4 }, { a: "O Holy Night", n: 3 }, { a: "Driving Home for Christmas", n: 3 },
    { a: "Rockin' Around the Christmas Tree", n: 3, alt: ["Rocking Around the Christmas Tree"] }, { a: "Jingle Bell Rock", n: 3 }, { a: "Winter Wonderland", n: 3 },
    { a: "I Wish It Could Be Christmas Everyday", n: 3 }, { a: "Merry Xmas Everybody", n: 3 }, { a: "Once in Royal David's City", n: 2 }, { a: "In the Bleak Midwinter", n: 2 },
    { a: "God Rest Ye Merry Gentlemen", n: 2 }, { a: "Ding Dong Merrily on High", n: 2 }, { a: "Good King Wenceslas", n: 2 }, { a: "O Little Town of Bethlehem", n: 2 },
    { a: "Wonderful Christmastime", n: 2 }, { a: "Mistletoe and Wine", n: 2 }, { a: "Feliz Navidad", n: 2 }, { a: "Walking in the Air", n: 2 }, { a: "Santa Baby", n: 2 },
    { a: "Happy Xmas (War Is Over)", n: 2, alt: ["Happy Xmas"] }, { a: "The Holly and the Ivy", n: 1, alt: ["Holly and the Ivy"] }, { a: "While Shepherds Watched", n: 1 },
    { a: "Stop the Cavalry", n: 1 }, { a: "Step into Christmas", n: 1 }, { a: "Blue Christmas", n: 1 }, { a: "Lonely This Christmas", n: 1 },
    { a: "Coventry Carol", n: 0 }, { a: "Gaudete", n: 0 }, { a: "The Wexford Carol", n: 0, alt: ["Wexford Carol"] } ] },
);

// Each 1% level now has several questions; one is picked per level each game.
QX.onepct.push(
  { pct: 90, q: "What comes next? 5, 10, 15, 20, …", a: ["25", "30", "21", "24"] },
  { pct: 90, q: "Which is the odd one out? Apple, Banana, Carrot, Cherry", a: ["Carrot", "Apple", "Banana", "Cherry"] },
  { pct: 90, q: "If today is Monday, what day will it be in 3 days?", a: ["Thursday", "Wednesday", "Friday", "Tuesday"] },
  { pct: 80, q: "How many quarters are there in two and a half?", a: ["10", "5", "8", "4"] },
  { pct: 80, q: "Which word is spelled correctly?", a: ["Necessary", "Neccessary", "Necesary", "Neccesary"] },
  { pct: 80, q: "Sam has 3 apples, gives 1 away, then buys 4 more. How many does Sam have?", a: ["6", "8", "7", "5"] },
  { pct: 70, q: "What letter comes next? A, C, E, G, …", a: ["I", "H", "J", "K"] },
  { pct: 70, q: "A train leaves at 10:45 and the journey takes 50 minutes. When does it arrive?", a: ["11:35", "11:25", "11:45", "11:15"] },
  { pct: 70, q: "Which number is the largest?", a: ["0.7", "0.65", "0.069", "0.07"] },
  { pct: 60, q: "A farmer has 17 sheep. All but 9 run away. How many are left?", a: ["9", "8", "17", "0"] },
  { pct: 60, q: "Write out every number from 1 to 20. How many times do you write the digit 1?", a: ["12", "11", "10", "2"] },
  { pct: 60, q: "What is 25% of 80?", a: ["20", "25", "40", "16"] },
  { pct: 50, q: "What comes next? 1, 4, 9, 16, …", a: ["25", "20", "24", "32"] },
  { pct: 50, q: "A shirt costs £40 after a 20% discount. What was the original price?", a: ["£50", "£48", "£60", "£45"] },
  { pct: 50, q: "Mary's father has five daughters: Nana, Nene, Nini and Nono. What is the fifth daughter called?", a: ["Mary", "Nunu", "Nana", "Nina"] },
  { pct: 40, q: "A square is split by both of its diagonals. How many triangles can you count in total?", a: ["8", "4", "6", "10"] },
  { pct: 40, q: "3 cats catch 3 mice in 3 minutes. How many cats would catch 100 mice in 100 minutes?", a: ["3", "100", "33", "300"] },
  { pct: 40, q: "Which weighs more: a kilogram of feathers or a kilogram of bricks?", a: ["They weigh the same", "The bricks", "The feathers", "It depends"] },
  { pct: 30, q: "What comes next? 2, 3, 5, 7, 11, …", a: ["13", "12", "15", "14"] },
  { pct: 30, q: "A clock strikes 6 times in 5 seconds. How long does it take to strike 12 times?", a: ["11 seconds", "10 seconds", "12 seconds", "6 seconds"] },
  { pct: 30, q: "Which is the odd one out? Square, Circle, Triangle, Cube", a: ["Cube", "Square", "Circle", "Triangle"] },
  { pct: 20, q: "A lily pad doubles in size every day. It covers the whole pond on day 30. On which day did it cover half the pond?", a: ["Day 29", "Day 15", "Day 20", "Day 28"] },
  { pct: 20, q: "What is 2 + 2 × 2?", a: ["6", "8", "4", "10"] },
  { pct: 20, q: "How many months of the year have 31 days?", a: ["7", "6", "5", "8"] },
  { pct: 10, q: "What comes next? 1, 11, 21, 1211, 111221, …", a: ["312211", "1112221", "122111", "211211"] },
  { pct: 10, q: "A brick weighs 1kg plus half a brick. How much does a whole brick weigh?", a: ["2kg", "1.5kg", "1kg", "3kg"] },
  { pct: 10, q: "If today is Wednesday, what day is three days after the day before yesterday?", a: ["Thursday", "Friday", "Saturday", "Wednesday"] },
  { pct: 5, q: "How many squares of any size are there on a 3 × 3 grid?", a: ["14", "9", "13", "10"] },
  { pct: 5, q: "What comes next? 2, 6, 12, 20, 30, …", a: ["42", "40", "36", "44"] },
  { pct: 5, q: "A doctor gives you 3 pills and says take one every half hour. How long until you've taken them all?", a: ["1 hour", "1.5 hours", "2 hours", "30 minutes"] },
  { pct: 1, q: "What letter comes next? J, F, M, A, M, J, J, …", a: ["A", "S", "J", "M"] },
  { pct: 1, q: "What comes next? 8, 5, 4, 9, 1, 7, 6, …", a: ["10", "3", "2", "0"] },
  { pct: 1, q: "What comes next? 31, 28, 31, 30, 31, 30, …", a: ["31", "30", "28", "29"] },
);

QX.fortunes.push(
  { q: "Name something you put on a Christmas tree", answers: [
    { a: "Lights", n: 30, alt: ["Fairy lights"] }, { a: "Baubles", n: 25, alt: ["Balls", "Ornaments", "Decorations"] }, { a: "Star", n: 15 },
    { a: "Angel", n: 10, alt: ["Fairy"] }, { a: "Tinsel", n: 10 }, { a: "Candy canes", n: 4, alt: ["Candy cane"] } ] },
  { q: "Name a popular pizza topping", answers: [
    { a: "Pepperoni", n: 30 }, { a: "Cheese", n: 20, alt: ["Mozzarella"] }, { a: "Ham", n: 12 }, { a: "Mushrooms", n: 10, alt: ["Mushroom"] },
    { a: "Pineapple", n: 8 }, { a: "Chicken", n: 8 }, { a: "Onions", n: 5, alt: ["Onion"] }, { a: "Peppers", n: 4, alt: ["Pepper"] } ] },
  { q: "Name something you take on a beach holiday", answers: [
    { a: "Sun cream", n: 25, alt: ["Suncream", "Sunscreen", "Sun lotion"] }, { a: "Towel", n: 18 }, { a: "Swimsuit", n: 16, alt: ["Swimming costume", "Bikini", "Trunks", "Swimwear"] },
    { a: "Sunglasses", n: 15, alt: ["Shades"] }, { a: "Book", n: 8 }, { a: "Hat", n: 6, alt: ["Sun hat"] } ] },
  { q: "Name a job where people wear a uniform", answers: [
    { a: "Police officer", n: 30, alt: ["Police", "Policeman", "Policewoman"] }, { a: "Nurse", n: 20 }, { a: "Firefighter", n: 15, alt: ["Fireman"] },
    { a: "Soldier", n: 10, alt: ["Army"] }, { a: "Pilot", n: 8 }, { a: "Doctor", n: 5 }, { a: "Chef", n: 5 } ] },
  { q: "Name something people lose all the time", answers: [
    { a: "Keys", n: 40, alt: ["Key", "Car keys"] }, { a: "Phone", n: 22, alt: ["Mobile"] }, { a: "Remote control", n: 12, alt: ["Remote", "TV remote"] },
    { a: "Glasses", n: 8, alt: ["Specs"] }, { a: "Wallet", n: 7, alt: ["Purse"] }, { a: "Socks", n: 5, alt: ["Sock"] } ] },
  { q: "Name a reason someone might be late for work", answers: [
    { a: "Traffic", n: 30, alt: ["Traffic jam"] }, { a: "Overslept", n: 25, alt: ["Oversleep", "Alarm", "Sleep"] },
    { a: "Train delays", n: 15, alt: ["Train", "Trains", "Bus", "Public transport", "Tube"] }, { a: "Car broke down", n: 10, alt: ["Breakdown", "Car trouble"] },
    { a: "Kids", n: 6, alt: ["Children", "School run"] }, { a: "Weather", n: 5, alt: ["Snow", "Rain"] } ] },
  { q: "Name something you'd find in a Nigerian kitchen", answers: [
    { a: "Pepper", n: 25, alt: ["Scotch bonnet", "Chilli"] }, { a: "Rice", n: 20 }, { a: "Palm oil", n: 15, alt: ["Oil"] },
    { a: "Maggi", n: 12, alt: ["Stock cubes", "Knorr", "Seasoning"] }, { a: "Yam", n: 10 }, { a: "Garri", n: 8, alt: ["Eba"] } ] },
  { q: "Name a game people play at Christmas", answers: [
    { a: "Charades", n: 25 }, { a: "Monopoly", n: 22 }, { a: "Cards", n: 15, alt: ["Card games", "Uno", "Poker"] }, { a: "Scrabble", n: 10 },
    { a: "Trivial Pursuit", n: 8, alt: ["Quiz"] }, { a: "Pictionary", n: 7 } ] },
  { q: "Name something you associate with snow", answers: [
    { a: "Snowman", n: 35 }, { a: "Sledge", n: 20, alt: ["Sledging", "Sled", "Toboggan"] }, { a: "Skiing", n: 15, alt: ["Ski", "Skis"] },
    { a: "Snowball", n: 12, alt: ["Snowball fight"] }, { a: "Cold", n: 8, alt: ["Freezing"] }, { a: "Gloves", n: 5, alt: ["Mittens", "Scarf", "Hat"] } ] },
);

QX.blankety.push(
  "The secret to a happy family Christmas is plenty of ___.",
  "Dad's favourite Christmas present is always a new ___.",
  "The first thing I'd buy if I won the lottery is a ___.",
  "Never trust anyone who doesn't like ___.",
  "Grandma's handbag always has a ___ in it.",
  "The weirdest thing I've ever eaten at a party was ___.",
  "Every Nigerian party has at least one ___.",
  "If Santa had a day job, he'd be a ___.",
  "The family dog ate all the ___ on Christmas Eve.",
  "You know it's Christmas when you see ___ on TV.",
  "The best smell in the world is ___.",
  "Uncle always falls asleep watching ___.",
  "This year Santa is swapping his sleigh for a ___.",
  "The only thing I can cook properly is ___.",
  "The first thing I do on Christmas morning is ___.",
);

QX.hangman.push(
  "CHRISTMAS PUDDING", "HOT CHOCOLATE", "GINGERBREAD MAN", "CANDY CANE", "WRAPPING PAPER", "FATHER CHRISTMAS",
  "PIGS IN BLANKETS", "SNOWFLAKE", "NUTCRACKER", "CHESTNUTS", "ADVENT CALENDAR", "PARTY POPPER", "SPROUTS",
  "ICE SKATING", "PUFF PUFF", "PLANTAIN", "CHIN CHIN", "SUYA", "PEPPER SOUP",
);

QX.countries.push(
  { name: "Germany", flag: "🇩🇪", facts: [
    "Some stretches of its motorways have no official speed limit.",
    "Its capital was divided by a wall from 1961 to 1989.",
    "Bratwurst and pretzels come from here.",
    "Oktoberfest is held here, in Munich.",
    "Its capital is Berlin." ] },
  { name: "China", flag: "🇨🇳", facts: [
    "Despite being huge, it uses only one time zone.",
    "Paper and gunpowder were invented here.",
    "Giant pandas live in the wild here.",
    "The Great Wall is here.",
    "Its capital is Beijing." ] },
  { name: "Kenya", flag: "🇰🇪", facts: [
    "It sits on the equator, and its highest mountain shares the country's name.",
    "Its runners have won a huge number of Olympic long-distance medals.",
    "Its official languages are English and Swahili.",
    "The Maasai Mara safari reserve is here.",
    "Its capital is Nairobi." ] },
  { name: "United States", flag: "🇺🇸", alt: ["USA", "US", "America", "United States of America"], facts: [
    "Its national bird is the bald eagle.",
    "It is made up of 50 states.",
    "Hollywood is here.",
    "Its flag is known as the Stars and Stripes.",
    "Its capital is Washington, D.C." ] },
  { name: "Jamaica", flag: "🇯🇲", facts: [
    "Its national dish is ackee and saltfish.",
    "Its bobsleigh team famously competed at the 1988 Winter Olympics.",
    "Reggae music was born here.",
    "Usain Bolt comes from here.",
    "Its capital is Kingston." ] },
  { name: "South Africa", flag: "🇿🇦", alt: ["SA"], facts: [
    "It has three capital cities.",
    "It has 12 official languages.",
    "Its currency is the rand.",
    "Nelson Mandela was its first Black president.",
    "Table Mountain looks over Cape Town here." ] },
  { name: "Greece", flag: "🇬🇷", facts: [
    "It has around 6,000 islands, but only about 200 have people living on them.",
    "The first modern Olympic Games were held here in 1896.",
    "Feta cheese comes from here.",
    "In its ancient myths, the gods lived on Mount Olympus.",
    "Its capital is Athens." ] },
  { name: "Argentina", flag: "🇦🇷", facts: [
    "The highest mountain outside Asia, Aconcagua, is here.",
    "The tango comes from here.",
    "Its people speak Spanish and are famous for their steaks.",
    "Lionel Messi and Diego Maradona come from here.",
    "Its capital is Buenos Aires." ] },
  { name: "Russia", flag: "🇷🇺", facts: [
    "It stretches across 11 time zones.",
    "Lake Baikal, the deepest lake in the world, is here.",
    "It is the biggest country in the world by area.",
    "Matryoshka nesting dolls come from here.",
    "Its capital is Moscow." ] },
  { name: "Netherlands", flag: "🇳🇱", alt: ["Holland", "The Netherlands"], facts: [
    "About a quarter of the country is below sea level.",
    "It is said to have more bicycles than people.",
    "It is famous for tulips and windmills.",
    "Its sports fans famously dress in orange.",
    "Its capital is Amsterdam." ] },
  { name: "Portugal", flag: "🇵🇹", facts: [
    "It is the world's biggest producer of cork.",
    "It is the most westerly country on mainland Europe.",
    "Its language is also the main language of Brazil.",
    "Cristiano Ronaldo comes from here.",
    "Its capital is Lisbon." ] },
  { name: "Ethiopia", flag: "🇪🇹", facts: [
    "It has its own calendar, which runs about 7 to 8 years behind the one most countries use.",
    "Apart from a short Italian occupation, it was never colonised.",
    "Coffee is believed to have been first discovered here.",
    "Its famous spongy flatbread is called injera.",
    "Its capital is Addis Ababa." ] },
);

QX.mastermind.push(
  { q: "What is the capital of Egypt?", a: ["Cairo", "Alexandria", "Luxor"] },
  { q: "How many centimetres are in a metre?", a: ["100", "1,000", "10"] },
  { q: "What do pandas mainly eat?", a: ["Bamboo", "Fish", "Berries"] },
  { q: "Which planet is known as the Red Planet?", a: ["Mars", "Jupiter", "Saturn"] },
  { q: "What is the largest bone in the human body?", a: ["Femur", "Skull", "Spine"] },
  { q: "Which country gave the Statue of Liberty to the USA?", a: ["France", "Britain", "Spain"] },
  { q: "How many players are in a cricket team?", a: ["11", "9", "13"] },
  { q: "Which gas makes up most of the air we breathe?", a: ["Nitrogen", "Oxygen", "Carbon dioxide"] },
  { q: "What is the capital of Ghana?", a: ["Accra", "Kumasi", "Tamale"] },
  { q: "What is 7 × 7?", a: ["49", "42", "56"] },
  { q: "Who discovered penicillin?", a: ["Alexander Fleming", "Louis Pasteur", "Isaac Newton"] },
  { q: "Which continent is Egypt in?", a: ["Africa", "Asia", "Europe"] },
  { q: "What is the main ingredient in an omelette?", a: ["Eggs", "Milk", "Cheese"] },
  { q: "Which country has a red maple leaf on its flag?", a: ["Canada", "Japan", "Switzerland"] },
  { q: "What is the largest island in the world?", a: ["Greenland", "Madagascar", "Borneo"] },
  { q: "Who invented the telephone?", a: ["Alexander Graham Bell", "Thomas Edison", "Nikola Tesla"] },
  { q: "How many seconds are in a minute?", a: ["60", "100", "30"] },
  { q: "Which animal is the fastest on land?", a: ["Cheetah", "Lion", "Horse"] },
  { q: "What is the capital of Portugal?", a: ["Lisbon", "Porto", "Faro"] },
  { q: "Which month has Christmas Day?", a: ["December", "November", "January"] },
);

// =====================================================================
//  GUESS THE ... games (4 options each)
// =====================================================================

// GUESS THE POSTCODE: every postcode area in England -> its main town/city.
QX.postcodes = [
  ["AL","St Albans"],["B","Birmingham"],["BA","Bath"],["BB","Blackburn"],["BD","Bradford"],["BH","Bournemouth"],["BL","Bolton"],
  ["BN","Brighton"],["BR","Bromley"],["BS","Bristol"],["CA","Carlisle"],["CB","Cambridge"],["CH","Chester"],["CM","Chelmsford"],
  ["CO","Colchester"],["CR","Croydon"],["CT","Canterbury"],["CV","Coventry"],["CW","Crewe"],["DA","Dartford"],["DE","Derby"],
  ["DH","Durham"],["DL","Darlington"],["DN","Doncaster"],["DT","Dorchester"],["DY","Dudley"],["E","London"],["EC","London"],
  ["EN","Enfield"],["EX","Exeter"],["FY","Blackpool"],["GL","Gloucester"],["GU","Guildford"],["HA","Harrow"],["HD","Huddersfield"],
  ["HG","Harrogate"],["HP","Hemel Hempstead"],["HR","Hereford"],["HU","Hull"],["HX","Halifax"],["IG","Ilford"],["IP","Ipswich"],
  ["KT","Kingston upon Thames"],["L","Liverpool"],["LA","Lancaster"],["LE","Leicester"],["LN","Lincoln"],["LS","Leeds"],["LU","Luton"],
  ["M","Manchester"],["ME","Rochester"],["MK","Milton Keynes"],["N","London"],["NE","Newcastle"],["NG","Nottingham"],["NN","Northampton"],
  ["NR","Norwich"],["NW","London"],["OL","Oldham"],["OX","Oxford"],["PE","Peterborough"],["PL","Plymouth"],["PO","Portsmouth"],
  ["PR","Preston"],["RG","Reading"],["RH","Redhill"],["RM","Romford"],["S","Sheffield"],["SE","London"],["SG","Stevenage"],
  ["SK","Stockport"],["SL","Slough"],["SM","Sutton"],["SN","Swindon"],["SO","Southampton"],["SP","Salisbury"],["SR","Sunderland"],
  ["SS","Southend-on-Sea"],["ST","Stoke-on-Trent"],["SW","London"],["SY","Shrewsbury"],["TA","Taunton"],["TF","Telford"],["TN","Tonbridge"],
  ["TQ","Torquay"],["TR","Truro"],["TS","Middlesbrough"],["TW","Twickenham"],["W","London"],["WA","Warrington"],["WC","London"],
  ["WD","Watford"],["WF","Wakefield"],["WN","Wigan"],["WR","Worcester"],["WS","Walsall"],["WV","Wolverhampton"],["YO","York"],
].map(([code, town]) => ({ q: code, a: town }));

// GUESS THE CURRENCY: [currency, symbol, country, countries that would also be a correct answer (never used as wrong options)]
QX.currencies = [
  ["Naira","₦","Nigeria"],["Cedi","₵","Ghana"],["Rand","R","South Africa",["Eswatini","Lesotho"]],["Shilling","KSh","Kenya",["Uganda","Tanzania","Somalia"]],
  ["Birr","Br","Ethiopia"],["Dirham","DH","Morocco",["United Arab Emirates"]],["Dirham","د.إ","United Arab Emirates",["Morocco"]],
  ["Pound","E£","Egypt",["United Kingdom","Lebanon"]],["Pound sterling","£","United Kingdom",["Egypt","Lebanon"]],["Yen","¥","Japan",["China"]],
  ["Yuan (renminbi)","¥","China",["Japan"]],["Won","₩","South Korea"],["Rupee","₹","India",["Pakistan","Sri Lanka","Nepal","Mauritius","Seychelles"]],
  ["Rupiah","Rp","Indonesia"],["Baht","฿","Thailand"],["Dong","₫","Vietnam"],["Peso","$","Mexico",["Argentina","Chile","Colombia","Philippines","Cuba"]],
  ["Real","R$","Brazil"],["Rouble","₽","Russia"],["Lira","₺","Turkey"],["Shekel","₪","Israel"],["Riyal","﷼","Saudi Arabia",["Iran","Qatar","Oman","Yemen"]],
  ["Dollar","$","United States",["Mexico","Argentina","Chile","Colombia","Cuba"]],["Krona","kr","Sweden",["Norway","Denmark","Iceland"]],
  ["Krone","kr","Norway",["Sweden","Denmark","Iceland"]],["Franc","CHF","Switzerland"],["Złoty","zł","Poland"],["Forint","Ft","Hungary"],
  ["Koruna","Kč","Czech Republic"],["Leu","lei","Romania"],["Lev","лв","Bulgaria"],["Hryvnia","₴","Ukraine"],["Lari","₾","Georgia"],
  ["Dram","֏","Armenia"],["Tenge","₸","Kazakhstan"],["Manat","₼","Azerbaijan"],["Taka","৳","Bangladesh"],["Kyat","K","Myanmar"],
  ["Riel","៛","Cambodia"],["Kip","₭","Laos"],["Tugrik","₮","Mongolia"],["Ringgit","RM","Malaysia"],["Peso","₱","Philippines",["Mexico","Argentina","Chile","Colombia","Cuba"]],
  ["Quetzal","Q","Guatemala"],["Colón","₡","Costa Rica"],["Córdoba","C$","Nicaragua"],["Sol","S/","Peru"],["Boliviano","Bs","Bolivia",["Venezuela"]],
  ["Guaraní","₲","Paraguay"],["Bolívar","Bs.S","Venezuela",["Bolivia"]],["Kwacha","ZK","Zambia",["Malawi"]],["Kwanza","Kz","Angola"],["Pula","P","Botswana"],
  ["Loti","L","Lesotho",["South Africa"]],["Dalasi","D","Gambia"],["Leone","Le","Sierra Leone"],["Ouguiya","UM","Mauritania"],["Ariary","Ar","Madagascar"],
  ["Metical","MT","Mozambique"],["Nakfa","Nfk","Eritrea"],["Lilangeni","E","Eswatini",["South Africa"]],["Afghani","؋","Afghanistan"],
  ["Rial","﷼","Iran",["Saudi Arabia","Qatar","Oman","Yemen"]],["Dinar","KD","Kuwait",["Jordan","Iraq","Libya","Tunisia","Algeria","Serbia","Bahrain"]],
  ["Rufiyaa","Rf","Maldives"],["Ngultrum","Nu.","Bhutan"],
].map(([name, sym, country, also]) => ({ q: name + ' ' + sym, name, sym, a: country, also: also || [] }));

// GUESS THE DIALLING CODE
QX.dialling = [
  ["+44","United Kingdom"],["+1","United States",["Canada","Jamaica"]],["+1 876","Jamaica"],["+33","France"],["+49","Germany"],["+39","Italy"],["+34","Spain"],
  ["+351","Portugal"],["+31","Netherlands"],["+32","Belgium"],["+41","Switzerland"],["+43","Austria"],["+45","Denmark"],["+46","Sweden"],["+47","Norway"],
  ["+358","Finland"],["+353","Ireland"],["+354","Iceland"],["+48","Poland"],["+420","Czech Republic"],["+36","Hungary"],["+40","Romania"],["+30","Greece"],
  ["+90","Turkey"],["+7","Russia",["Kazakhstan"]],["+380","Ukraine"],["+234","Nigeria"],["+233","Ghana"],["+27","South Africa"],["+254","Kenya"],
  ["+256","Uganda"],["+255","Tanzania"],["+251","Ethiopia"],["+20","Egypt"],["+212","Morocco"],["+213","Algeria"],["+216","Tunisia"],["+221","Senegal"],
  ["+237","Cameroon"],["+225","Ivory Coast"],["+263","Zimbabwe"],["+260","Zambia"],["+250","Rwanda"],["+91","India"],["+92","Pakistan"],["+880","Bangladesh"],
  ["+94","Sri Lanka"],["+86","China"],["+81","Japan"],["+82","South Korea"],["+65","Singapore"],["+60","Malaysia"],["+66","Thailand"],["+84","Vietnam"],
  ["+62","Indonesia"],["+63","Philippines"],["+61","Australia"],["+64","New Zealand"],["+52","Mexico"],["+55","Brazil"],["+54","Argentina"],["+56","Chile"],
  ["+57","Colombia"],["+51","Peru"],["+58","Venezuela"],["+53","Cuba"],["+971","United Arab Emirates"],["+966","Saudi Arabia"],["+974","Qatar"],
  ["+965","Kuwait"],["+972","Israel"],["+962","Jordan"],["+961","Lebanon"],["+98","Iran"],["+964","Iraq"],["+93","Afghanistan"],["+977","Nepal"],
  ["+960","Maldives"],["+230","Mauritius"],["+248","Seychelles"],
].map(([code, country, also]) => ({ q: code, a: country, also: also || [] }));

// GUESS THE FLAG: [ISO code, country]. Flags are shown as images so they work on every TV/laptop.
QX.flags = [
  ["gb","United Kingdom"],["us","United States"],["ca","Canada"],["fr","France"],["de","Germany"],["it","Italy"],["es","Spain"],["pt","Portugal"],
  ["nl","Netherlands"],["be","Belgium"],["ch","Switzerland"],["at","Austria"],["dk","Denmark"],["se","Sweden"],["no","Norway"],["fi","Finland"],
  ["ie","Ireland"],["is","Iceland"],["pl","Poland"],["cz","Czech Republic"],["hu","Hungary"],["ro","Romania"],["gr","Greece"],["tr","Turkey"],
  ["ru","Russia"],["ua","Ukraine"],["hr","Croatia"],["rs","Serbia"],["bg","Bulgaria"],["ng","Nigeria"],["gh","Ghana"],["za","South Africa"],
  ["ke","Kenya"],["ug","Uganda"],["tz","Tanzania"],["et","Ethiopia"],["eg","Egypt"],["ma","Morocco"],["dz","Algeria"],["tn","Tunisia"],
  ["sn","Senegal"],["cm","Cameroon"],["ci","Ivory Coast"],["zw","Zimbabwe"],["zm","Zambia"],["rw","Rwanda"],["jm","Jamaica"],["tt","Trinidad and Tobago"],
  ["in","India"],["pk","Pakistan"],["bd","Bangladesh"],["lk","Sri Lanka"],["cn","China"],["jp","Japan"],["kr","South Korea"],["sg","Singapore"],
  ["my","Malaysia"],["th","Thailand"],["vn","Vietnam"],["id","Indonesia"],["ph","Philippines"],["au","Australia"],["nz","New Zealand"],["mx","Mexico"],
  ["br","Brazil"],["ar","Argentina"],["cl","Chile"],["co","Colombia"],["pe","Peru"],["ve","Venezuela"],["cu","Cuba"],["ae","United Arab Emirates"],
  ["sa","Saudi Arabia"],["qa","Qatar"],["kw","Kuwait"],["il","Israel"],["jo","Jordan"],["lb","Lebanon"],["ir","Iran"],["iq","Iraq"],["np","Nepal"],
  ["mv","Maldives"],["mu","Mauritius"],["sc","Seychelles"],["bb","Barbados"],["sl","Sierra Leone"],["lr","Liberia"],["gm","Gambia"],["bw","Botswana"],
  ["na","Namibia"],["ao","Angola"],["mz","Mozambique"],["cd","DR Congo"],["so","Somalia"],["sd","Sudan"],["ly","Libya"],["mg","Madagascar"],
].map(([iso, country]) => ({ q: iso, iso, a: country }));

// THE RIDDLER: riddle, answer, other accepted answers, and a hint shown halfway through.
QX.riddles = [
  { q: "What has keys but can't open locks?", a: "A piano", alt: ["Piano", "Keyboard"], hint: "You'll find one in a music room." },
  { q: "What has to be broken before you can use it?", a: "An egg", alt: ["Egg", "Eggs"], hint: "You might have one for breakfast." },
  { q: "I'm tall when I'm young and short when I'm old. What am I?", a: "A candle", alt: ["Candle"], hint: "Light me up." },
  { q: "What month of the year has 28 days?", a: "All of them", alt: ["Every month", "All", "All months", "Every one"], hint: "Don't just think of February." },
  { q: "What is full of holes but still holds water?", a: "A sponge", alt: ["Sponge"], hint: "You'll find it by the sink." },
  { q: "What question can you never answer 'yes' to?", a: "Are you asleep?", alt: ["Are you asleep", "Are you sleeping", "Are you dead"], hint: "Think about bedtime." },
  { q: "What is always in front of you but can't be seen?", a: "The future", alt: ["Future"], hint: "It hasn't happened yet." },
  { q: "What can you break without ever touching it?", a: "A promise", alt: ["Promise", "Your word"], hint: "You make it with words." },
  { q: "What goes up but never comes down?", a: "Your age", alt: ["Age"], hint: "Birthdays make it happen." },
  { q: "What gets wetter the more it dries?", a: "A towel", alt: ["Towel"], hint: "Used after a shower." },
  { q: "I have branches, but no fruit, trunk or leaves. What am I?", a: "A bank", alt: ["Bank"], hint: "It looks after your money." },
  { q: "What can't talk but will reply when spoken to?", a: "An echo", alt: ["Echo"], hint: "Try shouting in a cave." },
  { q: "The more of this there is, the less you see. What is it?", a: "Darkness", alt: ["Dark", "The dark"], hint: "Turn the lights off." },
  { q: "What has lots of teeth but can't bite?", a: "A comb", alt: ["Comb", "Zip", "Zipper"], hint: "It's for your hair." },
  { q: "What has a neck but no head?", a: "A bottle", alt: ["Bottle"], hint: "You might drink from it." },
  { q: "What has hands but can't clap?", a: "A clock", alt: ["Clock", "Watch"], hint: "It tells you something." },
  { q: "What has one eye but can't see?", a: "A needle", alt: ["Needle"], hint: "Used for sewing." },
  { q: "What can travel around the world while staying in a corner?", a: "A stamp", alt: ["Stamp"], hint: "Look at an envelope." },
  { q: "What has a head and a tail but no body?", a: "A coin", alt: ["Coin"], hint: "Flip it to decide." },
  { q: "What runs but never walks, and has a mouth but never talks?", a: "A river", alt: ["River"], hint: "It flows into the sea." },
  { q: "The more you take, the more you leave behind. What are they?", a: "Footsteps", alt: ["Footprints", "Steps"], hint: "Walk on the beach." },
  { q: "What has four legs but can't walk?", a: "A table", alt: ["Table", "Chair"], hint: "You eat Christmas dinner at it." },
  { q: "What belongs to you, but other people use it more than you do?", a: "Your name", alt: ["Name", "My name"], hint: "People call you by it." },
  { q: "What comes once in a minute, twice in a moment, but never in a thousand years?", a: "The letter M", alt: ["M", "Letter M"], hint: "Look at the spelling." },
  { q: "What can fill a room but takes up no space?", a: "Light", alt: ["The light"], hint: "Flick a switch." },
  { q: "Drop me and I'll crack, but smile at me and I'll smile back. What am I?", a: "A mirror", alt: ["Mirror"], hint: "You'll find one in the bathroom." },
  { q: "I have cities but no houses, forests but no trees, and water but no fish. What am I?", a: "A map", alt: ["Map", "Atlas"], hint: "It helps you find your way." },
  { q: "What is so fragile that saying its name breaks it?", a: "Silence", alt: ["Quiet"], hint: "Shhh…" },
  { q: "What has a thumb and four fingers but isn't alive?", a: "A glove", alt: ["Glove", "Gloves"], hint: "Wear it in winter." },
  { q: "What kind of band never plays music?", a: "A rubber band", alt: ["Rubber band", "Elastic band", "Hair band", "Wedding band"], hint: "It's stretchy." },
  { q: "Which building has the most storeys?", a: "A library", alt: ["Library"], hint: "Say 'storeys' out loud." },
  { q: "What can you catch but not throw?", a: "A cold", alt: ["Cold", "The flu", "Flu"], hint: "Achoo!" },
  { q: "Which word becomes shorter when you add two letters to it?", a: "Short", alt: ["Shorter"], hint: "The answer is in the question." },
  { q: "What starts with T, ends with T, and has T in it?", a: "A teapot", alt: ["Teapot"], hint: "Very British." },
  { q: "What has words but never speaks?", a: "A book", alt: ["Book"], hint: "You'll find lots in a library." },
  { q: "What has a bottom at the top?", a: "Your legs", alt: ["Legs", "Leg"], hint: "Look down at yourself." },
];

// GUESS THE TRAFFIC SIGN: id (drawn by the game) + meaning (from the Highway Code).
QX.signs = [
  ["noentry","No entry for vehicles"],["stop","Stop and give way"],["giveway","Give way to traffic on the major road"],
  ["speed30","Maximum speed 30 mph"],["speed20","Maximum speed 20 mph"],["national","National speed limit applies"],
  ["nouturn","No U-turns"],["noright","No right turn"],["noleft","No left turn"],["ahead","Ahead only"],["turnleft","Turn left"],
  ["keepleft","Keep left"],["miniround","Mini-roundabout"],["oneway","One-way traffic"],["roundabout","Roundabout ahead"],
  ["crossroads","Crossroads ahead"],["tjunction","T-junction ahead"],["bendright","Bend to the right ahead"],
  ["narrows","Road narrows on both sides"],["signals","Traffic lights ahead"],["steephill","Steep hill downwards"],
  ["twoway","Two-way traffic ahead"],["danger","Other danger ahead"],["nowaiting","No waiting"],["nostopping","No stopping (clearway)"],
  ["novehicles","No vehicles"],["minspeed","Minimum speed 30 mph"],["endminspeed","End of minimum speed"],["uneven","Uneven road ahead"],
].map(([id, a]) => ({ q: id, a }));

// GUESS THE MEDICATION: common UK medicines (generic names plus a few well-known brands). A word game, not medical advice!
QX.medications = [
  { a: "Paracetamol", hint: "Painkiller" }, { a: "Ibuprofen", hint: "Painkiller and anti-inflammatory" }, { a: "Aspirin", hint: "Painkiller, also used to thin the blood" },
  { a: "Amoxicillin", hint: "Antibiotic" }, { a: "Penicillin", hint: "Antibiotic" }, { a: "Omeprazole", hint: "For heartburn and stomach acid" },
  { a: "Lansoprazole", hint: "For heartburn and stomach acid" }, { a: "Codeine", hint: "Painkiller" }, { a: "Morphine", hint: "Strong painkiller" },
  { a: "Insulin", hint: "For diabetes" }, { a: "Metformin", hint: "For type 2 diabetes" }, { a: "Simvastatin", hint: "Lowers cholesterol" },
  { a: "Atorvastatin", hint: "Lowers cholesterol" }, { a: "Amlodipine", hint: "For high blood pressure" }, { a: "Ramipril", hint: "For high blood pressure" },
  { a: "Salbutamol", hint: "Blue asthma inhaler" }, { a: "Cetirizine", hint: "Antihistamine for hay fever" }, { a: "Loratadine", hint: "Antihistamine for hay fever" },
  { a: "Diazepam", hint: "Used for anxiety and muscle spasms" }, { a: "Sertraline", hint: "Antidepressant" }, { a: "Fluoxetine", hint: "Antidepressant (also known as Prozac)" },
  { a: "Levothyroxine", hint: "For an underactive thyroid" }, { a: "Warfarin", hint: "Blood thinner" }, { a: "Prednisolone", hint: "Steroid" },
  { a: "Hydrocortisone", hint: "Steroid cream for itchy skin" }, { a: "Loperamide", hint: "For diarrhoea (also known as Imodium)" },
  { a: "Gaviscon", hint: "Brand: for heartburn" }, { a: "Calpol", hint: "Brand: children's painkiller" }, { a: "Lemsip", hint: "Brand: hot drink for colds and flu" },
  { a: "Strepsils", hint: "Brand: sore throat lozenges" }, { a: "Sudafed", hint: "Brand: for a blocked nose" }, { a: "Piriton", hint: "Brand: antihistamine" },
  { a: "Nurofen", hint: "Brand: ibuprofen painkiller" }, { a: "Rennie", hint: "Brand: indigestion tablets" }, { a: "Antibiotics", hint: "Treats bacterial infections" },
];

// GUESS THE BIBLE CHARACTER: 5 clues, hardest first. "alt" = other accepted names.
QX.bibleChars = [
  { name: "Moses", facts: ["He was raised in a royal household that wasn't his own family's.", "He killed an Egyptian and fled to Midian.", "God spoke to him from a burning bush.", "He led the Israelites through the Red Sea.", "He received the Ten Commandments on Mount Sinai."] },
  { name: "David", alt: ["King David"], facts: ["He was the youngest of Jesse's sons.", "He played the harp to calm a troubled king.", "He wrote many of the Psalms.", "He became king of Israel after Saul.", "As a boy he defeated Goliath with a sling."] },
  { name: "Noah", facts: ["His father was Lamech.", "His three sons were Shem, Ham and Japheth.", "He sent out a raven and a dove.", "God gave him a rainbow as a promise.", "He built an ark."] },
  { name: "Abraham", alt: ["Abram"], facts: ["He came from Ur of the Chaldees.", "God changed his name from Abram.", "His wife Sarah had a son when she was very old.", "God tested him by asking him to sacrifice his son Isaac.", "He is called the father of many nations."] },
  { name: "Joseph", facts: ["He was sold into slavery for twenty pieces of silver.", "He was thrown into prison after a false accusation by Potiphar's wife.", "He interpreted Pharaoh's dreams.", "He became governor of Egypt.", "His father gave him a coat of many colours."] },
  { name: "Daniel", facts: ["He was taken to Babylon as a young man.", "He refused the king's food and ate vegetables instead.", "He read the writing on the wall for King Belshazzar.", "He kept praying to God even though the king banned it.", "He was thrown into the lions' den."] },
  { name: "Jonah", facts: ["He was a prophet from Gath-hepher.", "God told him to go to Nineveh, but he ran away.", "He boarded a ship heading for Tarshish.", "He was thrown overboard during a storm.", "He was swallowed by a great fish."] },
  { name: "Samson", facts: ["He was a Nazirite from birth.", "He killed a lion with his bare hands.", "He killed a thousand men with the jawbone of a donkey.", "He was betrayed by Delilah.", "His great strength was linked to his hair."] },
  { name: "Esther", alt: ["Queen Esther", "Hadassah"], facts: ["Her cousin Mordecai raised her.", "Her Hebrew name was Hadassah.", "She became queen to King Ahasuerus.", "She saved the Jews from Haman's plot.", "The festival of Purim celebrates her story."] },
  { name: "Ruth", facts: ["She was a Moabite.", "Her mother-in-law was Naomi.", "She gathered leftover grain in the fields of Boaz.", "She became King David's great-grandmother.", "She said, \"Whither thou goest, I will go.\""] },
  { name: "Peter", alt: ["Simon Peter", "Simon", "Saint Peter", "St Peter"], facts: ["He was a fisherman, and his brother was Andrew.", "Jesus called him the rock.", "He walked on water, then began to sink.", "He denied knowing Jesus three times before the rooster crowed.", "His name was originally Simon."] },
  { name: "Paul", alt: ["Saul", "Saint Paul", "St Paul", "Apostle Paul"], facts: ["He was born in Tarsus.", "He was a Pharisee and a tentmaker.", "As a young man he watched the coats of those who stoned Stephen.", "He was blinded on the road to Damascus.", "He wrote many New Testament letters, and was once called Saul."] },
  { name: "Mary", alt: ["Virgin Mary", "Mary mother of Jesus", "Mother Mary"], facts: ["She was engaged to a carpenter.", "Her relative Elizabeth was also expecting a baby.", "The angel Gabriel visited her.", "She gave birth in Bethlehem.", "She is the mother of Jesus."] },
  { name: "Elijah", facts: ["Ravens brought him food by a brook.", "He raised a widow's son back to life at Zarephath.", "He challenged the prophets of Baal on Mount Carmel.", "He ran away from Queen Jezebel.", "He was taken up to heaven in a whirlwind, with a chariot of fire."] },
  { name: "Adam", facts: ["He named all the animals.", "He was put into a deep sleep and one of his ribs was taken.", "His sons included Cain, Abel and Seth.", "He ate the forbidden fruit.", "He was the first man."] },
  { name: "Judas Iscariot", alt: ["Judas"], facts: ["He looked after the money bag for the disciples.", "He complained when Mary poured expensive perfume on Jesus' feet.", "He was one of the twelve disciples.", "He was paid thirty pieces of silver.", "He betrayed Jesus with a kiss."] },
  { name: "Solomon", alt: ["King Solomon"], facts: ["His mother was Bathsheba.", "The Queen of Sheba came to visit him.", "He built the first Temple in Jerusalem.", "He asked God for wisdom instead of riches.", "He offered to cut a baby in two to find its real mother."] },
  { name: "John the Baptist", alt: ["John", "John the Baptiser"], facts: ["His father Zechariah was struck unable to speak.", "He leapt in his mother's womb when Mary visited.", "He wore camel's hair and ate locusts and wild honey.", "He baptised Jesus in the River Jordan.", "King Herod had him beheaded."] },
  { name: "Zacchaeus", facts: ["He lived in Jericho.", "He was a chief tax collector, and he was rich.", "He was a short man.", "He climbed a sycamore tree to see Jesus.", "Jesus came to his house, and he gave half his goods to the poor."] },
  { name: "Lazarus", facts: ["His sisters were Mary and Martha.", "He lived in Bethany.", "He was a close friend of Jesus.", "He had been in the tomb for four days.", "Jesus raised him from the dead."] },
  { name: "Goliath", facts: ["He came from Gath.", "He was over nine feet tall.", "He was the champion of the Philistines.", "He challenged Israel's army every day for forty days.", "He was killed by a stone from David's sling."] },
  { name: "Eve", facts: ["She was made from a rib.", "Her name is linked to the word for 'living'.", "She was tempted by a serpent.", "She was the mother of Cain and Abel.", "She was the first woman."] },
  { name: "Joshua", facts: ["He was one of the twelve spies sent into Canaan.", "He was Moses' assistant.", "He led Israel across the River Jordan into the Promised Land.", "He asked God to make the sun stand still.", "The walls of Jericho fell when his army marched around them."] },
  { name: "Thomas", alt: ["Doubting Thomas", "Didymus"], facts: ["He was one of the twelve disciples, also called Didymus, meaning twin.", "He said, \"Let us also go, that we may die with him.\"", "He wasn't there when the risen Jesus first appeared to the disciples.", "He said he wouldn't believe unless he saw the nail marks.", "He is often called 'Doubting ___'."] },
];

// WHO SAID IT? (Bible): King James Version wording. [quote, speaker, reference]
QX.bibleQuotes = [
  ["Let there be light", "God", "Genesis 1:3"],
  ["Am I my brother's keeper?", "Cain", "Genesis 4:9"],
  ["Ye shall not surely die", "The serpent", "Genesis 3:4"],
  ["The serpent beguiled me, and I did eat", "Eve", "Genesis 3:13"],
  ["The woman whom thou gavest to be with me, she gave me of the tree, and I did eat", "Adam", "Genesis 3:12"],
  ["God will provide himself a lamb", "Abraham", "Genesis 22:8"],
  ["Give me children, or else I die", "Rachel", "Genesis 30:1"],
  ["Behold, this dreamer cometh", "Joseph's brothers", "Genesis 37:19"],
  ["Let my people go", "Moses", "Exodus 5:1"],
  ["As for me and my house, we will serve the LORD", "Joshua", "Joshua 24:15"],
  ["Whither thou goest, I will go", "Ruth", "Ruth 1:16"],
  ["Speak; for thy servant heareth", "Samuel", "1 Samuel 3:10"],
  ["Who is this uncircumcised Philistine, that he should defy the armies of the living God?", "David", "1 Samuel 17:26"],
  ["Thou art the man", "Nathan", "2 Samuel 12:7"],
  ["Divide the living child in two", "Solomon", "1 Kings 3:25"],
  ["How long halt ye between two opinions?", "Elijah", "1 Kings 18:21"],
  ["Let a double portion of thy spirit be upon me", "Elisha", "2 Kings 2:9"],
  ["If I perish, I perish", "Esther", "Esther 4:16"],
  ["Though he slay me, yet will I trust in him", "Job", "Job 13:15"],
  ["Curse God, and die", "Job's wife", "Job 2:9"],
  ["Here am I; send me", "Isaiah", "Isaiah 6:8"],
  ["Our God whom we serve is able to deliver us from the burning fiery furnace", "Shadrach, Meshach and Abednego", "Daniel 3:17"],
  ["My God hath sent his angel, and hath shut the lions' mouths", "Daniel", "Daniel 6:22"],
  ["I am an Hebrew; and I fear the LORD, the God of heaven", "Jonah", "Jonah 1:9"],
  ["Behold the handmaid of the Lord; be it unto me according to thy word", "Mary", "Luke 1:38"],
  ["Lord, now lettest thou thy servant depart in peace", "Simeon", "Luke 2:29"],
  ["Behold the Lamb of God", "John the Baptist", "John 1:29"],
  ["Can there any good thing come out of Nazareth?", "Nathanael", "John 1:46"],
  ["How can a man be born when he is old?", "Nicodemus", "John 3:4"],
  ["Thou art the Christ, the Son of the living God", "Peter", "Matthew 16:16"],
  ["Silver and gold have I none; but such as I have give I thee", "Peter", "Acts 3:6"],
  ["Suffer little children to come unto me", "Jesus", "Luke 18:16"],
  ["Go, and sin no more", "Jesus", "John 8:11"],
  ["Not my will, but thine, be done", "Jesus", "Luke 22:42"],
  ["Behold, Lord, the half of my goods I give to the poor", "Zacchaeus", "Luke 19:8"],
  ["What is truth?", "Pontius Pilate", "John 18:38"],
  ["Hail, master", "Judas Iscariot", "Matthew 26:49"],
  ["Lord, remember me when thou comest into thy kingdom", "The thief on the cross", "Luke 23:42"],
  ["Rabboni", "Mary Magdalene", "John 20:16"],
  ["My Lord and my God", "Thomas", "John 20:28"],
  ["Lord, lay not this sin to their charge", "Stephen", "Acts 7:60"],
  ["Sirs, what must I do to be saved?", "The Philippian jailer", "Acts 16:30"],
  ["Almost thou persuadest me to be a Christian", "King Agrippa", "Acts 26:28"],
  ["I have fought a good fight, I have finished my course, I have kept the faith", "Paul", "2 Timothy 4:7"],
].map(([q, a, ref]) => ({ q, a, ref }));

// =====================================================================
//  EXTRA QUESTIONS, ROUND 3
// =====================================================================
QX.millionaire.push(
  { lvl: 1, q: "What is a baby dog called?", a: ["Puppy", "Kitten", "Calf", "Foal"] },
  { lvl: 1, q: "Which planet do we live on?", a: ["Earth", "Mars", "Venus", "Saturn"] },
  { lvl: 1, q: "How many months are there in a year?", a: ["12", "10", "11", "13"] },
  { lvl: 1, q: "Which animal says 'moo'?", a: ["Cow", "Sheep", "Pig", "Goat"] },
  { lvl: 1, q: "What is 5 × 5?", a: ["25", "20", "10", "30"] },
  { lvl: 1, q: "Which is the coldest season?", a: ["Winter", "Autumn", "Spring", "Summer"] },
  { lvl: 1, q: "What do teachers traditionally write on a blackboard with?", a: ["Chalk", "Crayon", "Ink", "Paint"] },
  { lvl: 1, q: "What is the capital of England?", a: ["London", "Manchester", "Birmingham", "Liverpool"] },
  { lvl: 1, q: "How many legs does a cat have?", a: ["4", "2", "6", "8"] },
  { lvl: 1, q: "Which fruit is most wine made from?", a: ["Grapes", "Apples", "Oranges", "Bananas"] },
  { lvl: 2, q: "What is the largest continent?", a: ["Asia", "Africa", "North America", "Europe"] },
  { lvl: 2, q: "In which country is the Great Pyramid of Giza?", a: ["Egypt", "Mexico", "Peru", "Sudan"] },
  { lvl: 2, q: "How many sides does a pentagon have?", a: ["5", "6", "4", "7"] },
  { lvl: 2, q: "Which scientist came up with the theory of relativity?", a: ["Albert Einstein", "Isaac Newton", "Stephen Hawking", "Galileo Galilei"] },
  { lvl: 2, q: "What is the smallest planet in our solar system?", a: ["Mercury", "Mars", "Venus", "Neptune"] },
  { lvl: 2, q: "In which country did the ancient Olympic Games begin?", a: ["Greece", "Italy", "Egypt", "France"] },
  { lvl: 2, q: "What is the chemical formula for water?", a: ["H2O", "CO2", "O2", "NaCl"] },
  { lvl: 2, q: "Which city was Nigeria's capital before Abuja?", a: ["Lagos", "Ibadan", "Kano", "Enugu"] },
  { lvl: 2, q: "Who painted 'The Starry Night'?", a: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet", "Salvador Dalí"] },
  { lvl: 2, q: "How many players does a basketball team have on court?", a: ["5", "6", "7", "4"] },
  { lvl: 3, q: "What is the capital of New Zealand?", a: ["Wellington", "Auckland", "Christchurch", "Queenstown"] },
  { lvl: 3, q: "Which planet has a giant storm called the Great Red Spot?", a: ["Jupiter", "Mars", "Saturn", "Neptune"] },
  { lvl: 3, q: "In which year did the Titanic sink?", a: ["1912", "1905", "1915", "1920"] },
  { lvl: 3, q: "What is the largest country in Africa by area?", a: ["Algeria", "Nigeria", "DR Congo", "Sudan"] },
  { lvl: 3, q: "Which element has the chemical symbol K?", a: ["Potassium", "Krypton", "Calcium", "Carbon"] },
  { lvl: 3, q: "Who wrote the novel '1984'?", a: ["George Orwell", "Aldous Huxley", "H.G. Wells", "Ray Bradbury"] },
  { lvl: 3, q: "What is the currency of Switzerland?", a: ["Swiss franc", "Euro", "Krone", "Schilling"] },
  { lvl: 3, q: "Roughly how fast does light travel?", a: ["300,000 km per second", "30,000 km per second", "3,000 km per second", "3 million km per second"] },
  { lvl: 3, q: "In which ocean is the Bermuda Triangle?", a: ["Atlantic", "Pacific", "Indian", "Arctic"] },
  { lvl: 3, q: "Which Nigerian author wrote 'Purple Hibiscus'?", a: ["Chimamanda Ngozi Adichie", "Chinua Achebe", "Wole Soyinka", "Buchi Emecheta"] },
);

QX.chase.push(
  { q: "What is the capital of Wales?", a: ["Cardiff", "Swansea", "Newport"] },
  { q: "How many days are there in June?", a: ["30", "31", "28"] },
  { q: "Which animal is famous for changing colour?", a: ["Chameleon", "Gecko", "Iguana"] },
  { q: "What are chips made from?", a: ["Potatoes", "Carrots", "Parsnips"] },
  { q: "Which planet is closest in size to Earth?", a: ["Venus", "Mars", "Mercury"] },
  { q: "What is 100 ÷ 4?", a: ["25", "20", "40"] },
  { q: "Which bird is the national symbol of the USA?", a: ["Bald eagle", "Turkey", "Hawk"] },
  { q: "What do you call a word that means the opposite of another?", a: ["Antonym", "Synonym", "Homonym"] },
  { q: "Which London landmark is a giant observation wheel?", a: ["The London Eye", "The Shard", "The Gherkin"] },
  { q: "What colour is chlorophyll?", a: ["Green", "Yellow", "Red"] },
  { q: "How many hours are there in a day?", a: ["24", "12", "36"] },
  { q: "Which fruit is dried to make a raisin?", a: ["Grape", "Plum", "Fig"] },
  { q: "What is a dried plum called?", a: ["Prune", "Date", "Sultana"] },
  { q: "What is the largest living bird?", a: ["Ostrich", "Emu", "Eagle"] },
  { q: "Which sport is played with a puck?", a: ["Ice hockey", "Curling", "Lacrosse"] },
  { q: "At what temperature does water freeze in Fahrenheit?", a: ["32°F", "0°F", "100°F"] },
  { q: "What is the longest river in the UK?", a: ["River Severn", "River Thames", "River Trent"] },
  { q: "What does a botanist study?", a: ["Plants", "Rocks", "Stars"] },
  { q: "How many sides does a heptagon have?", a: ["7", "6", "9"] },
  { q: "Who was the UK's first woman Prime Minister?", a: ["Margaret Thatcher", "Theresa May", "Liz Truss"] },
  { q: "Which gas do we breathe out?", a: ["Carbon dioxide", "Oxygen", "Helium"] },
  { q: "How many players does a volleyball team have on court?", a: ["6", "5", "7"] },
  { q: "Which organs do you breathe with?", a: ["Lungs", "Kidneys", "Liver"] },
  { q: "Which planet is often called the Morning Star?", a: ["Venus", "Mars", "Jupiter"] },
  { q: "In which city is the Statue of Liberty?", a: ["New York", "Washington, D.C.", "Boston"] },
  { q: "What is a baby horse called?", a: ["Foal", "Calf", "Lamb"] },
  { q: "What is 15 + 27?", a: ["42", "32", "52"] },
  { q: "Which language is mainly spoken in Mexico?", a: ["Spanish", "Portuguese", "English"] },
  { q: "Which young wizard has a lightning-shaped scar?", a: ["Harry Potter", "Gandalf", "Merlin"] },
  { q: "How many legs does an insect have?", a: ["6", "8", "4"] },
);

QX.mastermind.push(
  { q: "What is the chemical symbol for sodium?", a: ["Na", "So", "Sd"] },
  { q: "In which country is the city of Marrakech?", a: ["Morocco", "Egypt", "Tunisia"] },
  { q: "What is the longest river in Nigeria?", a: ["Niger", "Benue", "Ogun"] },
  { q: "On which planet is a day longer than a year?", a: ["Venus", "Mercury", "Mars"] },
  { q: "Who wrote 'Pride and Prejudice'?", a: ["Jane Austen", "Charlotte Brontë", "Emily Brontë"] },
  { q: "What is the square root of 144?", a: ["12", "14", "11"] },
  { q: "Which artist cut off part of his own ear?", a: ["Vincent van Gogh", "Pablo Picasso", "Claude Monet"] },
  { q: "What is the capital of Turkey?", a: ["Ankara", "Istanbul", "Izmir"] },
  { q: "How many grams are in a kilogram?", a: ["1,000", "100", "10,000"] },
  { q: "What is a group of crows called?", a: ["A murder", "A flock", "A parliament"] },
  { q: "Who came up with the three laws of motion?", a: ["Isaac Newton", "Albert Einstein", "Galileo Galilei"] },
  { q: "Which country did Nelson Mandela lead?", a: ["South Africa", "Zimbabwe", "Kenya"] },
  { q: "What is the capital of Brazil?", a: ["Brasília", "Rio de Janeiro", "São Paulo"] },
  { q: "Which vitamin are oranges famous for?", a: ["Vitamin C", "Vitamin D", "Vitamin K"] },
  { q: "In which sport would you do a slam dunk?", a: ["Basketball", "Volleyball", "Tennis"] },
  { q: "Who is known as the father of Afrobeat?", a: ["Fela Kuti", "King Sunny Adé", "Burna Boy"] },
  { q: "What is the capital of Ethiopia?", a: ["Addis Ababa", "Asmara", "Nairobi"] },
  { q: "Which gas is usually used to make party balloons float?", a: ["Helium", "Nitrogen", "Oxygen"] },
  { q: "What is the main language spoken in Quebec?", a: ["French", "English", "Spanish"] },
  { q: "What colour is a giraffe's tongue?", a: ["Dark purple-blue", "Pink", "Red"] },
  { q: "What is England's national flower?", a: ["Rose", "Daffodil", "Thistle"] },
  { q: "What is the national flower of Wales?", a: ["Daffodil", "Rose", "Shamrock"] },
  { q: "What is the smallest country in the world?", a: ["Vatican City", "Monaco", "San Marino"] },
  { q: "What is the currency of India?", a: ["Rupee", "Rupiah", "Ringgit"] },
  { q: "Which planet is furthest from the Sun?", a: ["Neptune", "Uranus", "Saturn"] },
);

QX.onepct.push(
  { pct: 90, q: "What comes next? Monday, Tuesday, Wednesday, …", a: ["Thursday", "Friday", "Sunday", "Saturday"] },
  { pct: 90, q: "How many legs do 2 dogs have altogether?", a: ["8", "4", "6", "10"] },
  { pct: 80, q: "What is half of 50?", a: ["25", "20", "30", "15"] },
  { pct: 80, q: "What letter comes next? Z, Y, X, W, …", a: ["V", "U", "T", "S"] },
  { pct: 70, q: "You have three £5 notes and two £10 notes. How much money is that?", a: ["£35", "£30", "£25", "£40"] },
  { pct: 70, q: "What is 10% of 250?", a: ["25", "2.5", "50", "10"] },
  { pct: 60, q: "A bus starts empty. 5 people get on, 2 get off, then 4 get on. How many are on the bus?", a: ["7", "11", "9", "6"] },
  { pct: 60, q: "Which is longer: 100 minutes or 1.5 hours?", a: ["100 minutes", "1.5 hours", "They're the same", "It depends"] },
  { pct: 50, q: "What comes next? 3, 6, 12, 24, …", a: ["48", "36", "30", "42"] },
  { pct: 50, q: "How many sides do 3 triangles and 2 squares have in total?", a: ["17", "15", "18", "20"] },
  { pct: 40, q: "2 people paint 2 fences in 2 hours. How many fences can 4 people paint in 4 hours?", a: ["8", "4", "16", "2"] },
  { pct: 40, q: "What letter comes next? A, B, D, G, K, …", a: ["P", "O", "Q", "N"] },
  { pct: 30, q: "How many times does the digit 9 appear in the numbers 1 to 100?", a: ["20", "19", "10", "11"] },
  { pct: 30, q: "What comes next? 1, 3, 6, 10, 15, …", a: ["21", "20", "25", "18"] },
  { pct: 20, q: "A man has 6 sisters. Each sister has exactly 1 brother. How many children are in the family?", a: ["7", "12", "13", "8"] },
  { pct: 20, q: "Which is bigger: 2 to the power of 5, or 5 to the power of 2?", a: ["2 to the power of 5", "5 to the power of 2", "They're equal", "You can't tell"] },
  { pct: 10, q: "What comes next? 1, 2, 6, 24, 120, …", a: ["720", "240", "600", "144"] },
  { pct: 10, q: "A snail climbs 3m up a 10m wall each day and slides back 2m each night. On which day does it reach the top?", a: ["Day 8", "Day 10", "Day 7", "Day 9"] },
  { pct: 5, q: "How many times do a clock's hour and minute hands overlap in 12 hours?", a: ["11", "12", "10", "24"] },
  { pct: 5, q: "What comes next? 1, 4, 27, 256, …", a: ["3125", "1024", "625", "512"] },
  { pct: 1, q: "What comes next? 2, 3, 5, 9, 17, …", a: ["33", "31", "25", "34"] },
  { pct: 1, q: "What letter comes next? S, M, T, W, T, F, …", a: ["S", "M", "T", "F"] },
);

QX.catchphrase.push(
  { clue: "🐢🐇", answer: "The tortoise and the hare", alt: ["Tortoise and the hare", "Tortoise and hare"] },
  { clue: "🍎🥧", answer: "Apple pie" },
  { clue: "💰🌳", answer: "Money doesn't grow on trees", alt: ["Money tree", "Money grows on trees"] },
  { clue: "🐻🤗", answer: "Bear hug" },
  { clue: "🔥🎆", answer: "Fireworks", alt: ["Firework"] },
  { clue: "🌙💡", answer: "Moonlight", alt: ["Moon light"] },
  { clue: "👀🍭", answer: "Eye candy" },
  { clue: "🕷️👨", answer: "Spider-Man", alt: ["Spiderman", "Spider man"] },
  { clue: "🧀🍰", answer: "Cheesecake", alt: ["Cheese cake"] },
  { clue: "🫖⏰", answer: "Tea time", alt: ["Teatime"] },
  { clue: "🦷🧚", answer: "Tooth fairy" },
  { clue: "🧠🧊", answer: "Brain freeze" },
  { clue: "📦🤔", answer: "Think outside the box", alt: ["Outside the box"] },
  { clue: "🐺🐑", answer: "Wolf in sheep's clothing", alt: ["Wolf in sheeps clothing"] },
  { clue: "🍯🐝", answer: "Honeybee", alt: ["Honey bee"] },
  { clue: "🧊🧊👶", answer: "Ice Ice Baby" },
);

QX.lingo.push(
  "ACTOR", "ALARM", "BADGE", "BAKER", "BERRY", "BLADE", "BLOOM", "BOARD", "BRAIN", "BRICK", "CABIN", "CAMEL", "CHALK",
  "CHARM", "CHEST", "CHILD", "COAST", "COUCH", "CREAM", "DAISY", "DIARY", "EAGLE", "FAIRY", "FENCE", "FIELD", "FRUIT",
  "GIANT", "GLOVE", "GRASS", "HORSE", "JEWEL", "KOALA", "LUNCH", "MANGO", "MOUSE", "NURSE", "ONION", "PAINT", "PEARL",
  "PILOT", "PIZZA", "PLATE", "PRIZE", "PUPPY", "RADIO", "ROBIN", "SALAD", "SCARF", "SHELL", "SHIRT", "SKATE", "SNACK",
  "SPICE", "STAMP", "STONE", "SWEET", "TEETH", "THUMB", "TOWEL", "TOWER", "TRUCK", "UNCLE", "VOICE", "WHALE", "WORLD", "YACHT",
);

QX.conundrums.push(
  "BACKWARDS", "BEAUTIFUL", "BLUEBERRY", "CAMPFIRES", "CHAMPAGNE", "CROCODILE", "DETECTIVE", "DINOSAURS", "ELEPHANTS",
  "FANTASTIC", "HAMBURGER", "LIGHTNING", "MAGICIANS", "MARMALADE", "MOTORBIKE", "NIGHTMARE", "PAINTINGS", "POSTCARDS",
  "SNOWBALLS", "SUNFLOWER", "TELESCOPE", "WAREHOUSE", "WATERFALL",
);

QX.price.push(
  { emoji: "🥤", name: "2-litre bottle of cola", desc: "Big brand", price: 2.25 },
  { emoji: "🧈", name: "250g block of butter", desc: "Big brand", price: 2.50 },
  { emoji: "🍫", name: "A standard chocolate bar", desc: "About 45g, big brand", price: 1.25 },
  { emoji: "📺", name: "One month of Netflix", desc: "Standard plan, UK", price: 12.99 },
  { emoji: "🚌", name: "A single London bus fare", desc: "Pay as you go", price: 1.75 },
  { emoji: "🍟", name: "Large fries", desc: "Fast-food chain", price: 2.50 },
  { emoji: "🎄", name: "Box of 10 Christmas crackers", desc: "Supermarket", price: 8 },
  { emoji: "🧴", name: "Bottle of washing-up liquid", desc: "Supermarket own brand", price: 1.00 },
  { emoji: "🧀", name: "400g block of cheddar", desc: "Supermarket", price: 3.50 },
  { emoji: "🍪", name: "Pack of digestive biscuits", desc: "About 400g", price: 1.10 },
  { emoji: "🍗", name: "Whole chicken, about 1.5kg", desc: "Supermarket", price: 5.00 },
  { emoji: "☕", name: "Jar of instant coffee", desc: "200g, big brand", price: 7.00 },
  { emoji: "🧃", name: "1 litre of orange juice", desc: "Supermarket", price: 1.50 },
);

QX.pointless.push(
  { q: "Name a fruit that is yellow when it's ripe", answers: [
    { a: "Banana", n: 60, alt: ["Bananas"] }, { a: "Lemon", n: 30, alt: ["Lemons"] }, { a: "Mango", n: 8 }, { a: "Pineapple", n: 6 }, { a: "Grapefruit", n: 4 },
    { a: "Plantain", n: 4 }, { a: "Pear", n: 3 }, { a: "Melon", n: 3, alt: ["Honeydew melon", "Honeydew"] }, { a: "Papaya", n: 2 }, { a: "Star fruit", n: 2, alt: ["Starfruit", "Carambola"] },
    { a: "Yellow apple", n: 1, alt: ["Golden Delicious"] }, { a: "Guava", n: 1 }, { a: "Quince", n: 0 }, { a: "Physalis", n: 0, alt: ["Cape gooseberry"] } ] },
  { q: "Name a city in the UK", answers: [
    { a: "London", n: 40 }, { a: "Manchester", n: 35 }, { a: "Birmingham", n: 30 }, { a: "Liverpool", n: 25 }, { a: "Leeds", n: 20 }, { a: "Glasgow", n: 15 },
    { a: "Edinburgh", n: 15 }, { a: "Bristol", n: 12 }, { a: "Sheffield", n: 10 }, { a: "Newcastle", n: 10 }, { a: "Cardiff", n: 10 }, { a: "Nottingham", n: 8 },
    { a: "Leicester", n: 6 }, { a: "Belfast", n: 6 }, { a: "Oxford", n: 5 }, { a: "Cambridge", n: 5 }, { a: "Southampton", n: 5 }, { a: "Brighton", n: 5, alt: ["Brighton and Hove"] },
    { a: "Coventry", n: 4 }, { a: "York", n: 4 }, { a: "Bath", n: 3 }, { a: "Aberdeen", n: 3 }, { a: "Plymouth", n: 3 }, { a: "Portsmouth", n: 3 },
    { a: "Dundee", n: 2 }, { a: "Swansea", n: 2 }, { a: "Norwich", n: 2 }, { a: "Exeter", n: 2 }, { a: "Derby", n: 2 }, { a: "Hull", n: 2, alt: ["Kingston upon Hull"] },
    { a: "Bradford", n: 1 }, { a: "Stoke-on-Trent", n: 1, alt: ["Stoke"] }, { a: "Wolverhampton", n: 1 }, { a: "Sunderland", n: 1 }, { a: "Preston", n: 1 },
    { a: "Lancaster", n: 1 }, { a: "Chester", n: 1 }, { a: "Durham", n: 1 }, { a: "Canterbury", n: 1 }, { a: "Winchester", n: 1 }, { a: "Salisbury", n: 1 },
    { a: "Lincoln", n: 1 }, { a: "Worcester", n: 1 }, { a: "Gloucester", n: 1 }, { a: "Peterborough", n: 1 }, { a: "Carlisle", n: 1 }, { a: "Inverness", n: 1 },
    { a: "Stirling", n: 1 }, { a: "Perth", n: 1 }, { a: "Derry", n: 1, alt: ["Londonderry"] }, { a: "Newport", n: 1 }, { a: "St Davids", n: 0, alt: ["St David's"] },
    { a: "Wells", n: 0 }, { a: "Ely", n: 0 }, { a: "Truro", n: 0 }, { a: "Lichfield", n: 0 }, { a: "Ripon", n: 0 }, { a: "Armagh", n: 0 }, { a: "Lisburn", n: 0 },
    { a: "Newry", n: 0 }, { a: "St Asaph", n: 0 }, { a: "Bangor", n: 0 }, { a: "Wrexham", n: 0 }, { a: "Dunfermline", n: 0 }, { a: "Chelmsford", n: 0 },
    { a: "Colchester", n: 0 }, { a: "Doncaster", n: 0 }, { a: "Milton Keynes", n: 0 }, { a: "Southend-on-Sea", n: 0, alt: ["Southend"] }, { a: "Hereford", n: 0 },
    { a: "Wakefield", n: 0 }, { a: "Salford", n: 0 }, { a: "St Albans", n: 0 }, { a: "Chichester", n: 0 } ] },
  { q: "Name a musical instrument", answers: [
    { a: "Piano", n: 40 }, { a: "Guitar", n: 40 }, { a: "Drums", n: 25, alt: ["Drum", "Drum kit"] }, { a: "Violin", n: 25 }, { a: "Trumpet", n: 15 }, { a: "Flute", n: 12 },
    { a: "Saxophone", n: 10, alt: ["Sax"] }, { a: "Clarinet", n: 8 }, { a: "Cello", n: 8 }, { a: "Harp", n: 6 }, { a: "Keyboard", n: 6 }, { a: "Recorder", n: 5 },
    { a: "Trombone", n: 5 }, { a: "Bass guitar", n: 4, alt: ["Bass"] }, { a: "Tuba", n: 3 }, { a: "Ukulele", n: 3 }, { a: "Organ", n: 3 }, { a: "Harmonica", n: 3 },
    { a: "Xylophone", n: 3 }, { a: "Accordion", n: 2 }, { a: "Banjo", n: 2 }, { a: "Triangle", n: 2 }, { a: "Tambourine", n: 2 }, { a: "Oboe", n: 2 },
    { a: "Double bass", n: 2 }, { a: "Bagpipes", n: 2 }, { a: "Bassoon", n: 1 }, { a: "French horn", n: 1 }, { a: "Viola", n: 1 }, { a: "Sitar", n: 1 },
    { a: "Mandolin", n: 1 }, { a: "Glockenspiel", n: 1 }, { a: "Talking drum", n: 1 }, { a: "Djembe", n: 1 }, { a: "Piccolo", n: 1 }, { a: "Didgeridoo", n: 1 },
    { a: "Steel drums", n: 1, alt: ["Steel pan", "Steelpan"] }, { a: "Kora", n: 0 }, { a: "Cor anglais", n: 0 }, { a: "Harpsichord", n: 0 }, { a: "Theremin", n: 0 },
    { a: "Euphonium", n: 0 }, { a: "Lute", n: 0 }, { a: "Zither", n: 0 }, { a: "Balalaika", n: 0 }, { a: "Celesta", n: 0 }, { a: "Marimba", n: 0 } ] },
  { q: "Name a country in Europe", answers: [
    { a: "France", n: 40 }, { a: "Spain", n: 38 }, { a: "Italy", n: 35 }, { a: "Germany", n: 35 }, { a: "Portugal", n: 20 }, { a: "Greece", n: 15 },
    { a: "Netherlands", n: 12, alt: ["Holland", "The Netherlands"] }, { a: "United Kingdom", n: 10, alt: ["UK", "Britain", "Great Britain", "England", "Scotland", "Wales"] },
    { a: "Belgium", n: 10 }, { a: "Switzerland", n: 10 }, { a: "Ireland", n: 10 }, { a: "Poland", n: 8 }, { a: "Sweden", n: 8 }, { a: "Norway", n: 7 },
    { a: "Denmark", n: 7 }, { a: "Austria", n: 6 }, { a: "Finland", n: 5 }, { a: "Russia", n: 5 }, { a: "Czech Republic", n: 4, alt: ["Czechia"] }, { a: "Hungary", n: 4 },
    { a: "Croatia", n: 4 }, { a: "Iceland", n: 4 }, { a: "Turkey", n: 3 }, { a: "Romania", n: 3 }, { a: "Ukraine", n: 3 }, { a: "Bulgaria", n: 2 }, { a: "Serbia", n: 2 },
    { a: "Luxembourg", n: 2 }, { a: "Monaco", n: 2 }, { a: "Malta", n: 2 }, { a: "Cyprus", n: 2 }, { a: "Slovakia", n: 1 }, { a: "Slovenia", n: 1 }, { a: "Estonia", n: 1 },
    { a: "Latvia", n: 1 }, { a: "Lithuania", n: 1 }, { a: "Belarus", n: 1 }, { a: "Albania", n: 1 }, { a: "Montenegro", n: 1 }, { a: "Bosnia and Herzegovina", n: 1, alt: ["Bosnia"] },
    { a: "North Macedonia", n: 0, alt: ["Macedonia"] }, { a: "Moldova", n: 0 }, { a: "Andorra", n: 0 }, { a: "Liechtenstein", n: 0 }, { a: "San Marino", n: 0 },
    { a: "Vatican City", n: 0, alt: ["Vatican"] }, { a: "Kosovo", n: 0 } ] },
  { q: "Name a type of bird", answers: [
    { a: "Robin", n: 25 }, { a: "Eagle", n: 20 }, { a: "Pigeon", n: 20 }, { a: "Sparrow", n: 18 }, { a: "Owl", n: 12 }, { a: "Blackbird", n: 10 }, { a: "Crow", n: 10 },
    { a: "Parrot", n: 10 }, { a: "Seagull", n: 10, alt: ["Gull"] }, { a: "Swan", n: 8 }, { a: "Duck", n: 8 }, { a: "Penguin", n: 8 }, { a: "Magpie", n: 6 },
    { a: "Ostrich", n: 5 }, { a: "Flamingo", n: 5 }, { a: "Peacock", n: 5 }, { a: "Starling", n: 4 }, { a: "Blue tit", n: 4 }, { a: "Hawk", n: 4 }, { a: "Dove", n: 4 },
    { a: "Chicken", n: 4 }, { a: "Wren", n: 3 }, { a: "Kingfisher", n: 3 }, { a: "Falcon", n: 3 }, { a: "Woodpecker", n: 3 }, { a: "Swallow", n: 3 }, { a: "Goose", n: 3 },
    { a: "Turkey", n: 3 }, { a: "Pelican", n: 2 }, { a: "Heron", n: 2 }, { a: "Puffin", n: 2 }, { a: "Kiwi", n: 2 }, { a: "Toucan", n: 2 }, { a: "Vulture", n: 2 },
    { a: "Budgie", n: 2, alt: ["Budgerigar"] }, { a: "Canary", n: 2 }, { a: "Hummingbird", n: 2 }, { a: "Emu", n: 1 }, { a: "Albatross", n: 1 }, { a: "Cuckoo", n: 1 },
    { a: "Kestrel", n: 1 }, { a: "Pheasant", n: 1 }, { a: "Goldfinch", n: 1 }, { a: "Jay", n: 1 }, { a: "Nightingale", n: 1 }, { a: "Lark", n: 1 }, { a: "Raven", n: 1 },
    { a: "Macaw", n: 1 }, { a: "Cockatoo", n: 1 }, { a: "Partridge", n: 1 }, { a: "Quail", n: 1 }, { a: "Stork", n: 1 }, { a: "Crane", n: 1 }, { a: "Dodo", n: 1 },
    { a: "Rook", n: 0 }, { a: "Jackdaw", n: 0 }, { a: "Chaffinch", n: 0 }, { a: "Nuthatch", n: 0 }, { a: "Treecreeper", n: 0 }, { a: "Bittern", n: 0 },
    { a: "Lapwing", n: 0 }, { a: "Curlew", n: 0 }, { a: "Cassowary", n: 0 }, { a: "Hoopoe", n: 0 }, { a: "Ibis", n: 0 }, { a: "Kookaburra", n: 0 } ] },
  { q: "Name one of the seven dwarfs in Disney's 'Snow White'", answers: [
    { a: "Dopey", n: 40 }, { a: "Grumpy", n: 35 }, { a: "Sleepy", n: 25 }, { a: "Happy", n: 25 }, { a: "Sneezy", n: 20 }, { a: "Doc", n: 15 }, { a: "Bashful", n: 10 } ] },
);

QX.fortunes.push(
  { q: "Name something you find in a bathroom", answers: [
    { a: "Toilet", n: 30, alt: ["Loo"] }, { a: "Bath", n: 20, alt: ["Bathtub"] }, { a: "Shower", n: 15 }, { a: "Sink", n: 12, alt: ["Basin"] },
    { a: "Toothbrush", n: 8, alt: ["Toothpaste"] }, { a: "Towel", n: 7, alt: ["Towels"] }, { a: "Mirror", n: 5 } ] },
  { q: "Name a popular breakfast food", answers: [
    { a: "Cereal", n: 30, alt: ["Cornflakes", "Cereals"] }, { a: "Toast", n: 22, alt: ["Bread"] }, { a: "Eggs", n: 18, alt: ["Egg"] }, { a: "Bacon", n: 12 },
    { a: "Porridge", n: 8, alt: ["Oats"] }, { a: "Pancakes", n: 5, alt: ["Pancake"] } ] },
  { q: "Name something you'd see at a wedding", answers: [
    { a: "Bride", n: 25 }, { a: "Cake", n: 20, alt: ["Wedding cake"] }, { a: "Rings", n: 15, alt: ["Ring"] }, { a: "Flowers", n: 12, alt: ["Bouquet"] },
    { a: "Dress", n: 10, alt: ["Wedding dress"] }, { a: "Confetti", n: 6 } ] },
  { q: "Name something people do at a party", answers: [
    { a: "Dance", n: 35, alt: ["Dancing"] }, { a: "Eat", n: 20, alt: ["Food", "Eating"] }, { a: "Drink", n: 18, alt: ["Drinking"] }, { a: "Talk", n: 10, alt: ["Chat", "Chatting"] },
    { a: "Sing", n: 7, alt: ["Karaoke", "Singing"] }, { a: "Play games", n: 5, alt: ["Games"] } ] },
  { q: "Name a famous London landmark", answers: [
    { a: "Big Ben", n: 30, alt: ["Elizabeth Tower"] }, { a: "Buckingham Palace", n: 20, alt: ["Buckingham"] }, { a: "London Eye", n: 18 }, { a: "Tower Bridge", n: 12 },
    { a: "Tower of London", n: 8 }, { a: "The Shard", n: 6, alt: ["Shard"] } ] },
  { q: "Name something children take to school", answers: [
    { a: "Bag", n: 30, alt: ["Backpack", "School bag", "Rucksack"] }, { a: "Lunch", n: 20, alt: ["Lunchbox", "Packed lunch"] },
    { a: "Pencil case", n: 15, alt: ["Pens", "Pencils"] }, { a: "Books", n: 12, alt: ["Book"] }, { a: "Water bottle", n: 6, alt: ["Water"] }, { a: "Homework", n: 5 } ] },
  { q: "Name a reason a baby might cry", answers: [
    { a: "Hungry", n: 40, alt: ["Hunger", "Food", "Feed", "Milk"] }, { a: "Tired", n: 20, alt: ["Sleepy"] }, { a: "Dirty nappy", n: 15, alt: ["Nappy", "Wet nappy"] },
    { a: "Teething", n: 10, alt: ["Teeth"] }, { a: "Wind", n: 6, alt: ["Burp"] }, { a: "Cold", n: 4 } ] },
  { q: "Name something you'd see at a football match", answers: [
    { a: "Players", n: 25, alt: ["Footballers"] }, { a: "Ball", n: 20, alt: ["Football"] }, { a: "Referee", n: 15, alt: ["Ref"] }, { a: "Fans", n: 15, alt: ["Crowd", "Supporters"] },
    { a: "Goal", n: 10, alt: ["Goalposts", "Net", "Goals"] }, { a: "Pies", n: 4, alt: ["Pie", "Burger", "Food"] } ] },
);

QX.blankety.push(
  "My dream holiday would be a week in ___.",
  "The worst job in the world would be a professional ___.",
  "Nobody in this family can resist a plate of ___.",
  "Grandpa's secret talent is ___.",
  "At midnight on New Year's Eve, I'll be ___.",
  "If I could have any animal as a pet, I'd get a ___.",
  "The most annoying sound in the world is ___.",
  "Santa's favourite drink is ___.",
  "The best thing to put on toast is ___.",
  "My phone is full of photos of ___.",
  "Christmas isn't Christmas without ___.",
  "The worst thing to find in your sandwich is a ___.",
  "I can't leave the house without my ___.",
  "If I won a talent show, it would be for ___.",
  "The rudest thing you can do at a family dinner is ___.",
);

QX.hangman.push(
  "CHRISTMAS EVE", "SNOW ANGEL", "WOOLLY HAT", "ICICLE", "SLEIGH BELLS", "YULE LOG", "NATIVITY PLAY", "BOXING DAY SALES",
  "CHRISTMAS CAROL", "STAR OF BETHLEHEM", "SNOWBALL FIGHT", "ROAST TURKEY", "CRANBERRY SAUCE", "BRANDY BUTTER", "EGGNOG",
  "PARTY RICE", "AGEGE BREAD", "MOI MOI", "AKARA", "FRIED PLANTAIN",
);

QX.countries.push(
  { name: "Turkey", flag: "🇹🇷", alt: ["Türkiye", "Turkiye"], facts: [
    "Its biggest city sits on two continents.", "Its capital is not its biggest city.", "Tulips were grown here long before they became famous in the Netherlands.",
    "Kebabs and baklava are among its famous foods.", "Its capital is Ankara." ] },
  { name: "Thailand", flag: "🇹🇭", facts: [
    "It is the only country in Southeast Asia never colonised by a European power.", "Its capital's full ceremonial name is one of the longest place names in the world.",
    "Its currency is the baht.", "Pad thai comes from here.", "Its capital is Bangkok." ] },
  { name: "Peru", flag: "🇵🇪", facts: [
    "Lake Titicaca sits on its border.", "It grows more than 3,000 varieties of potato.", "Spanish and Quechua are both official languages here.",
    "Machu Picchu is here.", "Its capital is Lima." ] },
  { name: "Switzerland", flag: "🇨🇭", facts: [
    "It has four national languages.", "It hasn't fought in an international war since 1815.", "The Red Cross was founded here.",
    "It is famous for chocolate, cheese and watches.", "Its capital is Bern." ] },
  { name: "Iceland", flag: "🇮🇸", facts: [
    "It has no army.", "Almost all of its electricity comes from renewable sources like geothermal and hydro power.", "Its parliament, the Althing, is one of the oldest in the world.",
    "The Northern Lights are often seen here.", "Its capital is Reykjavik." ] },
  { name: "Senegal", flag: "🇸🇳", facts: [
    "Its capital is on the most westerly point of mainland Africa.", "Gorée Island, a memorial to the slave trade, lies off its coast.",
    "Its official language is French.", "Its football team is known as the Lions of Teranga.", "Its capital is Dakar." ] },
  { name: "Cameroon", flag: "🇨🇲", facts: [
    "It is often called 'Africa in miniature'.", "Its two official languages are English and French.", "Its highest mountain is an active volcano.",
    "Its football team is known as the Indomitable Lions.", "Its capital is Yaoundé." ] },
  { name: "Ireland", flag: "🇮🇪", alt: ["Republic of Ireland", "Eire"], facts: [
    "No wild snakes live here.", "Halloween traditions grew out of its ancient festival of Samhain.", "Its national symbol is the harp.",
    "St Patrick is its patron saint.", "Its capital is Dublin." ] },
  { name: "Saudi Arabia", flag: "🇸🇦", alt: ["Saudi"], facts: [
    "It has no permanent rivers.", "It is home to the two holiest cities in Islam.", "Its flag is green, with Arabic writing and a sword.",
    "It is one of the world's biggest oil producers.", "Its capital is Riyadh." ] },
  { name: "South Korea", flag: "🇰🇷", alt: ["Korea"], facts: [
    "Its alphabet, Hangul, was invented in the 1400s.", "Samsung and Hyundai come from here.", "K-pop comes from here.",
    "Kimchi is its most famous dish.", "Its capital is Seoul." ] },
  { name: "Norway", flag: "🇳🇴", facts: [
    "It has the world's longest road tunnel.", "Every year it gives London the Christmas tree in Trafalgar Square.", "It is famous for its fjords.",
    "Its currency is the krone.", "Its capital is Oslo." ] },
  { name: "New Zealand", flag: "🇳🇿", facts: [
    "In 1893 it became the first country to give all women the vote.", "It has more sheep than people.", "The Lord of the Rings films were made here.",
    "Its rugby team is the All Blacks.", "Its capital is Wellington." ] },
);

QX.currencies.push(...[
  ["Dinar","DA","Algeria"],["Dinar","DT","Tunisia"],["Dinar","JD","Jordan"],["Shilling","USh","Uganda"],["Shilling","TSh","Tanzania"],
  ["Franc","FRw","Rwanda"],["Dollar","A$","Australia"],["Dollar","NZ$","New Zealand"],["Dollar","J$","Jamaica"],["Dollar","S$","Singapore"],
  ["Lek","L","Albania"],["Denar","ден","North Macedonia"],["Convertible mark","KM","Bosnia and Herzegovina"],["Somoni","SM","Tajikistan"],
  ["Som","сом","Kyrgyzstan"],["Rupee","₨","Pakistan"],["Kina","K","Papua New Guinea"],["Vatu","VT","Vanuatu"],["Tala","T","Samoa"],
  ["Gourde","G","Haiti"],["Balboa","B/.","Panama"],["Lempira","L","Honduras"],
].map(([name, sym, country]) => ({ q: name + ' ' + sym, name, sym, a: country, also: [] })));
// Anyone sharing a currency name (all the Dollars, Shillings, Dinars…) is never used as a wrong option for the others.
(() => {
  const base = (n) => n.toLowerCase().replace(/ sterling| \(renminbi\)/, '').split(' ').pop();
  const groups = {};
  QX.currencies.forEach((c) => { (groups[base(c.name)] = groups[base(c.name)] || []).push(c.a); });
  QX.currencies.forEach((c) => { c.also = [...new Set([...(c.also || []), ...groups[base(c.name)].filter((x) => x !== c.a)])]; });
})();

QX.dialling.push(...[
  ["+385","Croatia"],["+381","Serbia"],["+359","Bulgaria"],["+421","Slovakia"],["+386","Slovenia"],["+372","Estonia"],["+371","Latvia"],
  ["+370","Lithuania"],["+352","Luxembourg"],["+356","Malta"],["+357","Cyprus"],["+375","Belarus"],["+995","Georgia"],["+374","Armenia"],
  ["+994","Azerbaijan"],["+998","Uzbekistan"],["+976","Mongolia"],["+95","Myanmar"],["+855","Cambodia"],["+679","Fiji"],["+218","Libya"],
  ["+249","Sudan"],["+252","Somalia"],["+244","Angola"],["+258","Mozambique"],["+264","Namibia"],["+267","Botswana"],["+261","Madagascar"],
  ["+265","Malawi"],["+232","Sierra Leone"],["+231","Liberia"],["+220","Gambia"],["+223","Mali"],["+229","Benin"],["+228","Togo"],
  ["+243","DR Congo"],["+593","Ecuador"],["+591","Bolivia"],["+598","Uruguay"],["+506","Costa Rica"],["+507","Panama"],["+509","Haiti"],
  ["+968","Oman"],["+973","Bahrain"],["+1 246","Barbados"],["+1 868","Trinidad and Tobago"],
].map(([code, country]) => ({ q: code, a: country, also: [] })));
// Every "+1 xxx" country also uses +1, so none of them are wrong options for "+1".
(() => { const us = QX.dialling.find((d) => d.q === '+1'); if (us) us.also = [...new Set([...us.also, ...QX.dialling.filter((d) => d.q.startsWith('+1 ')).map((d) => d.a)])]; })();

QX.flags.push(...[
  ["af","Afghanistan"],["al","Albania"],["am","Armenia"],["az","Azerbaijan"],["by","Belarus"],["bo","Bolivia"],["ba","Bosnia and Herzegovina"],
  ["bt","Bhutan"],["kh","Cambodia"],["cy","Cyprus"],["ec","Ecuador"],["sv","El Salvador"],["ee","Estonia"],["fj","Fiji"],["ge","Georgia"],
  ["gt","Guatemala"],["ht","Haiti"],["hn","Honduras"],["kz","Kazakhstan"],["kg","Kyrgyzstan"],["la","Laos"],["lv","Latvia"],["lt","Lithuania"],
  ["lu","Luxembourg"],["mt","Malta"],["md","Moldova"],["mn","Mongolia"],["me","Montenegro"],["mm","Myanmar"],["ni","Nicaragua"],
  ["mk","North Macedonia"],["om","Oman"],["pa","Panama"],["py","Paraguay"],["sk","Slovakia"],["si","Slovenia"],["sy","Syria"],["tj","Tajikistan"],
  ["uy","Uruguay"],["uz","Uzbekistan"],["ye","Yemen"],["bh","Bahrain"],["bs","Bahamas"],["cr","Costa Rica"],["do","Dominican Republic"],
  ["gy","Guyana"],["ml","Mali"],["ne","Niger"],["bf","Burkina Faso"],["bj","Benin"],["tg","Togo"],["mw","Malawi"],["er","Eritrea"],
  ["ss","South Sudan"],["cf","Central African Republic"],["gn","Guinea"],["ga","Gabon"],["cg","Republic of the Congo"],["td","Chad"],["mr","Mauritania"],
].map(([iso, country]) => ({ q: iso, iso, a: country })));

QX.riddles.push(
  { q: "What has a ring but no finger?", a: "A telephone", alt: ["Telephone", "Phone", "A phone"], hint: "You might answer it." },
  { q: "What goes up and down but never moves?", a: "Stairs", alt: ["Staircase", "Steps", "The stairs"], hint: "Most houses have them." },
  { q: "What can you hold in your right hand but never in your left hand?", a: "Your left hand", alt: ["Left hand", "Left elbow", "Your left elbow"], hint: "Think about your other side." },
  { q: "What gets bigger the more you take away from it?", a: "A hole", alt: ["Hole"], hint: "Dig, dig, dig." },
  { q: "What has bark but no bite?", a: "A tree", alt: ["Tree"], hint: "It grows in a forest." },
  { q: "Poor people have it, rich people need it, and if you eat it you die. What is it?", a: "Nothing", alt: ["Nothing at all"], hint: "Think of zero." },
  { q: "What runs all the way around a garden without moving?", a: "A fence", alt: ["Fence", "Wall", "Hedge"], hint: "It keeps things in, or out." },
  { q: "What has one head, one foot and four legs?", a: "A bed", alt: ["Bed"], hint: "You sleep in it." },
  { q: "What has a tongue but can't talk?", a: "A shoe", alt: ["Shoe", "Trainer", "Boot", "Shoes"], hint: "You wear it." },
  { q: "What flies but has no wings?", a: "Time", alt: ["Time flies"], hint: "It goes quickly when you're having fun." },
  { q: "What lets you look right through a wall?", a: "A window", alt: ["Window"], hint: "Open the curtains." },
  { q: "What is yours, can be heard, but can't be seen or touched?", a: "Your voice", alt: ["Voice", "My voice"], hint: "Use it to sing." },
  { q: "What has a spine but no bones?", a: "A book", alt: ["Book"], hint: "Read it." },
  { q: "What is black when you buy it, red when you use it, and grey when you throw it away?", a: "Charcoal", alt: ["Coal"], hint: "Barbecue!" },
  { q: "What starts with an E but often only contains one letter?", a: "An envelope", alt: ["Envelope"], hint: "You post it." },
  { q: "What has 13 hearts but no other organs?", a: "A pack of cards", alt: ["Deck of cards", "Cards", "Pack of cards", "A deck of cards"], hint: "Shuffle it." },
  { q: "I'm light as a feather, but even the strongest person can't hold me for long. What am I?", a: "Your breath", alt: ["Breath", "A breath"], hint: "Breathe in…" },
  { q: "What kind of room has no doors or windows?", a: "A mushroom", alt: ["Mushroom"], hint: "It's a fungus." },
  { q: "Where does today come before yesterday?", a: "In the dictionary", alt: ["Dictionary", "The dictionary", "A dictionary"], hint: "Alphabetical order." },
  { q: "What can you serve but never eat?", a: "A tennis ball", alt: ["Tennis ball", "Ball", "Volleyball"], hint: "Wimbledon." },
  { q: "What goes through towns and fields but never moves?", a: "A road", alt: ["Road", "Roads", "Motorway"], hint: "Cars drive on it." },
  { q: "What's orange and sounds like a parrot?", a: "A carrot", alt: ["Carrot"], hint: "It rhymes!" },
);

QX.signs.push(...[
  ["speed40","Maximum speed 40 mph"],["speed50","Maximum speed 50 mph"],["speed70","Maximum speed 70 mph"],["turnright","Turn right"],
  ["eitherside","Pass either side"],["hump","Road hump (speed bump) ahead"],["gate","Level crossing with barrier or gate ahead"],
  ["tunnel","Tunnel ahead"],["narrowsright","Road narrows on the right"],
].map(([id, a]) => ({ q: id, a })));

QX.medications.push(
  { a: "Naproxen", hint: "Painkiller and anti-inflammatory" }, { a: "Tramadol", hint: "Strong painkiller" }, { a: "Doxycycline", hint: "Antibiotic" },
  { a: "Clarithromycin", hint: "Antibiotic" }, { a: "Flucloxacillin", hint: "Antibiotic, often for skin infections" }, { a: "Trimethoprim", hint: "Antibiotic for urine infections" },
  { a: "Bisoprolol", hint: "For the heart and blood pressure" }, { a: "Losartan", hint: "For high blood pressure" }, { a: "Clopidogrel", hint: "Helps stop blood clots" },
  { a: "Apixaban", hint: "Blood thinner" }, { a: "Furosemide", hint: "A 'water tablet'" }, { a: "Gabapentin", hint: "For nerve pain" },
  { a: "Amitriptyline", hint: "Used for nerve pain and depression" }, { a: "Mirtazapine", hint: "Antidepressant" }, { a: "Propranolol", hint: "Beta blocker, also used for anxiety symptoms" },
  { a: "Montelukast", hint: "For asthma" }, { a: "Beclometasone", hint: "Brown 'preventer' asthma inhaler" }, { a: "Fexofenadine", hint: "Antihistamine for hay fever" },
  { a: "Folic acid", hint: "Vitamin taken in early pregnancy" }, { a: "Ferrous sulphate", hint: "Iron tablets" }, { a: "Senna", hint: "Laxative" },
  { a: "Lactulose", hint: "Laxative" }, { a: "Sumatriptan", hint: "For migraines" }, { a: "Melatonin", hint: "Helps with sleep" },
  { a: "Voltarol", hint: "Brand: pain-relief gel" }, { a: "Anadin", hint: "Brand: painkiller" }, { a: "Night Nurse", hint: "Brand: night-time cold and flu remedy" },
  { a: "Savlon", hint: "Brand: antiseptic cream" }, { a: "Sudocrem", hint: "Brand: nappy rash cream" }, { a: "Germolene", hint: "Brand: antiseptic cream" },
);

QX.bibleChars.push(
  { name: "Jacob", alt: ["Israel"], facts: ["He was a twin and was born holding his brother's heel.", "He bought his brother's birthright for a bowl of stew.", "He dreamt of a ladder reaching up to heaven.", "He wrestled with God and was renamed Israel.", "His twelve sons became the twelve tribes of Israel."] },
  { name: "Isaac", facts: ["His name means 'he laughs'.", "His wife was Rebekah.", "He was the father of Jacob and Esau.", "He was nearly sacrificed on Mount Moriah.", "He was the son Abraham and Sarah had in old age."] },
  { name: "Sarah", alt: ["Sarai"], facts: ["God changed her name from Sarai.", "She laughed when she heard she would have a baby.", "She gave birth when she was ninety.", "Her servant was Hagar.", "She was Abraham's wife."] },
  { name: "Elisha", facts: ["He was ploughing with twelve yoke of oxen when he was called.", "He asked for a double portion of his master's spirit.", "He made an iron axe head float.", "He healed Naaman of leprosy.", "He was the prophet who followed Elijah."] },
  { name: "Gideon", facts: ["An angel found him threshing wheat in a winepress.", "He tested God with a fleece.", "God cut his army down to 300 men.", "He defeated the Midianites with trumpets, jars and torches.", "He was a judge of Israel called a 'mighty man of valour'."] },
  { name: "Deborah", facts: ["She held court under a palm tree.", "She sent Barak to fight Sisera's army.", "She sang a famous victory song in Judges 5.", "She was a prophetess.", "She was the only female judge of Israel named in the Book of Judges."] },
  { name: "Nehemiah", facts: ["He was cupbearer to King Artaxerxes.", "He wept when he heard that Jerusalem's walls were broken down.", "He asked the king for permission to go and rebuild.", "His builders worked with a tool in one hand and a weapon in the other.", "He rebuilt the walls of Jerusalem in 52 days."] },
  { name: "Mary Magdalene", alt: ["Mary"], facts: ["Jesus drove seven demons out of her.", "She helped support Jesus' ministry.", "She stood near the cross at the crucifixion.", "She mistook the risen Jesus for the gardener.", "She was the first to see Jesus after he rose from the dead."] },
  { name: "Martha", facts: ["She lived in Bethany.", "Her brother was Lazarus.", "She was busy serving while her sister sat listening to Jesus.", "She complained that her sister wasn't helping.", "Her sister was Mary."] },
  { name: "Abel", facts: ["He kept sheep.", "He offered the firstborn of his flock to God.", "God accepted his offering.", "He was the second son of Adam and Eve.", "He was killed by his brother Cain."] },
  { name: "Cain", facts: ["He was a farmer who worked the ground.", "God was not pleased with his offering.", "God put a mark on him.", "He was the firstborn son of Adam and Eve.", "He killed his brother Abel."] },
  { name: "Nicodemus", facts: ["He was a Pharisee and a ruler of the Jews.", "He came to see Jesus at night.", "Jesus told him he must be born again.", "He helped bury Jesus, bringing myrrh and aloes.", "He asked, \"How can a man be born when he is old?\""] },
  { name: "Pontius Pilate", alt: ["Pilate"], facts: ["He was the Roman governor of Judea.", "His wife warned him about a dream she had.", "He asked, \"What is truth?\"", "He offered the crowd the choice of Jesus or Barabbas.", "He washed his hands in front of the crowd."] },
);

QX.bibleQuotes.push(...[
  ["I will not let thee go, except thou bless me", "Jacob", "Genesis 32:26"],
  ["Let us make man in our image", "God", "Genesis 1:26"],
  ["Where is the lamb for a burnt offering?", "Isaac", "Genesis 22:7"],
  ["Who am I, that I should go unto Pharaoh?", "Moses", "Exodus 3:11"],
  ["Let me die with the Philistines", "Samson", "Judges 16:30"],
  ["Thy people shall be my people, and thy God my God", "Ruth", "Ruth 1:16"],
  ["Call me not Naomi, call me Mara", "Naomi", "Ruth 1:20"],
  ["Behold, to obey is better than sacrifice", "Samuel", "1 Samuel 15:22"],
  ["Is there not a cause?", "David", "1 Samuel 17:29"],
  ["O my son Absalom, my son, my son Absalom!", "David", "2 Samuel 18:33"],
  ["Give therefore thy servant an understanding heart", "Solomon", "1 Kings 3:9"],
  ["The LORD gave, and the LORD hath taken away", "Job", "Job 1:21"],
  ["Woe is me! for I am undone", "Isaiah", "Isaiah 6:5"],
  ["Whom shall I send, and who will go for us?", "God", "Isaiah 6:8"],
  ["Give me here John Baptist's head in a charger", "Herodias's daughter", "Matthew 14:8"],
  ["Thou shalt love thy neighbour as thyself", "Jesus", "Matthew 22:39"],
  ["I know not the man", "Peter", "Matthew 26:72"],
  ["His blood be on us, and on our children", "The crowd", "Matthew 27:25"],
  ["Truly this was the Son of God", "The Roman centurion", "Matthew 27:54"],
  ["Lord, I believe; help thou mine unbelief", "A desperate father", "Mark 9:24"],
  ["Who touched me?", "Jesus", "Luke 8:45"],
  ["Father, forgive them; for they know not what they do", "Jesus", "Luke 23:34"],
  ["Lord, to whom shall we go? thou hast the words of eternal life", "Peter", "John 6:68"],
  ["It is finished", "Jesus", "John 19:30"],
  ["Saul, Saul, why persecutest thou me?", "Jesus", "Acts 9:4"],
  ["Lord, what wilt thou have me to do?", "Paul", "Acts 9:6"],
].map(([q, a, ref]) => ({ q, a, ref })));

// GUESS THE AIRPORT: IATA three-letter codes.
QX.airports = [
  ["LHR","London Heathrow"],["LGW","London Gatwick"],["STN","London Stansted"],["LTN","London Luton"],["LCY","London City"],["SEN","London Southend"],
  ["MAN","Manchester"],["BHX","Birmingham"],["EDI","Edinburgh"],["GLA","Glasgow"],["BRS","Bristol"],["LPL","Liverpool John Lennon"],["NCL","Newcastle"],
  ["EMA","East Midlands"],["LBA","Leeds Bradford"],["BFS","Belfast International"],["BHD","Belfast City"],["ABZ","Aberdeen"],["CWL","Cardiff"],
  ["SOU","Southampton"],["EXT","Exeter"],["NWI","Norwich"],["INV","Inverness"],
  ["JFK","New York JFK"],["LGA","New York LaGuardia"],["EWR","Newark Liberty"],["LAX","Los Angeles"],["SFO","San Francisco"],["ORD","Chicago O'Hare"],
  ["ATL","Atlanta"],["MIA","Miami"],["MCO","Orlando"],["DFW","Dallas/Fort Worth"],["IAH","Houston George Bush"],["SEA","Seattle-Tacoma"],["LAS","Las Vegas"],
  ["BOS","Boston Logan"],["IAD","Washington Dulles"],["YYZ","Toronto Pearson"],["YVR","Vancouver"],
  ["CDG","Paris Charles de Gaulle"],["ORY","Paris Orly"],["AMS","Amsterdam Schiphol"],["FRA","Frankfurt"],["MUC","Munich"],["BER","Berlin Brandenburg"],
  ["MAD","Madrid Barajas"],["BCN","Barcelona"],["FCO","Rome Fiumicino"],["MXP","Milan Malpensa"],["LIS","Lisbon"],["DUB","Dublin"],["ZRH","Zurich"],
  ["GVA","Geneva"],["VIE","Vienna"],["CPH","Copenhagen"],["ARN","Stockholm Arlanda"],["OSL","Oslo"],["HEL","Helsinki"],["ATH","Athens"],["IST","Istanbul"],
  ["WAW","Warsaw Chopin"],["PRG","Prague"],["BUD","Budapest"],["KRK","Kraków"],["AGP","Málaga"],["ALC","Alicante"],["PMI","Palma de Mallorca"],
  ["TFS","Tenerife South"],["FAO","Faro"],
  ["DXB","Dubai"],["DOH","Doha Hamad"],["AUH","Abu Dhabi"],["JED","Jeddah"],["CAI","Cairo"],
  ["LOS","Lagos Murtala Muhammed"],["ABV","Abuja Nnamdi Azikiwe"],["PHC","Port Harcourt"],["KAN","Kano"],["ACC","Accra Kotoka"],["NBO","Nairobi Jomo Kenyatta"],
  ["JNB","Johannesburg O. R. Tambo"],["CPT","Cape Town"],["ADD","Addis Ababa Bole"],["CMN","Casablanca Mohammed V"],["DSS","Dakar Blaise Diagne"],
  ["HND","Tokyo Haneda"],["NRT","Tokyo Narita"],["ICN","Seoul Incheon"],["PEK","Beijing Capital"],["PVG","Shanghai Pudong"],["HKG","Hong Kong"],
  ["SIN","Singapore Changi"],["BKK","Bangkok Suvarnabhumi"],["KUL","Kuala Lumpur"],["DEL","Delhi Indira Gandhi"],["BOM","Mumbai"],
  ["SYD","Sydney"],["MEL","Melbourne"],["AKL","Auckland"],
  ["GRU","São Paulo Guarulhos"],["GIG","Rio de Janeiro Galeão"],["EZE","Buenos Aires Ezeiza"],["MEX","Mexico City"],["CUN","Cancún"],
  ["KIN","Kingston, Jamaica"],["MBJ","Montego Bay"],["BGI","Barbados"],["POS","Port of Spain, Trinidad"],
].map(([code, name]) => ({ q: code, a: name }));

// GUESS THE SUPERHERO: heroes and villains, 5 clues each (hardest first). u = 'marvel' or 'dc'.
QX.heroes = [
  { u: "marvel", name: "Spider-Man", alt: ["Spiderman", "Peter Parker"], facts: ["He lives with his Aunt May in Queens.", "He takes photos for the Daily Bugle.", "He was bitten by a radioactive spider.", "His motto is: with great power comes great responsibility.", "He's your friendly neighbourhood web-slinger."] },
  { u: "marvel", name: "Iron Man", alt: ["Tony Stark", "Ironman"], facts: ["His father Howard founded a weapons company.", "He built his first suit in a cave.", "His AI assistant was called JARVIS.", "He has an arc reactor in his chest.", "He's a billionaire genius in a red and gold suit."] },
  { u: "marvel", name: "Captain America", alt: ["Steve Rogers", "Cap"], facts: ["He was a skinny kid from Brooklyn.", "He was frozen in ice for decades.", "He got his powers from a super-soldier serum.", "He fought in World War II.", "He carries a red, white and blue shield."] },
  { u: "marvel", name: "Thor", facts: ["His brother is Loki.", "His father is Odin.", "He comes from Asgard.", "He is the god of thunder.", "His hammer is called Mjolnir."] },
  { u: "marvel", name: "Hulk", alt: ["The Hulk", "Incredible Hulk", "Bruce Banner"], facts: ["He's a scientist who was exposed to gamma radiation.", "His cousin is She-Hulk.", "\"You wouldn't like me when I'm angry.\"", "The angrier he gets, the stronger he gets.", "He turns into a giant green rage monster."] },
  { u: "marvel", name: "Black Panther", alt: ["T'Challa", "TChalla"], facts: ["He is a king.", "His sister Shuri is a technology genius.", "His suit is made of vibranium.", "He rules Wakanda.", "His people cry \"Wakanda forever!\""] },
  { u: "marvel", name: "Black Widow", alt: ["Natasha Romanoff", "Natasha"], facts: ["She was trained in the Red Room.", "She used to be a Russian spy.", "Her closest friend in the Avengers was Hawkeye.", "She's named after a venomous spider.", "Her name is Natasha Romanoff."] },
  { u: "marvel", name: "Wolverine", alt: ["Logan"], facts: ["He's Canadian.", "His skeleton is coated in adamantium.", "He heals incredibly quickly.", "He's a member of the X-Men.", "Claws come out of his knuckles."] },
  { u: "marvel", name: "Deadpool", alt: ["Wade Wilson"], facts: ["He used to be a mercenary.", "He has a healing factor like Wolverine's.", "He's known as the Merc with a Mouth.", "He talks directly to the audience.", "He wears a red suit and loves chimichangas."] },
  { u: "marvel", name: "Doctor Strange", alt: ["Dr Strange", "Stephen Strange"], facts: ["He was a brilliant but arrogant surgeon.", "A car crash damaged his hands.", "He trained under the Ancient One.", "He lives in a building called the Sanctum Sanctorum.", "He is the Sorcerer Supreme."] },
  { u: "marvel", name: "Captain Marvel", alt: ["Carol Danvers"], facts: ["She was a US Air Force pilot.", "Her powers came from a blast of alien energy.", "She lost her memory and lived with the Kree.", "In the film, her cat Goose is actually an alien.", "Her name is Carol Danvers."] },
  { u: "marvel", name: "Ant-Man", alt: ["Antman", "Scott Lang"], facts: ["He was a thief who had just got out of prison.", "His mentor was Hank Pym.", "He can talk to ants.", "He can grow huge as well as tiny.", "His suit lets him shrink to the size of an insect."] },
  { u: "marvel", name: "Hawkeye", alt: ["Clint Barton"], facts: ["He used to perform in a circus.", "He has a secret family farm.", "He's an expert marksman.", "He uses trick arrows.", "He's the Avenger with a bow and arrow."] },
  { u: "marvel", name: "Thanos", facts: ["He comes from Titan.", "His adopted daughters include Gamora and Nebula.", "He wears a golden gauntlet.", "He wanted all six Infinity Stones.", "He wiped out half of all life with a snap of his fingers."] },
  { u: "marvel", name: "Loki", facts: ["He was adopted.", "He can shapeshift.", "He is the god of mischief.", "His brother is Thor.", "He wears a helmet with long golden horns."] },
  { u: "marvel", name: "Groot", facts: ["He comes from Planet X.", "He can regrow from a twig.", "His best friend is a talking raccoon.", "He's a member of the Guardians of the Galaxy.", "He only ever says three words: \"I am ___\"."] },
  { u: "marvel", name: "Storm", alt: ["Ororo Munroe", "Ororo"], facts: ["She was once worshipped as a goddess in Africa.", "She grew up as a thief in Cairo.", "She's afraid of tight spaces.", "She's a member of the X-Men.", "She can control the weather."] },
  { u: "marvel", name: "Magneto", alt: ["Erik Lehnsherr"], facts: ["He survived a concentration camp as a child.", "His real name is Erik Lehnsherr.", "He wears a helmet that blocks telepaths.", "He's Professor X's old friend and rival.", "He can control metal."] },
  { u: "marvel", name: "Professor X", alt: ["Charles Xavier", "Professor Xavier"], facts: ["He runs a school for gifted youngsters.", "He uses a machine called Cerebro.", "He's the most powerful telepath in the world.", "He uses a wheelchair.", "He founded the X-Men."] },
  { u: "marvel", name: "Scarlet Witch", alt: ["Wanda Maximoff", "Wanda"], facts: ["Her twin brother was Quicksilver.", "She's from Sokovia.", "She trapped a town called Westview inside a fake sitcom.", "She uses red chaos magic.", "Her name is Wanda Maximoff."] },
  { u: "marvel", name: "Venom", alt: ["Eddie Brock"], facts: ["He's an alien from the planet Klyntar.", "He's a symbiote who bonds with a human host.", "His most famous host is Eddie Brock.", "He hates Spider-Man.", "He's black and slimy with a huge toothy grin."] },
  { u: "marvel", name: "Star-Lord", alt: ["Starlord", "Peter Quill"], facts: ["He was taken from Earth as a boy in 1988.", "His mixtape is called Awesome Mix Vol. 1.", "His father turned out to be a living planet.", "He leads the Guardians of the Galaxy.", "His name is Peter Quill."] },
  { u: "dc", name: "Batman", alt: ["Bruce Wayne", "The Batman"], facts: ["His butler is called Alfred.", "His parents were killed outside a theatre.", "His secret base is a cave.", "He protects Gotham City.", "His real name is Bruce Wayne."] },
  { u: "dc", name: "Superman", alt: ["Clark Kent", "Kal-El"], facts: ["His birth name is Kal-El.", "He was raised by a farming couple in Kansas.", "Kryptonite makes him weak.", "He works at the Daily Planet.", "He's the Man of Steel from Krypton."] },
  { u: "dc", name: "Wonder Woman", alt: ["Diana Prince", "Diana"], facts: ["She's from the island of Themyscira.", "She's an Amazon princess.", "Her bracelets deflect bullets.", "Her lasso makes people tell the truth.", "Her name is Diana Prince."] },
  { u: "dc", name: "The Flash", alt: ["Flash", "Barry Allen"], facts: ["He works as a forensic scientist.", "He was struck by lightning in a lab.", "His powers come from the Speed Force.", "He can travel back in time by running.", "He's the fastest man alive."] },
  { u: "dc", name: "Aquaman", alt: ["Arthur Curry"], facts: ["His mother was the queen of Atlantis.", "He carries a trident.", "He can talk to sea creatures.", "He rules Atlantis.", "He's the king of the seven seas."] },
  { u: "dc", name: "The Joker", alt: ["Joker"], facts: ["Nobody really knows his real name.", "He has green hair and a white face.", "His girlfriend is Harley Quinn.", "He's Batman's arch-enemy.", "\"Why so serious?\""] },
  { u: "dc", name: "Harley Quinn", alt: ["Harleen Quinzel"], facts: ["She used to be a psychiatrist called Dr Harleen Quinzel.", "She carries a giant mallet.", "She's a member of the Suicide Squad.", "She was the Joker's girlfriend.", "She dresses like a jester."] },
  { u: "dc", name: "Green Lantern", alt: ["Hal Jordan"], facts: ["He's a test pilot.", "In the classic comics, his power didn't work on anything yellow.", "He's part of an intergalactic police force.", "His power ring can create anything he imagines.", "His ring and lantern glow green."] },
  { u: "dc", name: "Cyborg", alt: ["Victor Stone"], facts: ["He was a star college athlete.", "His father rebuilt him after a terrible accident.", "He can connect to any computer.", "He's a member of the Justice League.", "He's half man, half machine."] },
  { u: "dc", name: "Robin", alt: ["Dick Grayson", "Nightwing"], facts: ["He used to be a circus acrobat.", "His parents were known as the Flying Graysons.", "He later became Nightwing.", "He was the original Boy Wonder.", "He's Batman's sidekick."] },
  { u: "dc", name: "Catwoman", alt: ["Selina Kyle"], facts: ["She's a skilled jewel thief.", "She uses a whip.", "She has a love-hate relationship with Batman.", "She lives in Gotham City.", "Her real name is Selina Kyle."] },
  { u: "dc", name: "Lex Luthor", alt: ["Lex"], facts: ["He's a billionaire businessman.", "In the comics, he once became President of the USA.", "He's bald.", "He runs LexCorp.", "He's Superman's greatest enemy."] },
  { u: "dc", name: "Shazam", alt: ["Billy Batson"], facts: ["He's a teenage foster kid.", "A wizard gave him his powers.", "He used to be called Captain Marvel.", "He turns into a grown-up superhero.", "He transforms by shouting one magic word."] },
  { u: "dc", name: "Supergirl", alt: ["Kara Zor-El", "Kara Danvers", "Kara"], facts: ["She was sent to Earth to look after her baby cousin.", "She arrived years late after getting stuck in the Phantom Zone.", "She has the same powers as her famous cousin.", "She's from Krypton.", "She's Superman's cousin."] },
  { u: "dc", name: "Martian Manhunter", alt: ["J'onn J'onzz", "Jonn Jonzz"], facts: ["He can turn invisible and walk through walls.", "His big weakness is fire.", "He's obsessed with a type of chocolate biscuit called Chocos.", "He's a shapeshifter.", "He's a green alien from Mars."] },
  { u: "dc", name: "Green Arrow", alt: ["Oliver Queen"], facts: ["He was stranded on an island for years.", "He's a billionaire from Star City.", "He uses trick arrows, including one with a boxing glove.", "He dresses like Robin Hood.", "His name is Oliver Queen."] },
  { u: "dc", name: "Poison Ivy", alt: ["Pamela Isley"], facts: ["She's a botanist.", "Her kiss can be deadly.", "She can control plants.", "She's often friends with Harley Quinn.", "She has red hair and wears green leaves."] },
  { u: "dc", name: "Bane", facts: ["He grew up in a prison.", "A drug called Venom makes him super strong.", "He wears a mask.", "He once broke Batman's back.", "He's the masked villain in 'The Dark Knight Rises'."] },
  { u: "dc", name: "The Riddler", alt: ["Riddler", "Edward Nygma"], facts: ["His real name is Edward Nygma.", "He wears green covered in question marks.", "He leaves puzzles at his crime scenes.", "He's a Batman villain.", "He loves riddles."] },
  { u: "dc", name: "The Penguin", alt: ["Penguin", "Oswald Cobblepot"], facts: ["His real name is Oswald Cobblepot.", "He carries an umbrella.", "He owns a club called the Iceberg Lounge.", "He wears a top hat and a monocle.", "He's a Batman villain named after a bird."] },
];

// WHO SAID IT? context shown after each answer.
(() => {
  const CTX = {
    "Let there be light": "God's first words in the creation story. On the first day, God made light and separated it from the darkness.",
    "Am I my brother's keeper?": "Cain's reply when God asked where Abel was. Cain had just killed his brother out of jealousy, because God accepted Abel's offering and not his.",
    "Ye shall not surely die": "The serpent to Eve in the Garden of Eden, contradicting God's warning about the tree of knowledge of good and evil and tempting her to eat its fruit.",
    "The serpent beguiled me, and I did eat": "Eve's answer when God asked what she had done after eating the forbidden fruit. She blamed the serpent.",
    "The woman whom thou gavest to be with me, she gave me of the tree, and I did eat": "Adam's answer when God asked if he had eaten from the forbidden tree. He blamed Eve, and by implication God.",
    "God will provide himself a lamb": "Abraham's reply when Isaac asked where the lamb for the offering was. On Mount Moriah, God provided a ram caught in a thicket instead of Isaac.",
    "Give me children, or else I die": "Rachel to her husband Jacob, in despair because her sister Leah had children and she had none. She later gave birth to Joseph and Benjamin.",
    "Behold, this dreamer cometh": "Joseph's brothers mocking him as he approached, angry about his dreams that they would bow down to him. They went on to sell him into slavery.",
    "Let my people go": "Moses (with Aaron) delivering God's demand to Pharaoh to free the Israelites from slavery. Pharaoh refused, and the plagues of Egypt followed.",
    "As for me and my house, we will serve the LORD": "Joshua near the end of his life, challenging Israel to choose whom they would serve, and declaring his family's choice.",
    "Whither thou goest, I will go": "Ruth, a Moabite widow, refusing to leave her mother-in-law Naomi and promising to go wherever she went.",
    "Speak; for thy servant heareth": "Young Samuel answering God's voice in the night, as the priest Eli had told him to. It marked the start of his life as a prophet.",
    "Who is this uncircumcised Philistine, that he should defy the armies of the living God?": "Young David, outraged that Goliath was mocking Israel's army. He went on to defeat the giant with a sling and a stone.",
    "Thou art the man": "The prophet Nathan to King David, after telling him a story about a rich man who stole a poor man's only lamb. It exposed David's sin with Bathsheba and Uriah.",
    "Divide the living child in two": "King Solomon's test when two women both claimed the same baby. The real mother begged him to give the child away rather than harm it, revealing the truth.",
    "How long halt ye between two opinions?": "Elijah to the people on Mount Carmel before his contest with the prophets of Baal: if the Lord is God, follow him; if Baal, follow him.",
    "Let a double portion of thy spirit be upon me": "Elisha's request to Elijah just before Elijah was taken up to heaven in a whirlwind.",
    "If I perish, I perish": "Queen Esther agreeing to go to the king uninvited, which could mean death, to plead for her people against Haman's plot.",
    "Though he slay me, yet will I trust in him": "Job, in the middle of his terrible suffering, declaring that he would still trust God.",
    "Curse God, and die": "Job's wife, after Job had lost his children, his wealth and his health. Job refused, calling her words foolish.",
    "Here am I; send me": "Isaiah's answer after a vision of God in the Temple, when God asked, 'Whom shall I send, and who will go for us?'",
    "Our God whom we serve is able to deliver us from the burning fiery furnace": "Shadrach, Meshach and Abednego refusing to bow to King Nebuchadnezzar's golden statue. They were thrown into the furnace and came out unharmed.",
    "My God hath sent his angel, and hath shut the lions' mouths": "Daniel calling up to King Darius from the lions' den, the morning after he was thrown in for praying to God.",
    "I am an Hebrew; and I fear the LORD, the God of heaven": "Jonah telling the terrified sailors who he was during the storm, while running away from God's call to go to Nineveh. They soon threw him overboard.",
    "Behold the handmaid of the Lord; be it unto me according to thy word": "Mary's answer to the angel Gabriel, who had told her she would give birth to Jesus.",
    "Lord, now lettest thou thy servant depart in peace": "Simeon, an old man in the Temple who had been promised he would see the Messiah before he died, holding the baby Jesus.",
    "Behold the Lamb of God": "John the Baptist, seeing Jesus walking towards him by the River Jordan.",
    "Can there any good thing come out of Nazareth?": "Nathanael's doubtful reaction when Philip told him about Jesus of Nazareth. After meeting Jesus, he believed.",
    "How can a man be born when he is old?": "Nicodemus, a Pharisee who came to Jesus at night, puzzled when Jesus told him he must be born again.",
    "Thou art the Christ, the Son of the living God": "Peter's answer when Jesus asked the disciples, 'But whom say ye that I am?'",
    "Silver and gold have I none; but such as I have give I thee": "Peter to a man who had been lame from birth, begging at the Temple gate. Peter then healed him in the name of Jesus.",
    "Suffer little children to come unto me": "Jesus, when his disciples tried to stop people bringing children to him. 'Suffer' here means 'let' or 'allow'.",
    "Go, and sin no more": "Jesus to a woman caught in adultery, after none of her accusers would throw the first stone.",
    "Not my will, but thine, be done": "Jesus praying in the Garden of Gethsemane on the night before his crucifixion.",
    "Behold, Lord, the half of my goods I give to the poor": "Zacchaeus, the tax collector of Jericho, after Jesus came to his house. He also promised to pay back four times anything he had taken unfairly.",
    "What is truth?": "Pontius Pilate questioning Jesus before the crucifixion, after Jesus said he came into the world to bear witness to the truth.",
    "Hail, master": "Judas Iscariot greeting Jesus in Gethsemane. His kiss was the signal for the soldiers to arrest Jesus.",
    "Lord, remember me when thou comest into thy kingdom": "One of the two criminals crucified beside Jesus. Jesus replied, 'To day shalt thou be with me in paradise.'",
    "Rabboni": "Mary Magdalene, the moment she recognised the risen Jesus outside the tomb. It means 'Master' or 'Teacher'.",
    "My Lord and my God": "Thomas, when he finally saw the risen Jesus for himself, a week after doubting the other disciples.",
    "Lord, lay not this sin to their charge": "Stephen, the first Christian martyr, praying for the people stoning him to death. A young man called Saul was watching.",
    "Sirs, what must I do to be saved?": "A jailer in Philippi, after an earthquake opened the prison holding Paul and Silas. He and his household were baptised that same night.",
    "Almost thou persuadest me to be a Christian": "King Agrippa, after Paul told him the story of his conversion during his trial.",
    "I have fought a good fight, I have finished my course, I have kept the faith": "Paul writing to Timothy near the end of his life, believing his death was close.",
    "I will not let thee go, except thou bless me": "Jacob, wrestling all night with a mysterious man, understood to be God. He was blessed and renamed Israel.",
    "Let us make man in our image": "God on the sixth day of creation, just before creating human beings.",
    "Where is the lamb for a burnt offering?": "Isaac to his father Abraham on the way up Mount Moriah, carrying the wood, not knowing that he was meant to be the sacrifice.",
    "Who am I, that I should go unto Pharaoh?": "Moses at the burning bush, doubting himself when God called him to lead the Israelites out of Egypt.",
    "Let me die with the Philistines": "Samson's last words. Blind and captured, he pushed down the pillars of the Philistine temple, killing himself and thousands of his enemies.",
    "Thy people shall be my people, and thy God my God": "Ruth to Naomi, part of her famous promise of loyalty to her mother-in-law.",
    "Call me not Naomi, call me Mara": "Naomi returning to Bethlehem after losing her husband and both sons. Naomi means 'pleasant'; Mara means 'bitter'.",
    "Behold, to obey is better than sacrifice": "Samuel rebuking King Saul, who had disobeyed God and kept the best animals, claiming they were for a sacrifice.",
    "Is there not a cause?": "Young David answering his older brother Eliab, who accused him of only coming to watch the battle against Goliath.",
    "O my son Absalom, my son, my son Absalom!": "King David's grief on hearing that his son Absalom, who had rebelled against him, had been killed.",
    "Give therefore thy servant an understanding heart": "Young King Solomon, when God offered him anything he wanted in a dream. God was pleased that he asked for wisdom rather than riches.",
    "The LORD gave, and the LORD hath taken away": "Job, after hearing that he had lost his children and all his wealth in a single day.",
    "Woe is me! for I am undone": "Isaiah, overwhelmed after seeing a vision of God's holiness in the Temple.",
    "Whom shall I send, and who will go for us?": "God's question in Isaiah's vision. Isaiah answered, 'Here am I; send me.'",
    "Give me here John Baptist's head in a charger": "Herodias's daughter, prompted by her mother, after her dance pleased King Herod so much that he promised her anything she asked.",
    "Thou shalt love thy neighbour as thyself": "Jesus naming the second greatest commandment, after loving God, when a lawyer asked him which commandment was the greatest.",
    "I know not the man": "Peter, denying that he knew Jesus for the second time while Jesus was on trial, just as Jesus had predicted.",
    "His blood be on us, and on our children": "The crowd's reply when Pilate washed his hands and declared himself innocent of Jesus' death.",
    "Truly this was the Son of God": "A Roman centurion and the soldiers with him, after the earthquake and darkness when Jesus died.",
    "Lord, I believe; help thou mine unbelief": "A father whose son was possessed, after Jesus told him all things are possible to him that believes. Jesus then healed the boy.",
    "Who touched me?": "Jesus, when a woman who had been bleeding for twelve years touched the edge of his clothes in a crowd and was healed.",
    "Father, forgive them; for they know not what they do": "Jesus on the cross, praying for the people who were crucifying him.",
    "Lord, to whom shall we go? thou hast the words of eternal life": "Peter, when many followers left Jesus and Jesus asked the twelve disciples if they would leave too.",
    "It is finished": "Jesus' last words on the cross in John's Gospel.",
    "Saul, Saul, why persecutest thou me?": "Jesus speaking from heaven to Saul on the road to Damascus, in a light so bright it blinded him.",
    "Lord, what wilt thou have me to do?": "Saul (later Paul), trembling on the road to Damascus after Jesus spoke to him.",
  };
  QX.bibleQuotes.forEach((x) => { x.ctx = CTX[x.q] || ''; });
})();

// HARD MODE BANKS + LINGO 6/7
QX.millionaire.push(...[
  ["Which element has the chemical symbol 'W'?", 'Tungsten', 'Tin', 'Titanium', 'Tellurium'],
  ['In which year did the Berlin Wall fall?', '1989', '1987', '1991', '1985'],
  ['What is the capital of New Zealand?', 'Wellington', 'Auckland', 'Christchurch', 'Hamilton'],
  ["Who painted 'The Night Watch'?", 'Rembrandt', 'Vermeer', 'Van Gogh', 'Rubens'],
  ['What is the largest moon of Saturn?', 'Titan', 'Europa', 'Ganymede', 'Enceladus'],
  ['How many bones are in the adult human body?', '206', '212', '198', '230'],
  ['Which planet has the shortest day?', 'Jupiter', 'Saturn', 'Earth', 'Mercury'],
  ["Which composer wrote 'The Four Seasons'?", 'Vivaldi', 'Bach', 'Handel', 'Mozart'],
  ['What is the longest river in Europe?', 'Volga', 'Danube', 'Rhine', 'Dnieper'],
  ['In which country is the ancient city of Petra?', 'Jordan', 'Egypt', 'Lebanon', 'Syria'],
  ['Which author created the detective Hercule Poirot?', 'Agatha Christie', 'Dorothy L. Sayers', 'Arthur Conan Doyle', 'P. D. James'],
  ['What is the smallest prime number?', '2', '1', '3', '0'],
  ["Who was known as the 'Nine Days' Queen'?", 'Lady Jane Grey', 'Mary I', 'Anne Boleyn', 'Catherine Howard'],
  ['In HTML, what does the H stand for?', 'HyperText', 'High', 'Hyperlink', 'Home'],
  ["Which gas makes up about 78% of Earth's atmosphere?", 'Nitrogen', 'Oxygen', 'Argon', 'Carbon dioxide'],
  ['Counting overseas territories, which country has the most time zones?', 'France', 'Russia', 'United States', 'United Kingdom'],
  ["Who wrote 'One Hundred Years of Solitude'?", 'Gabriel García Márquez', 'Isabel Allende', 'Mario Vargas Llosa', 'Jorge Luis Borges'],
  ['Which blood type is known as the universal donor?', 'O negative', 'AB positive', 'O positive', 'A negative'],
  ['In what year did the Titanic sink?', '1912', '1910', '1914', '1905'],
  ['Which Shakespeare play features the character Shylock?', 'The Merchant of Venice', 'Othello', 'Twelfth Night', 'Measure for Measure'],
  ['What is the square root of 169?', '13', '12', '14', '17'],
  ['Which African country was formerly known as Abyssinia?', 'Ethiopia', 'Eritrea', 'Somalia', 'Sudan'],
  ['How many players does a rugby union team have on the pitch?', '15', '13', '11', '12'],
  ['Who was the first woman to win a Nobel Prize?', 'Marie Curie', 'Dorothy Hodgkin', 'Rosalind Franklin', 'Ada Lovelace'],
  ['Counting polar deserts, what is the largest desert in the world?', 'Antarctic Desert', 'Sahara', 'Arctic Desert', 'Gobi'],
  ['Which organ produces insulin?', 'Pancreas', 'Liver', 'Kidney', 'Spleen'],
  ['What is the capital of Turkey?', 'Ankara', 'Istanbul', 'Izmir', 'Bursa'],
  ['In which ship did Sir Francis Drake sail around the world?', 'Golden Hind', 'Mary Rose', 'Victory', 'Endeavour'],
  ['What is the chemical formula for table salt?', 'NaCl', 'KCl', 'NaOH', 'CaCl₂'],
  ['Which planet was reclassified as a dwarf planet in 2006?', 'Pluto', 'Ceres', 'Eris', 'Neptune'],
].map(([q, ...a]) => ({ lvl: 4, q, a })));
QX.chaseHard = [
  ['What is the capital of Kazakhstan?', 'Astana', 'Almaty', 'Bishkek'],
  ["Which element has the symbol 'K'?", 'Potassium', 'Krypton', 'Calcium'],
  ['How many sides does a dodecagon have?', '12', '10', '20'],
  ["Who wrote 'The Canterbury Tales'?", 'Geoffrey Chaucer', 'John Milton', 'William Langland'],
  ['What is the largest organ of the human body?', 'Skin', 'Liver', 'Lungs'],
  ['What is 15% of 240?', '36', '32', '40'],
  ['Which country gave the Statue of Liberty to the USA?', 'France', 'Britain', 'Spain'],
  ['Who discovered penicillin?', 'Alexander Fleming', 'Louis Pasteur', 'Joseph Lister'],
  ['What is the official language of Brazil?', 'Portuguese', 'Spanish', 'Italian'],
  ['What is the longest bone in the human body?', 'Femur', 'Tibia', 'Humerus'],
  ['Which sea separates Saudi Arabia from Africa?', 'Red Sea', 'Arabian Sea', 'Dead Sea'],
  ['What is the capital of Morocco?', 'Rabat', 'Casablanca', 'Marrakesh'],
  ['How many minutes are in a day?', '1,440', '1,240', '1,640'],
  ['Which metal is liquid at room temperature?', 'Mercury', 'Gallium', 'Lead'],
  ['Which spice comes from the crocus flower?', 'Saffron', 'Turmeric', 'Paprika'],
  ['What is the capital of Canada?', 'Ottawa', 'Toronto', 'Montreal'],
  ['Which is the deepest ocean?', 'Pacific', 'Atlantic', 'Indian'],
  ['Who painted the ceiling of the Sistine Chapel?', 'Michelangelo', 'Raphael', 'Leonardo da Vinci'],
  ['What is the freezing point of water in Fahrenheit?', '32°F', '0°F', '12°F'],
  ['In Greek mythology, who is the god of the sea?', 'Poseidon', 'Zeus', 'Hades'],
  ['How many hearts does an octopus have?', '3', '2', '8'],
  ['What is the chemical symbol for gold?', 'Au', 'Ag', 'Gd'],
  ['What is the smallest country in the world?', 'Vatican City', 'Monaco', 'San Marino'],
  ['Which is the longest motorway in the UK?', 'M6', 'M1', 'M25'],
  ['What is the capital of Vietnam?', 'Hanoi', 'Ho Chi Minh City', 'Hue'],
  ['Which language has the most native speakers?', 'Mandarin Chinese', 'English', 'Spanish'],
  ['In which country is Machu Picchu?', 'Peru', 'Bolivia', 'Chile'],
  ["Who composed 'Messiah'?", 'Handel', 'Bach', 'Haydn'],
  ['How many strings does a standard violin have?', '4', '5', '6'],
  ['What is the capital of Switzerland?', 'Bern', 'Zurich', 'Geneva'],
  ['Which planet has the most moons discovered so far?', 'Saturn', 'Jupiter', 'Uranus'],
  ['What is the hardest natural substance?', 'Diamond', 'Quartz', 'Granite'],
  ['How many years are in a millennium?', '1,000', '100', '10,000'],
  ['Which English king was killed at the Battle of Bosworth?', 'Richard III', 'Henry VI', 'Edward IV'],
  ['What is the largest planet in our solar system?', 'Jupiter', 'Saturn', 'Neptune'],
  ['What is the main language spoken in Argentina?', 'Spanish', 'Portuguese', 'English'],
  ['How many degrees are in the angles of a triangle added together?', '180', '360', '90'],
  ['Which famous clock tower houses Big Ben?', 'Elizabeth Tower', 'Victoria Tower', 'Clock Tower of Westminster Abbey'],
  ['What is the capital of Egypt?', 'Cairo', 'Alexandria', 'Giza'],
  ['Who wrote the novel Frankenstein?', 'Mary Shelley', 'Bram Stoker', 'Emily Brontë'],
].map(([q, ...a]) => ({ q, a }));
QX.lingo6 = 'ANSWER BASKET BRIDGE BUTTER CAMERA CANDLE CASTLE CHEESE CHERRY CIRCLE COFFEE COOKIE DINNER DOCTOR DRAGON ENERGY ENGINE FAMILY FLOWER FOREST FRIEND GARDEN GINGER GOLDEN GUITAR HAMMER HEALTH ISLAND JACKET JUNGLE KITTEN LADDER LETTER MARKET MEMORY MIRROR MONKEY NATURE ORANGE PALACE PARROT PENCIL PEPPER PICNIC PILLOW PLANET POCKET POTATO PUZZLE RABBIT RIBBON ROCKET SCHOOL SECRET SILVER SISTER SPIDER SPRING STREET SUMMER TICKET TOMATO TUNNEL TURKEY VELVET WINDOW WINTER WIZARD YELLOW BANANA BOTTLE CARROT CRAYON HONEST KETTLE LEGEND MAGNET MUFFIN NEEDLE OYSTER PEANUT PIRATE REMOTE SALMON SANDAL SHADOW SLEIGH SPONGE STABLE TINSEL TOFFEE TROPHY VOYAGE WALNUT WEALTH BREEZE FROZEN PARADE TEMPLE CANVAS ANCHOR BEACON CACTUS FALCON GRAVEL'.split(' ');
QX.lingo7 = 'BALLOON BATTERY BLANKET CABBAGE CAPTAIN CARAVAN CHICKEN CHIMNEY COLLEGE CONCERT COUNTRY CRYSTAL CUSHION DIAMOND DOLPHIN FASHION FEATHER FESTIVE FICTION FREEDOM GALLERY GIRAFFE HARMONY HOLIDAY JOURNEY JUSTICE KITCHEN LANTERN LIBRARY MACHINE MAGICAL MESSAGE MISSION MONSTER MORNING MYSTERY NETWORK OCTOPUS ORCHARD PANCAKE PENGUIN PICTURE PILGRIM PLASTIC PRESENT PROJECT PUDDING PYRAMID RAINBOW ROUTINE SAUSAGE SCIENCE SHELTER SNOWMAN SOLDIER SPINACH STATION SUNRISE TEACHER THEATRE THUNDER TORNADO TRUMPET UNICORN VAMPIRE VICTORY VILLAGE VOLCANO WARRIOR WEATHER WEEKEND WHISKER WHISTLE CARAMEL CHAPTER CLIMATE COMFORT CRACKER CUSTARD DESSERT EVENING FORTUNE GRAVITY HEADSET HONESTY IMAGINE ORGANIC PATIENT PERFUME POPCORN QUALITY SILENCE STADIUM TRAFFIC BISCUIT CHAMBER CORONET ECLIPSE GLACIER JASMINE MERMAID'.split(' ');

// LONDON UNDERGROUND (emoji rebus). lines: B Bakerloo, C Central, Ci Circle, D District, H Hammersmith & City, J Jubilee, M Metropolitan, N Northern, P Piccadilly, V Victoria, W Waterloo & City
QX.tube = [{"answer": "Acton Town", "clue": "🎭🔛🏙️", "lines": ["D", "P"]}, {"answer": "Aldgate", "clue": "🧓🚪", "lines": ["Ci", "M"]}, {"answer": "Aldgate East", "clue": "🧓🚪🌅", "lines": ["D", "H"]}, {"answer": "Alperton", "clue": "🏔️🤔⚖️", "lines": ["P"]}, {"answer": "Amersham", "clue": "🔨🥸", "lines": ["M"]}, {"answer": "Angel", "clue": "👼", "lines": ["N"]}, {"answer": "Archway", "clue": "⛩️🛣️", "lines": ["N"]}, {"answer": "Arnos Grove", "clue": "😮👃🌳", "lines": ["P"]}, {"answer": "Arsenal", "clue": "🔴⚽💥", "lines": ["P"]}, {"answer": "Baker Street", "clue": "🍞👨‍🍳🛣️", "lines": ["B", "Ci", "H", "J", "M"]}, {"answer": "Balham", "clue": "⚽🍖", "lines": ["N"]}, {"answer": "Bank", "clue": "🏦", "lines": ["C", "N", "W"]}, {"answer": "Barbican", "clue": "🍸🐝🥫", "lines": ["Ci", "H", "M"]}, {"answer": "Barking", "clue": "🐶🗣️", "lines": ["D", "H"]}, {"answer": "Barkingside", "clue": "🐶🗣️↔️", "lines": ["C"]}, {"answer": "Barons Court", "clue": "🎩👑⚖️", "lines": ["D", "P"]}, {"answer": "Battersea Power Station", "clue": "🥣🌊⚡🏭", "lines": ["N"], "alt": ["Battersea"]}, {"answer": "Bayswater", "clue": "🐎💧", "lines": ["Ci", "D"]}, {"answer": "Becontree", "clue": "🥓🌳", "lines": ["D"]}, {"answer": "Belsize Park", "clue": "🔔📏🏞️", "lines": ["N"]}, {"answer": "Bermondsey", "clue": "🐻🌙👀", "lines": ["J"]}, {"answer": "Bethnal Green", "clue": "🎰💅🟩", "lines": ["C"]}, {"answer": "Blackfriars", "clue": "⚫🍳🍳", "lines": ["Ci", "D"]}, {"answer": "Blackhorse Road", "clue": "⚫🐴🛣️", "lines": ["V"]}, {"answer": "Bond Street", "clue": "🕵️‍♂️🍸🛣️", "lines": ["C", "J"]}, {"answer": "Borough", "clue": "🐇🕳️", "lines": ["N"]}, {"answer": "Boston Manor", "clue": "🇺🇸🫖🏰", "lines": ["P"]}, {"answer": "Bounds Green", "clue": "🦘🟩", "lines": ["P"]}, {"answer": "Bow Road", "clue": "🎀🛣️", "lines": ["D", "H"]}, {"answer": "Brent Cross", "clue": "🪿✝️", "lines": ["N"]}, {"answer": "Brixton", "clue": "🧱⚖️", "lines": ["V"]}, {"answer": "Bromley-by-Bow", "clue": "🧹🌿➡️🎀", "lines": ["D", "H"], "alt": ["Bromley by Bow"]}, {"answer": "Buckhurst Hill", "clue": "🦌🤕⛰️", "lines": ["C"]}, {"answer": "Burnt Oak", "clue": "🔥🌳", "lines": ["N"]}, {"answer": "Caledonian Road", "clue": "🏴󠁧󠁢󠁳󠁣󠁴󠁿🛣️", "lines": ["P"]}, {"answer": "Camden Town", "clue": "📸🦁🏙️", "lines": ["N"]}, {"answer": "Canada Water", "clue": "🇨🇦💧", "lines": ["J"]}, {"answer": "Canary Wharf", "clue": "🐤⚓", "lines": ["J"]}, {"answer": "Canning Town", "clue": "🥫🏭🏙️", "lines": ["J"]}, {"answer": "Cannon Street", "clue": "🏴‍☠️💥🛣️", "lines": ["Ci", "D"]}, {"answer": "Canons Park", "clue": "💥💥🏞️", "lines": ["J"]}, {"answer": "Chalfont & Latimer", "clue": "🖍️🔤➕⏰🐢", "lines": ["M"], "alt": ["Chalfont and Latimer"]}, {"answer": "Chalk Farm", "clue": "🖍️🚜", "lines": ["N"]}, {"answer": "Chancery Lane", "clue": "🎲🛣️", "lines": ["C"]}, {"answer": "Charing Cross", "clue": "🔥✝️", "lines": ["B", "N"]}, {"answer": "Chesham", "clue": "♟️🍖", "lines": ["M"]}, {"answer": "Chigwell", "clue": "🐣🪣", "lines": ["C"]}, {"answer": "Chiswick Park", "clue": "🧀🕯️🏞️", "lines": ["D"]}, {"answer": "Chorleywood", "clue": "🧹🌲", "lines": ["M"]}, {"answer": "Clapham Common", "clue": "👏🍖🏞️", "lines": ["N"]}, {"answer": "Clapham North", "clue": "👏🍖⬆️", "lines": ["N"]}, {"answer": "Clapham South", "clue": "👏🍖⬇️", "lines": ["N"]}, {"answer": "Cockfosters", "clue": "🐓👨‍👩‍👧", "lines": ["P"]}, {"answer": "Colindale", "clue": "🐕🏞️", "lines": ["N"]}, {"answer": "Colliers Wood", "clue": "⛏️👷🌲", "lines": ["N"]}, {"answer": "Covent Garden", "clue": "⛪🧕🌷", "lines": ["P"]}, {"answer": "Croxley", "clue": "🐊🐊🍃", "lines": ["M"]}, {"answer": "Dagenham East", "clue": "🗡️🍖🌅", "lines": ["D"]}, {"answer": "Dagenham Heathway", "clue": "🗡️🍖🔥🛣️", "lines": ["D"]}, {"answer": "Debden", "clue": "💃🦁", "lines": ["C"]}, {"answer": "Dollis Hill", "clue": "🪆⛰️", "lines": ["J"]}, {"answer": "Ealing Broadway", "clue": "🩹↔️🛣️", "lines": ["C", "D"]}, {"answer": "Ealing Common", "clue": "🩹🏞️", "lines": ["D", "P"]}, {"answer": "Earl's Court", "clue": "🫖⚖️", "lines": ["D", "P"], "alt": ["Earls Court"]}, {"answer": "East Acton", "clue": "🌅🎭🔛", "lines": ["C"]}, {"answer": "Eastcote", "clue": "🌅🧥", "lines": ["M", "P"]}, {"answer": "East Finchley", "clue": "🌅🐦", "lines": ["N"]}, {"answer": "East Ham", "clue": "🌅🍖", "lines": ["D", "H"]}, {"answer": "East Putney", "clue": "🌅⛳", "lines": ["D"]}, {"answer": "Edgware", "clue": "🔪👗", "lines": ["N"]}, {"answer": "Edgware Road", "clue": "🔪👗🛣️", "lines": ["B", "Ci", "D", "H"]}, {"answer": "Elephant & Castle", "clue": "🐘🏰", "lines": ["B", "N"], "alt": ["Elephant and Castle"]}, {"answer": "Elm Park", "clue": "🌳🏞️🍁", "lines": ["D"]}, {"answer": "Embankment", "clue": "Ⓜ️🏦🌿", "lines": ["B", "Ci", "D", "N"]}, {"answer": "Epping", "clue": "📧🔔", "lines": ["C"]}, {"answer": "Euston", "clue": "🫵🪨", "lines": ["N", "V"]}, {"answer": "Euston Square", "clue": "🫵🪨⬛", "lines": ["Ci", "H", "M"]}, {"answer": "Fairlop", "clue": "🎡✂️", "lines": ["C"]}, {"answer": "Farringdon", "clue": "🔭💍🎓", "lines": ["Ci", "H", "M"]}, {"answer": "Finchley Central", "clue": "🐦🎯", "lines": ["N"]}, {"answer": "Finchley Road", "clue": "🐦🛣️", "lines": ["J", "M"]}, {"answer": "Finsbury Park", "clue": "🐟⚰️🏞️", "lines": ["P", "V"]}, {"answer": "Fulham Broadway", "clue": "🍽️🍖↔️🛣️", "lines": ["D"]}, {"answer": "Gants Hill", "clue": "🐜🐜⛰️", "lines": ["C"]}, {"answer": "Gloucester Road", "clue": "🧤⭐🛣️", "lines": ["Ci", "D", "P"]}, {"answer": "Golders Green", "clue": "🥇🥇🟩", "lines": ["N"]}, {"answer": "Goldhawk Road", "clue": "🥇🦅🛣️", "lines": ["Ci", "H"]}, {"answer": "Goodge Street", "clue": "👍🛣️", "lines": ["N"]}, {"answer": "Grange Hill", "clue": "🏚️🌾⛰️", "lines": ["C"]}, {"answer": "Great Portland Street", "clue": "🙌🍷🏝️🛣️", "lines": ["Ci", "H", "M"]}, {"answer": "Greenford", "clue": "🟩🚗", "lines": ["C"]}, {"answer": "Green Park", "clue": "🟩🏞️", "lines": ["J", "P", "V"]}, {"answer": "Gunnersbury", "clue": "🔫⚰️", "lines": ["D"]}, {"answer": "Hainault", "clue": "🌾🚫", "lines": ["C"]}, {"answer": "Hammersmith", "clue": "🔨⚒️", "lines": ["Ci", "D", "H", "P"]}, {"answer": "Hampstead", "clue": "🍖🛏️", "lines": ["N"]}, {"answer": "Hanger Lane", "clue": "🪝👕🛣️", "lines": ["C"]}, {"answer": "Harlesden", "clue": "🏍️🦁", "lines": ["B"]}, {"answer": "Harrow & Wealdstone", "clue": "🚜➕🗡️🪨", "lines": ["B"], "alt": ["Harrow and Wealdstone"]}, {"answer": "Harrow-on-the-Hill", "clue": "🚜🔛⛰️", "lines": ["M"], "alt": ["Harrow on the Hill"]}, {"answer": "Hatton Cross", "clue": "🎩⚖️✝️", "lines": ["P"]}, {"answer": "Heathrow Terminals 2 & 3", "clue": "🔥🚣✈️2️⃣3️⃣", "lines": ["P"], "alt": ["Heathrow Terminals 2 and 3", "Heathrow 2 and 3", "Heathrow Terminal 2"]}, {"answer": "Heathrow Terminal 4", "clue": "🔥🚣✈️4️⃣", "lines": ["P"], "alt": ["Heathrow 4"]}, {"answer": "Heathrow Terminal 5", "clue": "🔥🚣✈️5️⃣", "lines": ["P"], "alt": ["Heathrow 5"]}, {"answer": "Hendon Central", "clue": "🐔🎓🎯", "lines": ["N"]}, {"answer": "High Barnet", "clue": "🔝🛖🥅", "lines": ["N"]}, {"answer": "Highbury & Islington", "clue": "🔝⚰️➕🏝️⚖️", "lines": ["V"], "alt": ["Highbury and Islington"]}, {"answer": "Highgate", "clue": "🔝🚪", "lines": ["N"]}, {"answer": "High Street Kensington", "clue": "🔝🛣️👑🏰", "lines": ["Ci", "D"]}, {"answer": "Hillingdon", "clue": "⛰️💍🎓", "lines": ["M", "P"]}, {"answer": "Holborn", "clue": "🕳️👶", "lines": ["C", "P"]}, {"answer": "Holland Park", "clue": "🌷🇳🇱🏞️", "lines": ["C"]}, {"answer": "Holloway Road", "clue": "🪵🕳️↔️🛣️", "lines": ["P"]}, {"answer": "Hornchurch", "clue": "📯⛪", "lines": ["D"]}, {"answer": "Hounslow Central", "clue": "🐕🐢🎯", "lines": ["P"]}, {"answer": "Hounslow East", "clue": "🐕🐢🌅", "lines": ["P"]}, {"answer": "Hounslow West", "clue": "🐕🐢🌇", "lines": ["P"]}, {"answer": "Hyde Park Corner", "clue": "🙈🏞️📐", "lines": ["P"]}, {"answer": "Ickenham", "clue": "🤢🍖", "lines": ["M", "P"]}, {"answer": "Kennington", "clue": "🏏🥚🏟️", "lines": ["N"]}, {"answer": "Kensal Green", "clue": "🧂🟩", "lines": ["B"]}, {"answer": "Kensington (Olympia)", "clue": "🏛️🏅", "lines": ["D"], "alt": ["Kensington Olympia", "Olympia"]}, {"answer": "Kentish Town", "clue": "🍏🍺🏙️", "lines": ["N"]}, {"answer": "Kenton", "clue": "👱‍♂️⚖️", "lines": ["B"]}, {"answer": "Kew Gardens", "clue": "🧍🧍🧍🌷", "lines": ["D"]}, {"answer": "Kilburn", "clue": "🔪🔥", "lines": ["J"]}, {"answer": "Kilburn Park", "clue": "🔪🔥🏞️", "lines": ["B"]}, {"answer": "Kingsbury", "clue": "🤴⚰️", "lines": ["J"]}, {"answer": "King's Cross St Pancras", "clue": "🤴✝️😇🍳", "lines": ["Ci", "H", "M", "N", "P", "V"], "alt": ["Kings Cross", "Kings Cross St Pancras", "Kings Cross Saint Pancras", "St Pancras"]}, {"answer": "Knightsbridge", "clue": "🛡️⚔️🌉", "lines": ["P"]}, {"answer": "Ladbroke Grove", "clue": "👦💸🌳", "lines": ["Ci", "H"]}, {"answer": "Lambeth North", "clue": "🐑⬆️", "lines": ["B"]}, {"answer": "Lancaster Gate", "clue": "💣✈️🚪", "lines": ["C"]}, {"answer": "Latimer Road", "clue": "⏰🐢🛣️", "lines": ["Ci", "H"]}, {"answer": "Leicester Square", "clue": "🧀🟥⬛", "lines": ["N", "P"]}, {"answer": "Leyton", "clue": "🛏️⚖️", "lines": ["C"]}, {"answer": "Leytonstone", "clue": "🛏️⚖️🪨", "lines": ["C"]}, {"answer": "Liverpool Street", "clue": "🫁🏊🛣️", "lines": ["C", "Ci", "H", "M"]}, {"answer": "London Bridge", "clue": "🌉🎶⬇️", "lines": ["J", "N"]}, {"answer": "Loughton", "clue": "😂⚖️", "lines": ["C"]}, {"answer": "Maida Vale", "clue": "👰🧕", "lines": ["B"]}, {"answer": "Manor House", "clue": "🏰🏠", "lines": ["P"]}, {"answer": "Mansion House", "clue": "🏛️🏠", "lines": ["Ci", "D"]}, {"answer": "Marble Arch", "clue": "🔮⛩️", "lines": ["C"]}, {"answer": "Marylebone", "clue": "👰🦴", "lines": ["B"]}, {"answer": "Mile End", "clue": "📏🔚", "lines": ["C", "D", "H"]}, {"answer": "Mill Hill East", "clue": "🏭⛰️🌅", "lines": ["N"]}, {"answer": "Monument", "clue": "🗽", "lines": ["Ci", "D"]}, {"answer": "Moorgate", "clue": "🐄🚪", "lines": ["Ci", "H", "M", "N"]}, {"answer": "Moor Park", "clue": "🐄🏞️", "lines": ["M"]}, {"answer": "Morden", "clue": "➕🦁", "lines": ["N"]}, {"answer": "Mornington Crescent", "clue": "🌅🌙", "lines": ["N"]}, {"answer": "Neasden", "clue": "🦵🦵🦁", "lines": ["J"]}, {"answer": "Newbury Park", "clue": "🆕⚰️🏞️", "lines": ["C"]}, {"answer": "Nine Elms", "clue": "9️⃣🌳", "lines": ["N"]}, {"answer": "North Acton", "clue": "⬆️🎭🔛", "lines": ["C"]}, {"answer": "North Ealing", "clue": "⬆️🩹", "lines": ["P"]}, {"answer": "North Greenwich", "clue": "⬆️🟩🧙‍♀️", "lines": ["J"]}, {"answer": "North Harrow", "clue": "⬆️🚜", "lines": ["M"]}, {"answer": "North Wembley", "clue": "⬆️⚽🏟️", "lines": ["B"]}, {"answer": "Northfields", "clue": "⬆️🌾🌾", "lines": ["P"]}, {"answer": "Northolt", "clue": "⬆️🛑", "lines": ["C"]}, {"answer": "Northwick Park", "clue": "⬆️🕯️🏞️", "lines": ["M"]}, {"answer": "Northwood", "clue": "⬆️🌲", "lines": ["M"]}, {"answer": "Northwood Hills", "clue": "⬆️🌲⛰️", "lines": ["M"]}, {"answer": "Notting Hill Gate", "clue": "🪢⛰️🚪", "lines": ["C", "Ci", "D"]}, {"answer": "Oakwood", "clue": "🌰🪵", "lines": ["P"]}, {"answer": "Old Street", "clue": "👴🛣️", "lines": ["N"]}, {"answer": "Osterley", "clue": "🦪🍃", "lines": ["P"]}, {"answer": "Oval", "clue": "🥚", "lines": ["N"]}, {"answer": "Oxford Circus", "clue": "🐂🚗🎪", "lines": ["B", "C", "V"]}, {"answer": "Paddington", "clue": "🐻🧥🥪", "lines": ["B", "Ci", "D", "H"]}, {"answer": "Park Royal", "clue": "🏞️👑", "lines": ["P"]}, {"answer": "Parsons Green", "clue": "⛪👨🟩", "lines": ["D"]}, {"answer": "Perivale", "clue": "🍐👰", "lines": ["C"]}, {"answer": "Piccadilly Circus", "clue": "⛏️🥒🎪", "lines": ["B", "P"]}, {"answer": "Pimlico", "clue": "🍹👅", "lines": ["V"]}, {"answer": "Pinner", "clue": "📌", "lines": ["M"]}, {"answer": "Plaistow", "clue": "▶️🧳", "lines": ["D", "H"]}, {"answer": "Preston Road", "clue": "🫸⚖️🛣️", "lines": ["M"]}, {"answer": "Putney Bridge", "clue": "⛳🦵🌉", "lines": ["D"]}, {"answer": "Queen's Park", "clue": "👸🏞️", "lines": ["B"], "alt": ["Queens Park"]}, {"answer": "Queensbury", "clue": "👸⚰️", "lines": ["J"]}, {"answer": "Queensway", "clue": "👸🛣️", "lines": ["C"]}, {"answer": "Ravenscourt Park", "clue": "🐦‍⬛⚖️🏞️", "lines": ["D"]}, {"answer": "Rayners Lane", "clue": "🌧️🛣️", "lines": ["M", "P"]}, {"answer": "Redbridge", "clue": "🟥🌉", "lines": ["C"]}, {"answer": "Regent's Park", "clue": "👑🦁🏞️", "lines": ["B"], "alt": ["Regents Park"]}, {"answer": "Richmond", "clue": "💰⛰️", "lines": ["D"]}, {"answer": "Rickmansworth", "clue": "🌾👨💰", "lines": ["M"]}, {"answer": "Roding Valley", "clue": "🏇🏞️", "lines": ["C"]}, {"answer": "Royal Oak", "clue": "👑🌳", "lines": ["Ci", "H"]}, {"answer": "Ruislip", "clue": "🌾🍌", "lines": ["M", "P"]}, {"answer": "Ruislip Gardens", "clue": "🌾🍌🌷", "lines": ["C"]}, {"answer": "Ruislip Manor", "clue": "🌾🍌🏰", "lines": ["M", "P"]}, {"answer": "Russell Square", "clue": "🍂🔊⬛", "lines": ["P"]}, {"answer": "St James's Park", "clue": "😇🍑🏞️", "lines": ["Ci", "D"], "alt": ["St Jamess Park", "St James Park", "Saint James Park", "Saint Jamess Park"]}, {"answer": "St John's Wood", "clue": "😇🚽🌲", "lines": ["J"], "alt": ["St Johns Wood", "Saint Johns Wood"]}, {"answer": "St Paul's", "clue": "😇⛪", "lines": ["C"], "alt": ["St Pauls", "Saint Pauls"]}, {"answer": "Seven Sisters", "clue": "7️⃣👭", "lines": ["V"]}, {"answer": "Shepherd's Bush", "clue": "🐑🧑‍🌾🌳", "lines": ["C"], "alt": ["Shepherds Bush"]}, {"answer": "Shepherd's Bush Market", "clue": "🐑🧑‍🌾🌳🛒", "lines": ["Ci", "H"], "alt": ["Shepherds Bush Market"]}, {"answer": "Sloane Square", "clue": "🐌⬛", "lines": ["Ci", "D"]}, {"answer": "Snaresbrook", "clue": "🪤💧", "lines": ["C"]}, {"answer": "South Ealing", "clue": "⬇️🩹", "lines": ["P"]}, {"answer": "South Harrow", "clue": "⬇️🚜", "lines": ["P"]}, {"answer": "South Kensington", "clue": "⬇️🦕🏛️", "lines": ["Ci", "D", "P"]}, {"answer": "South Kenton", "clue": "⬇️👱‍♂️⚖️", "lines": ["B"]}, {"answer": "South Ruislip", "clue": "⬇️🌾🍌", "lines": ["C"]}, {"answer": "South Wimbledon", "clue": "⬇️🎾", "lines": ["N"]}, {"answer": "South Woodford", "clue": "⬇️🪵🚗", "lines": ["C"]}, {"answer": "Southfields", "clue": "⬇️🌾🌾", "lines": ["D"]}, {"answer": "Southgate", "clue": "⬇️🚪", "lines": ["P"]}, {"answer": "Southwark", "clue": "⬇️⚒️", "lines": ["J"]}, {"answer": "Stamford Brook", "clue": "🦶🚗💧", "lines": ["D"]}, {"answer": "Stanmore", "clue": "🧍➕", "lines": ["J"]}, {"answer": "Stepney Green", "clue": "🪜🦵🟩", "lines": ["D", "H"]}, {"answer": "Stockwell", "clue": "📈🪣", "lines": ["N", "V"]}, {"answer": "Stonebridge Park", "clue": "🪨🌉🏞️", "lines": ["B"]}, {"answer": "Stratford", "clue": "🎸🚗", "lines": ["C", "J"]}, {"answer": "Sudbury Hill", "clue": "🫧⚰️⛰️", "lines": ["P"]}, {"answer": "Sudbury Town", "clue": "🫧⚰️🏙️", "lines": ["P"]}, {"answer": "Swiss Cottage", "clue": "🇨🇭🏡", "lines": ["J"]}, {"answer": "Temple", "clue": "🛕", "lines": ["Ci", "D"]}, {"answer": "Theydon Bois", "clue": "👥🎓👦👦", "lines": ["C"]}, {"answer": "Tooting Bec", "clue": "📯🐦", "lines": ["N"]}, {"answer": "Tooting Broadway", "clue": "📯↔️🛣️", "lines": ["N"]}, {"answer": "Tottenham Court Road", "clue": "🐓⚽⚖️🛣️", "lines": ["C", "N"]}, {"answer": "Tottenham Hale", "clue": "🐓⚽🌨️", "lines": ["V"]}, {"answer": "Totteridge & Whetstone", "clue": "🧒⛰️➕🔪🪨", "lines": ["N"], "alt": ["Totteridge and Whetstone"]}, {"answer": "Tower Hill", "clue": "🗼⛰️", "lines": ["Ci", "D"]}, {"answer": "Tufnell Park", "clue": "💪🔔🏞️", "lines": ["N"]}, {"answer": "Turnham Green", "clue": "↩️🍖🟩", "lines": ["D", "P"]}, {"answer": "Turnpike Lane", "clue": "↩️🐟🛣️", "lines": ["P"]}, {"answer": "Upminster", "clue": "⬆️⛪", "lines": ["D"]}, {"answer": "Upminster Bridge", "clue": "⬆️⛪🌉", "lines": ["D"]}, {"answer": "Upney", "clue": "⬆️🦵", "lines": ["D"]}, {"answer": "Upton Park", "clue": "⬆️⚖️🏞️", "lines": ["D", "H"]}, {"answer": "Uxbridge", "clue": "🐂🌉", "lines": ["M", "P"]}, {"answer": "Vauxhall", "clue": "🚙🏛️", "lines": ["V"]}, {"answer": "Victoria", "clue": "🏆👸", "lines": ["Ci", "D", "V"]}, {"answer": "Walthamstow Central", "clue": "🧱🍖🧳🎯", "lines": ["V"]}, {"answer": "Wanstead", "clue": "1️⃣🛏️", "lines": ["C"]}, {"answer": "Warren Street", "clue": "🐇🐇🕳️🛣️", "lines": ["N", "V"]}, {"answer": "Warwick Avenue", "clue": "🪖🕯️🛣️", "lines": ["B"]}, {"answer": "Waterloo", "clue": "💧🚽", "lines": ["B", "J", "N", "W"]}, {"answer": "Watford", "clue": "❓🚗", "lines": ["M"]}, {"answer": "Wembley Central", "clue": "⚽🏟️🎯", "lines": ["B"]}, {"answer": "Wembley Park", "clue": "⚽🏟️🏞️", "lines": ["J", "M"]}, {"answer": "West Acton", "clue": "🌇🎭🔛", "lines": ["C"]}, {"answer": "West Brompton", "clue": "🌇🚲", "lines": ["D"]}, {"answer": "West Finchley", "clue": "🌇🐦", "lines": ["N"]}, {"answer": "West Ham", "clue": "🌇🍖", "lines": ["D", "H", "J"]}, {"answer": "West Hampstead", "clue": "🌇🍖🛏️", "lines": ["J"]}, {"answer": "West Harrow", "clue": "🌇🚜", "lines": ["M"]}, {"answer": "West Kensington", "clue": "🌇👑🏰", "lines": ["D"]}, {"answer": "West Ruislip", "clue": "🌇🌾🍌", "lines": ["C"]}, {"answer": "Westbourne Park", "clue": "🌇🕵️🏞️", "lines": ["Ci", "H"]}, {"answer": "Westminster", "clue": "🌇⛪", "lines": ["Ci", "D", "J"]}, {"answer": "White City", "clue": "⚪🏙️", "lines": ["C"]}, {"answer": "Whitechapel", "clue": "⚪⛪", "lines": ["D", "H"]}, {"answer": "Willesden Green", "clue": "📜🦁🟩", "lines": ["J"]}, {"answer": "Willesden Junction", "clue": "📜🦁🔀", "lines": ["B"]}, {"answer": "Wimbledon", "clue": "🎾🍓", "lines": ["D"]}, {"answer": "Wimbledon Park", "clue": "🎾🏞️", "lines": ["D"]}, {"answer": "Wood Green", "clue": "🪵🟩", "lines": ["P"]}, {"answer": "Wood Lane", "clue": "🪵🛣️", "lines": ["Ci", "H"]}, {"answer": "Woodford", "clue": "🪵🚗", "lines": ["C"]}, {"answer": "Woodside Park", "clue": "🪵↔️🏞️", "lines": ["N"]}];

// LONDON POSTCODE DISTRICTS
QX.londonPostcodes = `E1 Whitechapel|E2 Bethnal Green|E3 Bow|E4 Chingford|E5 Clapton|E6 East Ham|E7 Forest Gate|E8 Hackney|E9 Homerton|E10 Leyton|E11 Leytonstone|E12 Manor Park|E13 Plaistow|E14 Poplar & Canary Wharf|E15 Stratford|E16 Canning Town|E17 Walthamstow|E18 South Woodford|E20 Olympic Park|EC1 Clerkenwell|EC2 Liverpool Street|EC3 Fenchurch Street|EC4 Fleet Street|N1 Islington|N2 East Finchley|N3 Finchley|N4 Finsbury Park|N5 Highbury|N6 Highgate|N7 Holloway|N8 Hornsey|N9 Lower Edmonton|N10 Muswell Hill|N11 New Southgate|N12 North Finchley|N13 Palmers Green|N14 Southgate|N15 Seven Sisters|N16 Stoke Newington|N17 Tottenham|N18 Upper Edmonton|N19 Archway|N20 Whetstone|N21 Winchmore Hill|N22 Wood Green|NW1 Camden Town|NW2 Cricklewood|NW3 Hampstead|NW4 Hendon|NW5 Kentish Town|NW6 Kilburn|NW7 Mill Hill|NW8 St John's Wood|NW9 Colindale|NW10 Willesden|NW11 Golders Green|SE1 Southwark|SE2 Abbey Wood|SE3 Blackheath|SE4 Brockley|SE5 Camberwell|SE6 Catford|SE7 Charlton|SE8 Deptford|SE9 Eltham|SE10 Greenwich|SE11 Kennington|SE12 Lee|SE13 Lewisham|SE14 New Cross|SE15 Peckham|SE16 Rotherhithe|SE17 Walworth|SE18 Woolwich|SE19 Crystal Palace|SE20 Penge|SE21 Dulwich|SE22 East Dulwich|SE23 Forest Hill|SE24 Herne Hill|SE25 South Norwood|SE26 Sydenham|SE27 West Norwood|SE28 Thamesmead|SW1 Westminster|SW2 Brixton|SW3 Chelsea|SW4 Clapham|SW5 Earl's Court|SW6 Fulham|SW7 South Kensington|SW8 Vauxhall|SW9 Stockwell|SW10 West Brompton|SW11 Battersea|SW12 Balham|SW13 Barnes|SW14 Mortlake|SW15 Putney|SW16 Streatham|SW17 Tooting|SW18 Wandsworth|SW19 Wimbledon|SW20 Raynes Park|W1 Mayfair & Soho|W2 Paddington & Bayswater|W3 Acton|W4 Chiswick|W5 Ealing|W6 Hammersmith|W7 Hanwell|W8 Kensington|W9 Maida Vale|W10 North Kensington|W11 Notting Hill|W12 Shepherd's Bush|W13 West Ealing|W14 West Kensington|WC1 Bloomsbury|WC2 Covent Garden & Strand`.split('|').map((s) => { const i = s.indexOf(' '); return { q: s.slice(0, i), a: s.slice(i + 1) }; });

// BIBLE BOOKS (5 clues, hardest first)
QX.bibleBooks = [{"name": "Genesis", "facts": ["Its name comes from a Greek word meaning 'origin'.", "It ends with the death of Joseph in Egypt.", "Abraham, Isaac and Jacob are its great patriarchs.", "Noah's ark and the Tower of Babel are in it.", "It begins: 'In the beginning God created the heaven and the earth.'"]}, {"name": "Exodus", "facts": ["Its name means 'going out' or 'departure'.", "It describes building the Tabernacle in great detail.", "The golden calf incident happens in it.", "The Ten Commandments are given on Mount Sinai.", "Moses leads the Israelites out of Egypt and through the Red Sea."]}, {"name": "Leviticus", "facts": ["It is the third book of the Bible.", "It contains the command 'love thy neighbour as thyself'.", "It sets out the Day of Atonement.", "It's full of laws about sacrifices and clean and unclean food.", "It's named after the priestly tribe of Levi."]}, {"name": "Numbers", "facts": ["Its Hebrew name means 'In the wilderness'.", "Balaam's donkey speaks in it.", "The Israelites are sentenced to wander 40 years.", "It contains the blessing 'The LORD bless thee, and keep thee'.", "It's named after the census that counts the people."]}, {"name": "Deuteronomy", "facts": ["Its name means 'second law'.", "It contains the Shema: 'Hear, O Israel'.", "It's mostly speeches by Moses on the plains of Moab.", "It ends with Moses dying on Mount Nebo.", "It's the fifth book of the Bible, the last book of the Torah."]}, {"name": "Joshua", "facts": ["Rahab hides two spies in it.", "The sun stands still at Gibeon.", "The land of Canaan is divided between the tribes.", "The walls of Jericho come tumbling down.", "It's named after Moses' successor."]}, {"name": "Judges", "facts": ["Ehud, a left-handed man, kills a king in it.", "Deborah is a prophetess who leads Israel.", "Gideon defeats the Midianites with just 300 men.", "Samson loses his strength after Delilah has his hair cut.", "It's named after the leaders who ruled Israel before the kings."]}, {"name": "Ruth", "facts": ["It's set in the days when the judges ruled.", "Boaz acts as the kinsman-redeemer.", "Naomi returns to Bethlehem after losing her husband and sons.", "It contains 'Whither thou goest, I will go'.", "It's named after a Moabite woman who was King David's great-grandmother."]}, {"name": "1 Samuel", "facts": ["Hannah prays for a son at Shiloh.", "Eli is the priest at the start.", "Saul becomes Israel's first king.", "David defeats Goliath in it.", "It's the first of two books named after the prophet who anointed Saul and David."]}, {"name": "2 Samuel", "facts": ["Absalom rebels against his own father.", "Nathan tells the story of the poor man's ewe lamb.", "David brings the Ark of the Covenant to Jerusalem.", "David's affair with Bathsheba happens in it.", "It's the second of two books named after a prophet, covering David's reign."]}, {"name": "1 Kings", "facts": ["Elijah defeats the prophets of Baal on Mount Carmel.", "The kingdom splits into Israel and Judah.", "The Queen of Sheba visits.", "Solomon builds the Temple in Jerusalem.", "It's the first of two books about the rulers of Israel and Judah."]}, {"name": "2 Kings", "facts": ["Naaman is healed of leprosy by washing in the Jordan.", "Elijah is taken up to heaven in a whirlwind.", "Jerusalem falls to Babylon at the end.", "Elisha is the main prophet for much of it.", "It's the second of two books about the rulers of Israel and Judah."]}, {"name": "1 Chronicles", "facts": ["It opens with nine chapters of family trees starting with Adam.", "It includes the prayer of Jabez.", "It retells the reign of David.", "It ends with David's death.", "It's the first of two books whose name means 'records of the days'."]}, {"name": "2 Chronicles", "facts": ["It ends with Cyrus allowing the Jews to go home.", "It focuses on the kings of Judah.", "Hezekiah and Josiah reform worship in it.", "It begins with Solomon's reign.", "It's the second of two books whose name means 'records of the days'."]}, {"name": "Ezra", "facts": ["Parts of it are written in Aramaic.", "Cyrus's decree lets the exiles return.", "The Temple is rebuilt in Jerusalem.", "A priest and scribe leads a group back from Babylon.", "It's named after that priest and scribe, just before Nehemiah."]}, {"name": "Nehemiah", "facts": ["Its main character was cupbearer to the Persian king.", "Sanballat and Tobiah try to stop the work.", "The work is finished in 52 days.", "Jerusalem's broken walls are rebuilt.", "It comes right after Ezra."]}, {"name": "Esther", "facts": ["It never directly mentions God.", "The Jewish feast of Purim comes from it.", "Haman plots to destroy the Jews.", "Mordecai raised his young cousin.", "A Jewish girl becomes queen of Persia."]}, {"name": "Job", "facts": ["Elihu speaks after three other friends.", "Satan is allowed to test a righteous man.", "Eliphaz, Bildad and Zophar come to 'comfort' him.", "'The LORD gave, and the LORD hath taken away.'", "It's about a man from Uz who loses everything but keeps his faith."]}, {"name": "Psalms", "facts": ["It's divided into five books.", "Its longest chapter has 176 verses.", "Many of its songs are attributed to David.", "It contains 'The LORD is my shepherd'.", "It's the Bible's song book of 150 songs."], "alt": ["Psalm"]}, {"name": "Proverbs", "facts": ["It mentions Agur and King Lemuel.", "It ends with a poem about a virtuous woman.", "'The fear of the LORD is the beginning of knowledge.'", "'Train up a child in the way he should go.'", "It's a collection of wise sayings, many by Solomon."]}, {"name": "Ecclesiastes", "facts": ["It's written by 'the Preacher, the son of David'.", "'There is no new thing under the sun.'", "'Vanity of vanities; all is vanity.'", "'To every thing there is a season.'", "It comes between Proverbs and Song of Solomon."]}, {"name": "Song of Solomon", "facts": ["It's sometimes called Canticles.", "God is not mentioned by name in it.", "'I am the rose of Sharon, and the lily of the valleys.'", "It's a love poem between a bride and bridegroom.", "It's also called the Song of Songs."], "alt": ["Song of Songs", "Songs of Solomon", "Canticles"]}, {"name": "Isaiah", "facts": ["It has 66 chapters, just as the Bible has 66 books.", "Its prophet saw seraphim in the Temple.", "'Here am I; send me.'", "'For unto us a child is born… The Prince of Peace.'", "It's the first of the major prophets."]}, {"name": "Jeremiah", "facts": ["Baruch is his scribe.", "He's lowered into a muddy cistern.", "He's known as 'the weeping prophet'.", "'For I know the thoughts that I think toward you.'", "It comes right before Lamentations."]}, {"name": "Lamentations", "facts": ["Its first four chapters are acrostic poems.", "'His compassions fail not. They are new every morning.'", "It mourns the destruction of Jerusalem.", "Tradition says Jeremiah wrote it.", "Its name means 'songs of grief'."]}, {"name": "Ezekiel", "facts": ["He's told to eat a scroll.", "He sees wheels within wheels.", "He's a priest among the exiles by the river Chebar.", "A valley of dry bones comes back to life.", "It comes right after Lamentations."]}, {"name": "Daniel", "facts": ["The writing on the wall says 'MENE, MENE, TEKEL, UPHARSIN'.", "Nebuchadnezzar dreams of a giant statue.", "Shadrach, Meshach and Abednego survive the fiery furnace.", "A man is thrown into the lions' den.", "It's named after the man in the lions' den."]}, {"name": "Hosea", "facts": ["The prophet names his children Lo-ruhamah and Lo-ammi.", "It's the first of the minor prophets.", "Its theme is God's love for unfaithful Israel.", "The prophet marries Gomer.", "It comes right after Daniel."]}, {"name": "Joel", "facts": ["It describes a plague of locusts.", "'Beat your plowshares into swords.'", "'I will pour out my spirit upon all flesh.'", "Peter quotes it on the Day of Pentecost.", "It's a four-letter minor prophet starting with J."]}, {"name": "Amos", "facts": ["He was a shepherd from Tekoa.", "He also gathered sycamore fruit.", "'Let judgment run down as waters.'", "He sees a plumb line in a vision.", "It's a four-letter book that comes right after Joel."]}, {"name": "Obadiah", "facts": ["It's a prophecy against Edom.", "It has only 21 verses.", "Its name means 'servant of the LORD'.", "It's the shortest book in the Old Testament.", "It comes between Amos and Jonah."]}, {"name": "Jonah", "facts": ["He was the son of Amittai.", "He sails from Joppa heading for Tarshish.", "He sulks under a gourd plant.", "He's sent to preach to Nineveh.", "He's swallowed by a great fish."]}, {"name": "Micah", "facts": ["Its prophet came from Moresheth.", "'Do justly, and to love mercy, and to walk humbly with thy God.'", "It predicts the ruler will come from Bethlehem.", "It comes right after Jonah.", "It's a five-letter minor prophet starting with M."]}, {"name": "Nahum", "facts": ["Its prophet was an Elkoshite.", "It celebrates the coming fall of Nineveh.", "It's like a sequel to Jonah's visit to Nineveh.", "It comes right after Micah.", "It's a five-letter minor prophet starting with N."]}, {"name": "Habakkuk", "facts": ["It's a conversation between the prophet and God.", "'The just shall live by his faith.'", "It ends with a prayer set to music.", "The prophet complains about the Chaldeans.", "It's a minor prophet with a double K in its name."]}, {"name": "Zephaniah", "facts": ["Its prophet was a descendant of King Hezekiah.", "It warns of 'the great day of the LORD'.", "It's set in the days of King Josiah.", "It comes right after Habakkuk.", "It's a minor prophet starting with Z (but not Zechariah)."]}, {"name": "Haggai", "facts": ["It's dated to the second year of King Darius.", "It's only two chapters long.", "It urges the people to finish rebuilding the Temple.", "'Consider your ways.'", "It comes between Zephaniah and Zechariah."]}, {"name": "Zechariah", "facts": ["It has visions of a flying scroll and four chariots.", "A man appears with a measuring line.", "'Not by might, nor by power, but by my spirit.'", "It predicts a king riding on a donkey.", "It's the second-to-last book of the Old Testament."]}, {"name": "Malachi", "facts": ["Its name means 'my messenger'.", "'Will a man rob God?'", "It talks about bringing tithes into the storehouse.", "It promises that Elijah will return.", "It's the last book of the Old Testament."]}, {"name": "Matthew", "facts": ["Its writer was a tax collector.", "It includes the visit of the wise men.", "It contains the Sermon on the Mount.", "It begins with Jesus' family tree from Abraham.", "It's the first book of the New Testament."]}, {"name": "Mark", "facts": ["It's the shortest of the four Gospels.", "A young man runs away naked when Jesus is arrested.", "It starts with John the Baptist and has no birth story.", "Its writer was also called John and travelled with Paul and Barnabas.", "It's the second Gospel."]}, {"name": "Luke", "facts": ["Its writer was a doctor.", "It's addressed to Theophilus.", "It has the parables of the Good Samaritan and the Prodigal Son.", "Shepherds visit the baby Jesus in a manger.", "It's the third Gospel."]}, {"name": "John", "facts": ["It calls Jesus 'the Lamb of God'.", "Jesus turns water into wine at Cana.", "Lazarus is raised from the dead.", "'For God so loved the world…' (chapter 3, verse 16).", "It's the fourth Gospel, beginning 'In the beginning was the Word'."]}, {"name": "Acts", "facts": ["Its writer also wrote one of the Gospels.", "Ananias and Sapphira lie and drop dead.", "Paul is shipwrecked on Malta.", "The Holy Spirit comes at Pentecost.", "It's named after what the apostles did."]}, {"name": "Romans", "facts": ["It was written to a church Paul hadn't visited yet.", "Phoebe is commended in it.", "'For all have sinned, and come short of the glory of God.'", "'The wages of sin is death.'", "It's a letter to Christians in the capital of the empire."]}, {"name": "1 Corinthians", "facts": ["It tackles divisions: 'I am of Paul; and I of Apollos'.", "It discusses the Lord's Supper and spiritual gifts.", "'O death, where is thy sting?'", "Chapter 13 is the famous chapter about love.", "It's Paul's first letter to the church in Corinth."]}, {"name": "2 Corinthians", "facts": ["Paul describes his 'thorn in the flesh'.", "He was let down a wall in a basket at Damascus.", "'God loveth a cheerful giver.'", "'My grace is sufficient for thee.'", "It's Paul's second letter to the church in Corinth."]}, {"name": "Galatians", "facts": ["Paul says he opposed Peter to his face.", "It's about faith versus the law.", "It lists the fruit of the Spirit.", "'Love, joy, peace, longsuffering, gentleness, goodness, faith.'", "It's written to the churches of Galatia."]}, {"name": "Ephesians", "facts": ["Tychicus carried it.", "It tells children to obey their parents.", "'For by grace are ye saved through faith.'", "It describes the whole armour of God.", "It's written to the church in Ephesus."]}, {"name": "Philippians", "facts": ["Paul thanks the church for gifts sent with Epaphroditus.", "Euodias and Syntyche are urged to get along.", "'For to me to live is Christ, and to die is gain.'", "'I can do all things through Christ which strengtheneth me.'", "It's written to the church in Philippi."]}, {"name": "Colossians", "facts": ["It mentions a letter from Laodicea.", "Onesimus is called a faithful and beloved brother.", "It calls Christ 'the image of the invisible God'.", "'Set your affection on things above.'", "It's written to the church in Colossae."]}, {"name": "1 Thessalonians", "facts": ["Paul had to leave this city quickly after a riot.", "'Pray without ceasing.'", "It describes believers being 'caught up' to meet the Lord in the air.", "It's one of Paul's earliest letters.", "It's Paul's first letter to the Thessalonians."]}, {"name": "2 Thessalonians", "facts": ["It warns about 'the man of sin'.", "It corrects people who thought the day of the Lord had come.", "'If any would not work, neither should he eat.'", "It's only three chapters long.", "It's Paul's second letter to the Thessalonians."]}, {"name": "1 Timothy", "facts": ["It sets out what bishops and deacons should be like.", "'The love of money is the root of all evil.'", "'Let no man despise thy youth.'", "It's written to a young church leader in Ephesus.", "It's Paul's first letter to Timothy."]}, {"name": "2 Timothy", "facts": ["It mentions Timothy's grandmother Lois and mother Eunice.", "'All scripture is given by inspiration of God.'", "'I have fought a good fight, I have finished my course.'", "It's probably Paul's last letter.", "It's Paul's second letter to Timothy."]}, {"name": "Titus", "facts": ["Its recipient was left behind in Crete.", "It quotes 'The Cretians are alway liars'.", "It describes the qualities of elders.", "It's one of the three Pastoral Epistles.", "It's a five-letter letter named after one of Paul's companions."]}, {"name": "Philemon", "facts": ["It's only 25 verses long.", "Apphia and Archippus are greeted.", "It's about a runaway slave called Onesimus.", "Paul asks a master to take Onesimus back as a brother.", "It comes right before Hebrews."]}, {"name": "Hebrews", "facts": ["Nobody knows for sure who wrote it.", "It talks about Melchizedek.", "Chapter 11 is the 'hall of faith'.", "'Faith is the substance of things hoped for.'", "It's named after Jewish believers."]}, {"name": "James", "facts": ["It mentions Elijah praying that it wouldn't rain.", "It warns that the tongue is a fire.", "'Faith without works is dead.'", "Its writer is traditionally the brother of Jesus.", "It comes right after Hebrews."]}, {"name": "1 Peter", "facts": ["Silvanus helped write it.", "'Casting all your care upon him; for he careth for you.'", "It calls believers 'a royal priesthood'.", "Its writer was a fisherman and apostle.", "It's the first letter of the apostle who denied Jesus three times."]}, {"name": "2 Peter", "facts": ["It mentions 'our beloved brother Paul'.", "'One day is with the Lord as a thousand years.'", "It warns about false teachers and scoffers.", "It's only three chapters long.", "It's the second letter of the fisherman apostle."]}, {"name": "1 John", "facts": ["Its writer never names himself.", "'God is love.'", "'If we confess our sins, he is faithful and just to forgive us.'", "Its writer also wrote a Gospel and Revelation.", "It's the first of three short letters of John."]}, {"name": "2 John", "facts": ["It's addressed to 'the elect lady and her children'.", "It has just 13 verses.", "It warns about deceivers who deny Jesus came in the flesh.", "It's one of the two shortest books in the Bible.", "It's the second of three letters of John."]}, {"name": "3 John", "facts": ["It's addressed to Gaius.", "Diotrephes 'loveth to have the preeminence'.", "Demetrius is praised in it.", "It's the shortest book in the Bible by word count.", "It's the third letter of John."]}, {"name": "Jude", "facts": ["It quotes the Book of Enoch.", "Michael the archangel argues about the body of Moses.", "Its writer calls himself 'the brother of James'.", "It's one chapter long, just before Revelation.", "It's a four-letter New Testament book starting with J."]}, {"name": "Revelation", "facts": ["Its writer was on the island of Patmos.", "It contains letters to seven churches.", "It mentions the number 666.", "The four horsemen ride in it.", "It's the last book of the Bible."], "alt": ["Revelations"]}];
