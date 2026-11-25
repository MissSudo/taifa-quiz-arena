import type { LucideIcon } from "lucide-react";
import {
  Atom,
  BookOpenText,
  Clapperboard,
  Globe2,
  Landmark,
  Music2,
  PawPrint,
  Shuffle,
  Trophy,
  Tv,
  Utensils,
  Volleyball,
} from "lucide-react";

type ArenaTone = "lime" | "coral" | "blue" | "cyan" | "mint" | "orange" | "rose" | "violet" | "gold";

type Arena = {
  id: string;
  name: string;
  subtitle: string;
  icon: LucideIcon;
  tone: ArenaTone;
};

export const ARENAS = [
  { id: "movies", name: "Movies", subtitle: "Blockbusters & cult classics", icon: Clapperboard, tone: "gold" },
  { id: "music", name: "Music", subtitle: "Hits, artists & legends", icon: Music2, tone: "coral" },
  { id: "television", name: "Television", subtitle: "Shows worth knowing", icon: Tv, tone: "violet" },
  { id: "world", name: "World", subtitle: "Places, people & the planet", icon: Globe2, tone: "cyan" },
  { id: "football", name: "Football", subtitle: "The beautiful game", icon: Trophy, tone: "mint" },
  { id: "politics", name: "Politics", subtitle: "Civic life & leadership", icon: Landmark, tone: "orange" },
  { id: "sports", name: "Sports", subtitle: "Fast facts, all sports", icon: Volleyball, tone: "blue" },
  { id: "science", name: "Science", subtitle: "Big ideas, quick answers", icon: Atom, tone: "lime" },
  { id: "animals", name: "Animals", subtitle: "Wildlife & the natural world", icon: PawPrint, tone: "rose" },
  { id: "food", name: "Food", subtitle: "Flavours from everywhere", icon: Utensils, tone: "coral" },
  { id: "literature", name: "Literature", subtitle: "Books, writers & words", icon: BookOpenText, tone: "gold" },
  { id: "mixed", name: "Mixed", subtitle: "A little bit of everything", icon: Shuffle, tone: "violet" },
] as const satisfies readonly Arena[];

export type ArenaId = (typeof ARENAS)[number]["id"];

export type TriviaQuestion = {
  prompt: string;
  choices: [string, string, string, string];
  correctIndex: number;
};

export const ROUND_QUESTION_COUNT = 3;
export const QUESTION_SECONDS = 10;
export const POINTS_PER_CORRECT = 10;

export const getAnswerPoints = (isCorrect: boolean) => (isCorrect ? POINTS_PER_CORRECT : 0);

export const QUESTIONS: Record<ArenaId, TriviaQuestion[]> = {
  movies: [
    { prompt: "Which animated film follows a rat who dreams of becoming a chef?", choices: ["Shrek", "Ratatouille", "Up", "Coco"], correctIndex: 1 },
    { prompt: "Which saga features the droids R2-D2 and C-3PO?", choices: ["Star Wars", "The Matrix", "Dune", "Avatar"], correctIndex: 0 },
    { prompt: "What is the name of the snowman in Frozen?", choices: ["Sven", "Kristoff", "Olaf", "Marshmallow"], correctIndex: 2 },
  ],
  music: [
    { prompt: "Which Kenyan group released the hit ‘Sura Yako’?", choices: ["Sauti Sol", "Nviiri the Storyteller", "Khaligraph Jones", "Bien"], correctIndex: 0 },
    { prompt: "Which instrument has black and white keys?", choices: ["Violin", "Piano", "Trumpet", "Drums"], correctIndex: 1 },
    { prompt: "A trumpet belongs to which instrument family?", choices: ["Woodwind", "Strings", "Brass", "Percussion"], correctIndex: 2 },
  ],
  television: [
    { prompt: "Which animated family lives in Springfield?", choices: ["The Griffins", "The Simpsons", "The Belchers", "The Flintstones"], correctIndex: 1 },
    { prompt: "What is the name of Wednesday Addams’ school?", choices: ["Nevermore Academy", "Ravenwood High", "Gotham Prep", "Blackthorn School"], correctIndex: 0 },
    { prompt: "Which series follows the Roy family and their media company?", choices: ["The Bear", "Succession", "Severance", "Mad Men"], correctIndex: 1 },
  ],
  world: [
    { prompt: "What is the capital city of Kenya?", choices: ["Mombasa", "Nairobi", "Kisumu", "Nakuru"], correctIndex: 1 },
    { prompt: "Which is the largest ocean on Earth?", choices: ["Atlantic", "Indian", "Arctic", "Pacific"], correctIndex: 3 },
    { prompt: "What is the currency of Japan?", choices: ["Won", "Yuan", "Yen", "Ringgit"], correctIndex: 2 },
  ],
  football: [
    { prompt: "How many players from one team start on the pitch?", choices: ["9", "10", "11", "12"], correctIndex: 2 },
    { prompt: "What is scoring three goals in one match called?", choices: ["A brace", "A hat-trick", "A clean sheet", "A volley"], correctIndex: 1 },
    { prompt: "Which card sends a football player off?", choices: ["Blue", "Yellow", "Green", "Red"], correctIndex: 3 },
  ],
  politics: [
    { prompt: "How often are Kenya’s general elections held?", choices: ["Every 3 years", "Every 4 years", "Every 5 years", "Every 6 years"], correctIndex: 2 },
    { prompt: "What is the lower house of Kenya’s Parliament called?", choices: ["National Assembly", "County Council", "House of Elders", "People’s Chamber"], correctIndex: 0 },
    { prompt: "In which year was Kenya’s current constitution promulgated?", choices: ["1992", "2002", "2010", "2017"], correctIndex: 2 },
  ],
  sports: [
    { prompt: "Which event combines swimming, cycling and running?", choices: ["Decathlon", "Triathlon", "Pentathlon", "Heptathlon"], correctIndex: 1 },
    { prompt: "In tennis, what does ‘love’ mean?", choices: ["A tie", "Zero points", "Match point", "A let"], correctIndex: 1 },
    { prompt: "How many points is a basketball free throw worth?", choices: ["1", "2", "3", "4"], correctIndex: 0 },
  ],
  science: [
    { prompt: "Which planet is known as the Red Planet?", choices: ["Venus", "Mars", "Jupiter", "Mercury"], correctIndex: 1 },
    { prompt: "Which gas do plants absorb during photosynthesis?", choices: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], correctIndex: 2 },
    { prompt: "What is H₂O commonly known as?", choices: ["Salt", "Hydrogen", "Oxygen", "Water"], correctIndex: 3 },
  ],
  animals: [
    { prompt: "Which mammal lays eggs?", choices: ["Platypus", "Dolphin", "Koala", "Bat"], correctIndex: 0 },
    { prompt: "What is a young frog called?", choices: ["Cub", "Tadpole", "Calf", "Chick"], correctIndex: 1 },
    { prompt: "How many legs does a spider have?", choices: ["Six", "Seven", "Eight", "Ten"], correctIndex: 2 },
  ],
  food: [
    { prompt: "Which flour is traditionally used to make ugali?", choices: ["Wheat", "Cassava", "Maize", "Rice"], correctIndex: 2 },
    { prompt: "What is the main ingredient in hummus?", choices: ["Lentils", "Chickpeas", "Peas", "Black beans"], correctIndex: 1 },
    { prompt: "Which fruit is the main ingredient in guacamole?", choices: ["Avocado", "Mango", "Papaya", "Lime"], correctIndex: 0 },
  ],
  literature: [
    { prompt: "Who wrote ‘Things Fall Apart’?", choices: ["Ngũgĩ wa Thiong’o", "Chinua Achebe", "Wole Soyinka", "Bessie Head"], correctIndex: 1 },
    { prompt: "What is the main character in a story called?", choices: ["Narrator", "Protagonist", "Editor", "Poet"], correctIndex: 1 },
    { prompt: "Who wrote ‘Alice’s Adventures in Wonderland’?", choices: ["Lewis Carroll", "J.R.R. Tolkien", "Roald Dahl", "C.S. Lewis"], correctIndex: 0 },
  ],
  mixed: [
    { prompt: "What is the closest star to Earth?", choices: ["Sirius", "The Sun", "Proxima Centauri", "Polaris"], correctIndex: 1 },
    { prompt: "How many days are in a leap year?", choices: ["364", "365", "366", "367"], correctIndex: 2 },
    { prompt: "What colour do blue and yellow paint make when mixed?", choices: ["Purple", "Green", "Orange", "Brown"], correctIndex: 1 },
  ],
};