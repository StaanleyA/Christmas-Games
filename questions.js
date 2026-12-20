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
