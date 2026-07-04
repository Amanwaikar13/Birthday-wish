/**
 * Centralized data config for the Birthday Surprise website.
 * Update any text, image URL, or caption here to customize the website!
 */

export interface PhotoItem {
  id: number;
  url: string;
  caption: string;
}

export interface Compliment {
  id: number;
  text: string;
  emoji: string;
}

export interface MarathiMessage {
  id: number;
  englishLetters: string;
  meaning: string;
}

export interface CoreTrait {
  id: number;
  title: string;
  description: string;
  emoji: string;
  color: string;
}

export interface BucketItem {
  id: number;
  text: string;
}

export interface TimelineEvent {
  id: number;
  title: string;
  time: string;
  description: string;
  emoji: string;
}

export interface EnvelopeNote {
  id: number;
  title: string;
  content: string;
}

export interface SpecialReason {
  id: number;
  title: string;
  description: string;
  emoji: string;
}

export const BIRTHDAY_DATA = {
  // Core config
  celebrantName: "Special Someone", // Used in various greeting places
  
  // Hero section texts
  hero: {
    title: "Happy Birthday❤️  Mannu",
    subtitle: "Today is not just your birthday...",
    emphasis: "Today is the day the world became a little more beautiful."
  },

  // Section 1: Heartfelt Birthday Message
  birthdayWishes: {
    title: "To A Wonderful Person ✨",
    paragraphs: [
      "You deserve happiness, peace, beautiful memories, success, and people who truly care about you.",
      "I hope this year brings you closer to every dream you have. May your path be filled with laughter, kind hearts, and moments that take your breath away.",
      "Keep smiling because your smile makes every place brighter. Never forget how much light you bring into the lives of those around you.",
      "Wishing you the happiest and most beautiful year ahead. Happy Birthday! 🌸"
    ]
  },

  // Section 2: Photo Gallery (10 Photos with captions)
  // Highly aesthetic, romantic, pastel/warm placeholder images from Picsum Photos.
  // These can be easily replaced by local images (e.g., "/assets/photo1.jpg") or custom CDN links.
  photos: [
  {
    id: 1,
    url: "/assets/1.webp",
    caption: "The first picture that made me smile. ❤️"
  },
  {
    id: 2,
    url: "/assets/2.webp",
    caption: "That beautiful smile... impossible to forget. 😊"
  },
  {
    id: 3,
    url: "/assets/3.jpg",
    caption: "Every time I see this picture, I smile too. 🌸"
  },
  {
    id: 4,
    url: "/assets/4.jpg",
    caption: "Looking absolutely beautiful as always. ✨"
  },
  {
    id: 5,
    url: "/assets/5.jpg",
    caption: "One of my favorite pictures of you. 💖"
  },
  {
    id: 6,
    url: "/assets/6.jpg",
    caption: "Your happiness makes this picture even more beautiful. 🌼"
  },
  {
    id: 7,
    url: "/assets/7.webp",
    caption: "Simple, elegant, and so pretty. 💕"
  },
  {
    id: 8,
    url: "/assets/8.webp",
    caption: "I could look at this picture forever. 🥹"
  },
  {
    id: 9,
    url: "/assets/9.jpg",
    caption: "The world feels brighter when you smile. 🌷"
  },
  {
    id: 10,
    url: "/assets/10.jpg",
    caption: "Saving my favorite memory for the end. ❤️"
  }
] as PhotoItem[],

  // Section 3: Compliments
  compliments: [
    { id: 1, text: "You have one of the sweetest smiles.", emoji: "😊" },
    { id: 2, text: "Your eyes have a calmness that is hard to explain.", emoji: "👁️" },
    { id: 3, text: "You always look beautiful.", emoji: "💖" },
    { id: 4, text: "You look especially stunning in South Indian dresses.", emoji: "💃" },
    { id: 5, text: "There is something elegant about the way you carry yourself.", emoji: "✨" },
    { id: 6, text: "You don't even have to try to look beautiful.", emoji: "🌸" }
  ] as Compliment[],

  // Section 4: Marathi Messages written in English Letters
  marathiMessages: [
    {
      id: 1,
      englishLetters: "Tu hastes tevha sagla divas sundar vatto.",
      meaning: "When you smile, the entire day feels beautiful."
    },
    {
      id: 2,
      englishLetters: "Tu khup sundar disates.",
      meaning: "You look incredibly beautiful."
    },
    {
      id: 3,
      englishLetters: "Tujha South dress madhla look kharach khup sundar hota.",
      meaning: "Your look in that South Indian dress was truly gorgeous."
    },
    {
      id: 4,
      englishLetters: "Tujha smile baghitla ki mood automatically changla hoto.",
      meaning: "The moment I see your smile, my mood gets automatically brighter."
    },
    {
      id: 5,
      englishLetters: "Devane tula khup sundar banavla aahe.",
      meaning: "God has crafted you with so much beauty."
    },
    {
      id: 6,
      englishLetters: "Tujhya sobat bolayla nehmich chan vatta.",
      meaning: "Talking to you always feels so wonderful."
    }
  ] as MarathiMessage[],

  // Section 5: Little Things About You
  littleThings: [
    {
      id: 1,
      title: "Your Smile",
      description: "It has this magical ability to instantly lift up the spirits of anyone around you.",
      emoji: "😊",
      color: "bg-pink-100 dark:bg-pink-950/40 text-pink-600"
    },
    {
      id: 2,
      title: "Your Kindness",
      description: "You treat people with such warmth and grace. It's truly inspiring.",
      emoji: "❤️",
      color: "bg-red-100 dark:bg-red-950/40 text-red-600"
    },
    {
      id: 3,
      title: "Your Caring Nature",
      description: "You always check in, notice the tiny details, and look after the people you value.",
      emoji: "🌸",
      color: "bg-rose-100 dark:bg-rose-950/40 text-rose-600"
    },
    {
      id: 4,
      title: "Your Ambition",
      description: "The way you dream big and put in the quiet effort is incredibly beautiful.",
      emoji: "🌟",
      color: "bg-amber-100 dark:bg-amber-950/40 text-amber-600"
    },
    {
      id: 5,
      title: "Your Confidence",
      description: "You carry yourself with a natural, subtle grace that speaks volumes without a word.",
      emoji: "✨",
      color: "bg-purple-100 dark:bg-purple-950/40 text-purple-600"
    },
    {
      id: 6,
      title: "Your Simplicity",
      description: "You find joy in simple things and keep your heart pure. It is rare and precious.",
      emoji: "🌼",
      color: "bg-yellow-100 dark:bg-yellow-950/40 text-yellow-600"
    }
  ] as CoreTrait[],

  // Section 6: Dream Bucket List Together ("Maybe One Day...")
  bucketList: [
    { id: 1, text: "Watch sunrise together" },
    { id: 2, text: "Watch sunset together" },
    { id: 3, text: "Long bike ride" },
    { id: 4, text: "Cafe date" },
    { id: 5, text: "Eat street food together" },
    { id: 6, text: "Wear traditional clothes together" },
    { id: 7, text: "Watch a movie together" },
    { id: 8, text: "Go on a long walk" },
    { id: 9, text: "Celebrate next birthday together" },
    { id: 10, text: "Travel to Goa" },
    { id: 11, text: "Travel to Kerala" },
    { id: 12, text: "Visit mountains" },
    { id: 13, text: "Stargazing" },
    { id: 14, text: "Build memories together" }
  ] as BucketItem[],

  // Section 7: Our Next Birthday Dream ("One Small Wish...")
  nextBirthdayDream: {
    title: "One Small Wish...",
    paragraphs: [
      "I don't know what life has planned.",
      "But if everything goes well...",
      "I hope next year we celebrate your birthday together.",
      "That would be one of my favorite memories."
    ]
  },

  // Section 8: Good Night Page
  goodNight: {
    title: "Good Night 🌙",
    lines: [
      "May your dreams be beautiful.",
      "May tomorrow bring happiness.",
      "Sleep peacefully.",
      "Take care of yourself.",
      "Sweet Dreams. ✨"
    ]
  },

  // Section 9: Memory Timeline
  timeline: [
    {
    id: 1,
    emoji: "📩",
    time: "09 June 2026",
    title: "The First Request",
    description:
      "The day I sent you the request. I had no idea this small click would become such a beautiful memory.",
  },
  {
    id: 2,
    emoji: "😂",
    time: "Funny Moments",
    title: "Babu ❤️ Sona ❤️ Sweety ❤️ Jaanu",
    description:
      "Our funny conversations where I kept saying 'Babu, Sona, Sweety, Jaanu' just to make you smile. 😂💕",
  },
  {
    id: 3,
    emoji: "🌸",
    time: "Everyday",
    title: "Little Conversations",
    description:
      "Even the shortest conversations somehow became the best part of my day.",
  },
  {
    id: 4,
    emoji: "📸",
    time: "Beautiful Memories",
    title: "Favorite Pictures",
    description:
      "Every picture reminds me of a different smile, a different moment, and a different memory.",
  },
  {
    id: 5,
    emoji: "🎂",
    time: "Today",
    title: "Happy Birthday",
    description:
      "Today is all about celebrating you and making you smile a little more than yesterday.",
  },
  {
    id: 6,
    emoji: "✨",
    time: "Future...",
    title: "More Beautiful Memories",
    description:
      "This isn't the end of our story. I hope we create many more happy memories together.",
  },
  ] as TimelineEvent[],

  // Section 10: Surprise Notes (Clickable Envelopes)
  surpriseNotes: [
    {
      id: 1,
      title: "Note 1 💌",
      content: "You are stronger than you think. Whatever hurdles you are facing, your strength will guide you beautifully."
    },
    {
      id: 2,
      title: "Note 2 💌",
      content: "Never stop chasing your dreams. The passion you hold inside is capable of turning dreams into reality."
    },
    {
      id: 3,
      title: "Note 3 💌",
      content: "I'll always wish the best for you. No matter where life leads us, my silent prayers will always support you."
    },
    {
      id: 4,
      title: "Note 4 💌",
      content: "You deserve happiness. Pure, unadulterated joy, a peaceful mind, and lots of reasons to laugh."
    },
    {
      id: 5,
      title: "Note 5 💌",
      content: "Keep smiling. Your smile has its own unique superpower of spreading peace and warmth."
    }
  ] as EnvelopeNote[],

  // Section 11: Reasons You Are Special
  reasonsSpecial: [
    {
      id: 1,
      title: "Because you inspire people",
      description: "Your attitude, focus, and warm presence motivate others to be better versions of themselves.",
      emoji: "🌱"
    },
    {
      id: 2,
      title: "Because your smile is beautiful",
      description: "It carries a pure, warm energy that instantly makes any cloudy day feel bright and clear.",
      emoji: "🌸"
    },
    {
      id: 3,
      title: "Because you're ambitious",
      description: "You have a vision for your life and work towards it with quiet, admirable dedication.",
      emoji: "🚀"
    },
    {
      id: 4,
      title: "Because you're kind",
      description: "The soft empathy you have for others and your gentle soul makes you a rare gem.",
      emoji: "💝"
    },
    {
      id: 5,
      title: "Because you're yourself",
      description: "You don't put on masks; your genuine nature and authenticity are what make you truly magical.",
      emoji: "🧸"
    }
  ] as SpecialReason[],

  // Section 12: Final Letter
  finalLetter: {
    paragraphs: [
      "I don't know what tomorrow looks like.",
      "But today, I simply wanted to make you smile.",
      "Thank you for being such a wonderful, beautiful, and genuine person. Your presence is a quiet blessing.",
      "I hope this birthday becomes one of your happiest memories, filled with warmth and love.",
      "Happy Birthday once again. ❤️",
      "Keep smiling.",
      "Keep dreaming.",
      "Take care."
    ]
  },

  // Ending Animation Texts
  ending: {
    message1: "The End...",
    message2: "Or maybe...",
    message3: "The beginning of many beautiful memories."
  }
};
