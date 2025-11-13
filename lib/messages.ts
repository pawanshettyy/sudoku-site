// Custom romantic messages for puzzle completion
// Add your personalized messages here!

export const romanticMessages = [
  {
    title: "First Victory! 🌟",
    message: "Just like how you solved this puzzle, you've solved the puzzle of my heart. Every moment with you is precious.",
  },
  {
    title: "Second Success! 💖",
    message: "You're as amazing at Sudoku as you are at making me smile every single day. I love you more than words can say.",
  },
  {
    title: "Three's a Charm! 💕",
    message: "Three puzzles down! You know what else comes in threes? I love you, I need you, I want you - forever.",
  },
  {
    title: "Fourth Fortune! 🌹",
    message: "Your intelligence shines brighter than any star. Thank you for being the most wonderful person in my life.",
  },
  {
    title: "Fifth Fabulous! ✨",
    message: "Five puzzles completed! If I could, I'd give you five million reasons why you're perfect. But let's start with: You're YOU.",
  },
  {
    title: "Sixth Sensation! 💝",
    message: "The way you tackle challenges amazes me. Your determination and grace inspire me every day.",
  },
  {
    title: "Lucky Seven! 🍀",
    message: "Seven puzzles! I'm the luckiest person alive because I have you. You make every day feel like a dream come true.",
  },
  {
    title: "Eighth Wonder! 🌈",
    message: "They say there are seven wonders of the world, but you're my eighth wonder. Absolutely incredible in every way.",
  },
  {
    title: "Cloud Nine! ☁️",
    message: "Nine puzzles! Being with you feels like floating on cloud nine. You're my happiness, my everything.",
  },
  {
    title: "Perfect Ten! 🎯",
    message: "Ten puzzles conquered! Just like your Sudoku skills, your love is perfect in every way. I cherish you endlessly.",
  },
  {
    title: "Sudoku Master! 👑",
    message: "You're not just a Sudoku master - you're the master of my heart. Thank you for being my partner, my love, my everything.",
  },
  {
    title: "Unstoppable! 🚀",
    message: "Your persistence and brilliance never cease to amaze me. Together, we can conquer anything!",
  },
  {
    title: "Sweet Victory! 🍰",
    message: "Life with you is sweeter than any victory. Every puzzle we solve together makes our bond stronger.",
  },
  {
    title: "Shining Star! ⭐",
    message: "You light up my world brighter than any star in the sky. Thank you for being my guiding light.",
  },
  {
    title: "Infinite Love! ♾️",
    message: "No matter how many puzzles you solve, my love for you is infinite. You complete me in ways I never thought possible.",
  },
];

export function getMessage(level: number): { title: string; message: string } {
  const index = (level - 1) % romanticMessages.length;
  return romanticMessages[index];
}
