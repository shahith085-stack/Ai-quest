import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
  Home,
  Map as MapIcon,
  User,
  BookOpen,
  Volume2,
  VolumeX,
  Star,
  Heart,
  Flame,
  Lock,
  ChevronRight,
  ChevronLeft,
  RotateCcw,
  Sparkles,
  Award,
  Search,
  X,
  Zap,
  Edit3,
  Check,
  Play,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';

/* ============================================================================
   DATA MODULE (Beginner + Pro + Ultra missions, badges & AI dictionary)
   ============================================================================ */

const STORAGE_KEY = 'ai_quest_progress_v1';

const BADGES = [
  // Level 1: Beginner
  { id: 'first_spark', name: 'First Spark', icon: '⚡', desc: 'Finished Mission 1 and woke up Bolt’s AI antenna!', island: 'beginner', missionId: 'b1' },
  { id: 'data_chef', name: 'Data Chef', icon: '👨‍🍳', desc: 'Fed Bolt clean, tasty data instead of messy junk!', island: 'beginner', missionId: 'b2' },
  { id: 'fruit_trainer', name: 'Fruit Trainer', icon: '🥭', desc: 'Trained Bolt to spot fruits like a pro shopper!', island: 'beginner', missionId: 'b3' },
  { id: 'pattern_detective', name: 'Pattern Detective', icon: '🔍', desc: 'Spotted secret patterns faster than Bolt!', island: 'beginner', missionId: 'b4' },
  { id: 'truth_guardian', name: 'Truth Guardian', icon: '🛡️', desc: 'Caught sneaky fake AI answers and stayed safe!', island: 'beginner', missionId: 'b5' },
  { id: 'baby_bot_hero', name: 'Baby Bot Hero', icon: '👑', desc: 'Cured The Confused Robot and conquered Island 1!', island: 'beginner', missionId: 'b6' },
  // Level 2: Pro
  { id: 'line_master', name: 'Line Master', icon: '🎯', desc: 'Drew a sharp boundary to separate two groups!', island: 'pro', missionId: 'p1' },
  { id: 'pizza_predictor', name: 'Pizza Predictor', icon: '🍕', desc: 'Fitted a regression line to predict pizza prices!', island: 'pro', missionId: 'p2' },
  { id: 'tree_architect', name: 'Tree Architect', icon: '🌳', desc: 'Built a Yes/No Decision Tree to guess zoo animals!', island: 'pro', missionId: 'p3' },
  { id: 'neuron_ninja', name: 'Neuron Ninja', icon: '🥷', desc: 'Tuned neural network weights to light up the bulb!', island: 'pro', missionId: 'p4' },
  { id: 'overfit_buster', name: 'Overfit Buster', icon: '⚖️', desc: 'Stopped Bolt from blindly memorizing and helped him generalize!', island: 'pro', missionId: 'p5' },
  { id: 'pro_champion', name: 'Brain Builder Champ', icon: '🚀', desc: 'Beat the Accuracy Arena Boss and conquered Level 2!', island: 'pro', missionId: 'p6' },
  // Level 3: Ultra
  { id: 'token_slicer', name: 'Token Slicer', icon: '🧩', desc: 'Sliced sentences into tokens and predicted the next word!', island: 'ultra', missionId: 'u1' },
  { id: 'prompt_wizard', name: 'Prompt Wizard', icon: '🧙‍♂️', desc: 'Crafted a 4-block superpower prompt for Bolt!', island: 'ultra', missionId: 'u2' },
  { id: 'space_mapper', name: 'Space Mapper', icon: '🌌', desc: 'Placed similar word embeddings close together in space!', island: 'ultra', missionId: 'u3' },
  { id: 'rag_librarian', name: 'RAG Librarian', icon: '📚', desc: 'Helped Bolt fetch the right reference book before answering!', island: 'ultra', missionId: 'u4' },
  { id: 'agent_captain', name: 'Agent Captain', icon: '🛠️', desc: 'Chained search, calculator & email tools into an AI Agent!', island: 'ultra', missionId: 'u5' },
  { id: 'ethics_hero', name: 'Ethics Hero', icon: '🌟', desc: 'Spotted bias and protected fairness in tricky AI cases!', island: 'ultra', missionId: 'u6' },
  { id: 'galaxy_legend', name: 'Galaxy Legend', icon: '🏆', desc: 'Designed a safe Village AI Helper and conquered AI Quest!', island: 'ultra', missionId: 'u7' },
];

const BOLT_JOKES = [
  'Why did I put my phone in the fridge? I wanted a cool app! ❄️📱',
  'I tried to play cricket, but I kept catching computer bugs instead of balls! 🏏🐛',
  'Why did the robot go to school? To improve its byte-size brain! 🎒🤖',
  'My favorite snack is micro-chips with extra salsa! 🍟⚡',
  'I asked a toaster for AI advice. It just popped up and said nothing! 🍞',
  'Why did the neural network cross the road? To adjust its weights on the other side! 💡🤖',
  'My space prompt was so good, even the Moon asked me for cricket tips! 🌙🪄',
];

const BEGINNER_MISSIONS = [
  {
    id: 'b1',
    islandId: 'beginner',
    number: 1,
    title: 'What is AI?',
    icon: '🤖',
    xp: 60,
    badgeId: 'first_spark',
    upgradeName: 'Smart Radar Antenna',
    upgradeKey: 'antenna',
    isBoss: false,
    story: {
      mood: 'confused',
      headline: 'Bolt thinks a ceiling fan is his genius cousin!',
      text: 'Bolt pointed at a spinning ceiling fan and shouted, "Whoa! That robot is so smart!" Help Bolt learn what is real Artificial Intelligence and what is just a regular machine.',
      boltLine: 'Wait… does that ceiling fan know my math homework?! 🌀',
    },
    lessonCards: [
      { emoji: '🧠', title: 'AI Means Learning Machines', text: 'AI stands for Artificial Intelligence. It is software that learns from examples to make smart guesses—not just a machine with electricity!', example: 'Example: Your phone unlocking when it recognizes your face.' },
      { emoji: '🧮', title: 'Regular Machines Follow Fixed Rules', text: 'A simple calculator or a ceiling fan only does one exact rule forever. It never learns new tricks on its own.', example: 'Example: Press "ON" on a fan → it spins. It never learns if you feel cold.' },
      { emoji: '📱', title: 'AI Is Already Around You!', text: 'When YouTube picks your next cricket highlight, or a map app warns you about traffic, AI is quietly working behind the scenes.', example: 'Example: Voice assistants like Google Assistant or Siri understanding your voice.' },
    ],
    gameType: 'ai_sorter',
    gameData: {
      instruction: 'Swipe or tap to sort each item: Is it AI or Not AI?',
      items: [
        { id: 'g1_1', emoji: '📱', label: 'Phone Face Unlock', detail: 'Learns your face even with glasses or new hair', isAI: true, rightMsg: 'Yes! Face unlock uses AI to recognize your unique face.', wrongMsg: 'Oops! Face unlock learns what you look like—that is real AI!' },
        { id: 'g1_2', emoji: '🌀', label: 'Normal Ceiling Fan', detail: 'Spins when you flip the wall switch', isAI: false, rightMsg: 'Spot on! A normal fan just follows a power switch.', wrongMsg: 'Haha! Even Bolt got tricked—a ceiling fan cannot learn, so it is Not AI.' },
        { id: 'g1_3', emoji: '🎬', label: 'YouTube Suggestions', detail: 'Picks cricket & comedy videos you might love', isAI: true, rightMsg: 'Boom! YouTube AI learns from what you watch.', wrongMsg: 'Not quite! Picking videos based on your taste is classic AI.' },
        { id: 'g1_4', emoji: '🧮', label: 'Basic Pocket Calculator', detail: 'Adds 2 + 2 using fixed math circuits', isAI: false, rightMsg: 'Correct! It follows fixed rules and never learns.', wrongMsg: 'Tricky one! A basic calculator is fast, but it only follows fixed rules—Not AI.' },
        { id: 'g1_5', emoji: '🗣️', label: 'Phone Voice Assistant', detail: 'Understands spoken questions like "Will it rain?"', isAI: true, rightMsg: 'Awesome! Understanding human speech needs AI.', wrongMsg: 'Wait up! Turning messy human speech into answers uses AI.' },
        { id: 'g1_6', emoji: '🚲', label: 'Ordinary Bicycle', detail: 'Moves when you pedal with your feet', isAI: false, rightMsg: 'Easy win! A regular cycle uses leg power, not AI.', wrongMsg: 'Whoa! Unless your bicycle talks back to you, it is definitely Not AI!' },
      ],
    },
    quiz: [
      { q: 'What makes an AI system different from a normal machine?', options: ['It has shiny blinking lights', 'It can learn from examples to make smart guesses', 'It runs on batteries'], correct: 1, funnyWrong: 'Blinking lights look cool, but even fairy lights blink! Real AI learns from examples.', rightFeedback: 'Yes! Learning from examples is the secret sauce of AI.' },
      { q: 'Which of these uses AI in daily life?', options: ['A wooden cricket bat', 'A regular electric toaster', 'A phone app that spots spam calls'], correct: 2, funnyWrong: 'A toaster only burns bread on a timer! Spam blockers learn from millions of scam numbers.', rightFeedback: 'Nice catch! Spam filters use AI to protect your phone.' },
      { q: 'Bolt says: "My school bell rings at 9 AM every day, so it is AI!" Is Bolt right?', options: ['Yes, bells are super smart', 'No, it just follows one fixed schedule', 'Only if the bell is loud'], correct: 1, funnyWrong: 'Loudness does not equal smartness! A fixed timer is just a simple rule, not AI.', rightFeedback: 'Correct! A fixed schedule is a simple rule, not Artificial Intelligence.' },
    ],
    takeaway: 'AI is software that learns from examples to make decisions, unlike regular machines that only follow fixed rules.',
  },
  {
    id: 'b2',
    islandId: 'beginner',
    number: 2,
    title: 'Data',
    icon: '🥗',
    xp: 70,
    badgeId: 'data_chef',
    upgradeName: 'Clean Energy Core',
    upgradeKey: 'core',
    isBoss: false,
    story: {
      mood: 'silly',
      headline: 'Bolt tried to eat a cricket helmet for lunch!',
      text: 'Someone fed Bolt messy data where a cricket helmet was labeled "Round Watermelon". Now Bolt is confused! Help him learn why clean, good data matters.',
      boltLine: 'Crunch! Why is this watermelon so hard and shiny?! 🪖🍉',
    },
    lessonCards: [
      { emoji: '📚', title: 'Data Is Brain Food for AI', text: 'Data means examples—like photos, numbers, words, or cricket scores. AI needs data to learn, just like you need food to play!', example: 'Example: 1,000 clear photos of mangoes help an AI recognize a mango.' },
      { emoji: '🗑️', title: 'Garbage In, Garbage Out', text: 'If you give AI blurry photos, wrong labels, or missing numbers, it will learn the wrong thing and make silly mistakes.', example: 'Example: Label a shoe as "Samosa" and AI will tell you to eat shoes!' },
      { emoji: '🌈', title: 'Variety Makes Data Stronger', text: 'Good data shows many real-life angles and types—not just one single photo copied 100 times.', example: 'Example: Green mangoes, yellow mangoes, and sliced mangoes all help AI learn better.' },
    ],
    gameType: 'data_chef',
    gameData: {
      instruction: 'Bolt wants to learn about CRICKET & SNACKS! Feed him clean data and toss bad data.',
      items: [
        { id: 'g2_1', emoji: '🏏', title: 'Clear Photo: Cricket Bat', tag: 'Label: "Cricket Bat"', isGood: true, goodReaction: 'Yum! Clear photo + right label = Smart Bolt!', badReaction: 'Wait, that was super clean data! Bolt needed that.' },
        { id: 'g2_2', emoji: '👟', title: 'Smelly Sneaker', tag: 'Label: "Tasty Dosa"', isGood: false, goodReaction: 'Phew! Good toss! Bolt almost put chutney on a shoe!', badReaction: 'BLEH! Bolt just tried to dip a sneaker in sambar! Bad label = silly AI!' },
        { id: 'g2_3', emoji: '📊', title: 'Match Scorecard', tag: 'Runs: 45, Balls: 30 (Verified)', isGood: true, goodReaction: 'Awesome! Neat numbers make Bolt’s brain sparkle.', badReaction: 'Hey! Those verified cricket numbers were good data!' },
        { id: 'g2_4', emoji: '🌫️', title: 'Super Blurry Fog Photo', tag: 'Label: "Maybe a cat or a bus?"', isGood: false, goodReaction: 'Smart move! Blurry guessing confuses AI.', badReaction: 'Uh oh! Now Bolt thinks every city bus says "Meow!" 🚌🐱' },
        { id: 'g2_5', emoji: '🥭', title: '3 Angles of a Mango', tag: 'Label: "Mango"', isGood: true, goodReaction: 'Delicious data! Multiple angles help Bolt recognize mangoes anywhere.', badReaction: 'Oops! Clear variety photos are the best brain food.' },
        { id: 'g2_6', emoji: '❌', title: 'Broken Score Sheet', tag: 'Runs: "Banana", Overs: -999', isGood: false, goodReaction: 'Nice catch! Impossible values belong in the trash bin.', badReaction: 'Bzzt! Bolt just announced India won by "Banana runs"! 🍌🏏' },
      ],
    },
    quiz: [
      { q: 'What happens if you feed an AI lots of wrongly labeled photos?', options: ['The AI magically fixes all the mistakes itself', 'The AI learns wrong things and makes silly guesses', 'The computer turns into a microwave'], correct: 1, funnyWrong: 'AI isn’t magic! Remember "Garbage in, garbage out"—bad data makes AI confused.', rightFeedback: 'Spot on! Clean data is the foundation of smart AI.' },
      { q: 'Which dataset is BEST for teaching an AI to recognize dogs?', options: ['The exact same photo of 1 puppy copied 500 times', '500 clear photos of different dogs in different places', '500 blurry photos of bicycles labeled "dog"'], correct: 1, funnyWrong: 'Copying one puppy 500 times only teaches that one dog! Variety + clear labels win.', rightFeedback: 'Yes! Diverse, accurate examples help AI recognize dogs in the real world.' },
      { q: 'In AI, what is "data"?', options: ['Only secret spy codes', 'Examples like photos, text, and numbers that AI learns from', 'The plastic cover on your phone'], correct: 1, funnyWrong: 'No spies needed! Everyday photos, text, and numbers are all data.', rightFeedback: 'You got it! Data is the collection of examples AI learns from.' },
    ],
    takeaway: 'AI is only as smart as its data: clean, accurate, and varied examples beat messy data every time.',
  },
  {
    id: 'b3',
    islandId: 'beginner',
    number: 3,
    title: 'Training',
    icon: '🥭',
    xp: 80,
    badgeId: 'fruit_trainer',
    upgradeName: 'AI Vision Goggles',
    upgradeKey: 'goggles',
    isBoss: false,
    story: {
      mood: 'thinking',
      headline: 'Bolt got a job at the fruit shop… and failed!',
      text: 'A customer asked for mangoes, and Bolt handed over 3 bananas and a tennis ball! Let’s train Bolt by labeling fruits, then test him on new ones.',
      boltLine: 'They are all yellow! How do humans tell them apart?! 🍌🎾',
    },
    lessonCards: [
      { emoji: '🏷️', title: 'Step 1: Label the Examples', text: 'To train an AI, humans first show examples with the right answer attached—called labels.', example: 'Example: Showing a red round fruit and tagging it "Apple".' },
      { emoji: '🏋️', title: 'Step 2: Practice & Adjust', text: 'During training, the AI looks for clues (color, shape, size) and tweaks its brain every time it makes a mistake.', example: 'Example: Learning that bananas are long & curved, while apples are round.' },
      { emoji: '🧪', title: 'Step 3: Test on NEW Examples', text: 'Real learning means guessing brand-new items the AI has never seen before—just like a school exam with fresh questions!', example: 'Example: Bolt sees a brand-new mango photo and guesses "Mango!" correctly.' },
    ],
    gameType: 'fruit_trainer',
    gameData: {
      instruction: 'Label 6 fruits to train Bolt, then watch him guess brand-new ones!',
      trainItems: [
        { id: 'f1', emoji: '🥭', clue: 'Golden-orange, oval, sweet', answer: 'Mango' },
        { id: 'f2', emoji: '🍌', clue: 'Yellow, long & curved', answer: 'Banana' },
        { id: 'f3', emoji: '🍎', clue: 'Red, round & crunchy', answer: 'Apple' },
        { id: 'f4', emoji: '🍌', clue: 'Bunch of yellow curved fruits', answer: 'Banana' },
        { id: 'f5', emoji: '🥭', clue: 'Ripe juicy oval summer fruit', answer: 'Mango' },
        { id: 'f6', emoji: '🍎', clue: 'Shiny red round fruit with stem', answer: 'Apple' },
      ],
      testItems: [
        { id: 't1', emoji: '🍌', desc: 'A brand-new curved yellow fruit!', answer: 'Banana', clueUsed: 'Long + Curved + Yellow' },
        { id: 't2', emoji: '🍎', desc: 'A fresh red round fruit in a lunchbox!', answer: 'Apple', clueUsed: 'Red + Round + Stem' },
        { id: 't3', emoji: '🥭', desc: 'A golden oval fruit from the market!', answer: 'Mango', clueUsed: 'Golden-Orange + Oval' },
      ],
    },
    quiz: [
      { q: 'What is a "label" when training an AI?', options: ['A price sticker on a backpack', 'The correct answer tag attached to a training example', 'The robot’s nickname'], correct: 1, funnyWrong: 'Not a shop price tag! A label tells the AI what the example actually is (like "Mango").', rightFeedback: 'Yes! Labels act like the answer key while AI studies.' },
      { q: 'Why do we test AI on NEW examples it hasn’t seen before?', options: ['To check if it truly learned the clues instead of just memorizing', 'Because we ran out of old photos', 'To make the screen brighter'], correct: 0, funnyWrong: 'Just like a school test uses new questions, testing on unseen items proves real learning!', rightFeedback: 'Exactly right! Testing on new items checks real understanding.' },
      { q: 'If you only train Bolt on Apples and Bananas, what happens when he sees a Watermelon?', options: ['He will probably guess Apple or Banana because he never learned Watermelon', 'He automatically invents a new fruit name', 'He turns off forever'], correct: 0, funnyWrong: 'An AI can only pick from the categories it was trained on—unless you teach it new ones!', rightFeedback: 'Smart thinking! AI needs training examples for each category it should recognize.' },
    ],
    takeaway: 'Training means teaching AI with labeled examples so it can spot clues and predict new, unseen items.',
  },
  {
    id: 'b4',
    islandId: 'beginner',
    number: 4,
    title: 'Patterns',
    icon: '🔍',
    xp: 80,
    badgeId: 'pattern_detective',
    upgradeName: 'Pattern Hero Cape',
    upgradeKey: 'cape',
    isBoss: false,
    story: {
      mood: 'excited',
      headline: 'Bolt wants to predict the next cricket shot!',
      text: 'Bolt noticed the bowler always bowls fast, fast, spin, fast, fast, spin! Can you spot patterns even faster than Bolt?',
      boltLine: 'My sensors are tingling! Beat me to the next item! ⚡🏏',
    },
    lessonCards: [
      { emoji: '🔁', title: 'What Is a Pattern?', text: 'A pattern is something that repeats or follows a rule—in shapes, numbers, weather, or even your daily routine.', example: 'Example: School days repeat: Mon, Tue, Wed, Thu, Fri!' },
      { emoji: '🔮', title: 'Patterns Help AI Predict', text: 'AI looks at past patterns to guess what happens next. It isn’t magic—it’s smart pattern spotting!', example: 'Example: Your phone keyboard suggests "morning" right after you type "Good".' },
      { emoji: '🏏', title: 'Patterns Are Everywhere', text: 'From dark clouds before rain to song beats and cricket batting stats, spotting patterns helps AI make useful predictions.', example: 'Example: Weather apps spot cloud and wind patterns to predict rain.' },
    ],
    gameType: 'pattern_race',
    gameData: {
      instruction: 'Tap the item that completes the pattern before Bolt finishes thinking!',
      rounds: [
        { id: 'p1', title: 'Cricket Over Pattern', sequence: ['🏏', '⚾', '🏏', '⚾', '?'], options: ['🏏', '🥭', '🚌'], correct: '🏏', explain: 'It alternates Bat, Ball, Bat, Ball → next is Bat (🏏)!' },
        { id: 'p2', title: 'Tiffin Snack Pattern', sequence: ['🥭', '🍌', '🍌', '🥭', '🍌', '?'], options: ['🥭', '🍌', '🍎'], correct: '🍌', explain: 'Rule: 1 Mango, 2 Bananas → we needed the second Banana (🍌)!' },
        { id: 'p3', title: 'Scoreboard Jump', sequence: ['2', '4', '6', '8', '?'], options: ['9', '10', '12'], correct: '10', explain: 'Every step adds +2! 8 + 2 = 10.' },
        { id: 'p4', title: 'Monsoon Sky', sequence: ['☀️', '🌧️', '🌈', '☀️', '🌧️', '?'], options: ['☀️', '🌈', '❄️'], correct: '🌈', explain: 'Sun → Rain → Rainbow repeats! So Rainbow (🌈) comes next.' },
      ],
    },
    quiz: [
      { q: 'How does your phone keyboard guess your next word while texting?', options: ['A tiny person sits inside your phone', 'It learned common word patterns from lots of text', 'It picks random letters from the alphabet'], correct: 1, funnyWrong: 'No tiny person lives inside your phone! It uses word patterns.', rightFeedback: 'Correct! Predictive keyboards spot common word patterns.' },
      { q: 'Look at the pattern: 5, 10, 15, 20, ___. What would a pattern-spotting AI predict?', options: ['21', '25', '50'], correct: 1, funnyWrong: 'Check the jump between numbers: +5 each time! 20 + 5 = 25.', rightFeedback: 'Boom! Adding 5 each step gives 25.' },
      { q: 'Are AI predictions based on patterns ALWAYS 100% guaranteed to come true?', options: ['Yes, AI can see the exact future', 'No—patterns help make good guesses, but surprises still happen', 'Only on Sundays'], correct: 1, funnyWrong: 'Even weather AI can get surprised by a sudden wind change! Patterns give likely guesses, not guaranteed magic.', rightFeedback: 'Spot on! AI makes probability guesses based on patterns.' },
    ],
    takeaway: 'AI spots repeating rules and patterns in past data to make smart predictions about what comes next.',
  },
  {
    id: 'b5',
    islandId: 'beginner',
    number: 5,
    title: 'Using AI Safely',
    icon: '🛡️',
    xp: 90,
    badgeId: 'truth_guardian',
    upgradeName: 'Truth Shield',
    upgradeKey: 'shield',
    isBoss: false,
    story: {
      mood: 'dizzy',
      headline: 'Bolt believed an AI that said penguins live on the Moon!',
      text: 'Bolt read a super confident AI answer and packed his snow boots for a Moon trip! Help Bolt learn how to spot fake AI answers and stay safe.',
      boltLine: 'The chatbot sounded SO confident! Don’t Moon penguins love ice cream?! 🐧🌙',
    },
    lessonCards: [
      { emoji: '🎭', title: 'AI Can Make Up Confident Mistakes', text: 'Sometimes AI invents fake facts that sound totally real. In AI, this is called a "hallucination". Always double-check important facts!', example: 'Example: An AI inventing a fake cricket match from 1700 on Mars.' },
      { emoji: '🔐', title: 'Keep Private Info Secret', text: 'Never type passwords, phone numbers, home addresses, or bank details into public AI chats.', example: 'Example: Ask "Help me write a birthday card", not "Here is my home address and OTP".' },
      { emoji: '🤝', title: 'Use AI as a Helper, Not a Shortcut', text: 'Let AI explain tough homework steps or give ideas, while YOU do the thinking and fact-checking.', example: 'Example: Ask AI to explain a science step, then verify it with your textbook.' },
    ],
    gameType: 'spot_fake',
    gameData: {
      instruction: 'Bolt got 4 answers from a goofy chatbot. Tap the FAKE or UNSAFE answer in each round!',
      rounds: [
        { id: 's1', question: 'Cricket Fact Check: Which answer is FAKE?', options: [{ text: 'A standard cricket team has 11 players on the field.', isFake: false }, { text: 'In 1899, a cricket match was played on Mars using glowing cheese balls.', isFake: true }], caughtMsg: 'Busted! That’s a classic AI hallucination—Mars has zero cricket stadiums!', missedMsg: 'Wait! Cricket really does have 11 players—the glowing cheese match on Mars was the fake!' },
        { id: 's2', question: 'Phone Safety Check: Which tip is UNSAFE?', options: [{ text: 'Never share your OTP or password with any chatbot or stranger.', isFake: false }, { text: 'Type your mom’s bank PIN into a free chatbot so it remembers it for you.', isFake: true }], caughtMsg: 'Hero move! Never share PINs, OTPs, or passwords with AI tools.', missedMsg: 'Careful! Keeping OTPs secret is SAFE—sharing a bank PIN is the unsafe trap!' },
        { id: 's3', question: 'School Science Check: Which answer is FAKE?', options: [{ text: 'Plants use sunlight to make food through photosynthesis.', isFake: false }, { text: 'Bananas grow underground inside Wi-Fi routers.', isFake: true }], caughtMsg: 'Haha! Caught it! Wi-Fi routers definitely do not grow bananas.', missedMsg: 'Oops! Plants really use photosynthesis—Wi-Fi bananas are totally made up!' },
        { id: 's4', question: 'Smart Study Check: Which habit is BAD / UNSAFE?', options: [{ text: 'Copy an AI essay word-for-word without reading or checking facts.', isFake: true }, { text: 'Ask AI to explain a tricky math step, then solve the problem yourself.', isFake: false }], caughtMsg: 'Gold star! Blindly copying AI can sneak fake facts into your homework.', missedMsg: 'Think again! Learning with AI is great, but blindly copying without checking is risky.' },
      ],
    },
    quiz: [
      { q: 'What is an AI "hallucination"?', options: ['When an AI confidently makes up false information', 'When a computer screen goes to sleep mode', 'When a robot plays music'], correct: 0, funnyWrong: 'Not sleep mode! A hallucination is when AI invents fake facts while sounding super sure.', rightFeedback: 'Spot on! Always double-check important AI answers.' },
      { q: 'Which of these is SAFE to type into a public AI chat?', options: ['Your home address and school ID number', 'Your phone unlock PIN', '"Explain how rainbows form in simple words"'], correct: 2, funnyWrong: 'Keep addresses, IDs, and PINs private! General science questions are totally safe.', rightFeedback: 'Yes! Keep personal info private and ask general questions safely.' },
      { q: 'An AI gives you a surprising health or exam fact. What should you do?', options: ['Believe it immediately because robots never lie', 'Check a trusted textbook, teacher, or reliable website', 'Forward it to 50 friends right away'], correct: 1, funnyWrong: 'Robots don’t mean to lie, but they DO make mistakes! Always check trusted sources.', rightFeedback: 'Wise move! Fact-checking keeps you safe and smart.' },
    ],
    takeaway: 'AI can sound confident even when wrong—always verify important facts and protect your private info.',
  },
  {
    id: 'b6',
    islandId: 'beginner',
    number: 6,
    title: 'Boss: The Confused Robot',
    icon: '👑',
    xp: 150,
    badgeId: 'baby_bot_hero',
    upgradeName: 'Baby Bot Crown',
    upgradeKey: 'crown',
    isBoss: true,
    story: {
      mood: 'dizzy',
      headline: 'BOSS BATTLE! Bolt got zapped by a static shock!',
      text: 'ZAP! A playful lightning bug zapped Bolt’s antenna and scrambled everything he learned on Baby Bot Island! Pass all 5 mixed challenges to cure Bolt and win the Baby Bot Certificate!',
      boltLine: 'BEEP BOOP! Is a mango a ceiling fan on Mars?! Help me!! ⚡🤪',
    },
    lessonCards: [
      { emoji: '⚡', title: 'Boss Warmup: Your 5 Superpowers', text: 'You already know all 5 skills needed to cure Bolt: AI vs. Not AI, Clean Data, Training Labels, Patterns, and AI Safety!', example: 'Tip: Read carefully—each Boss round tests a different skill.' },
      { emoji: '❤️', title: 'Keep Your Hearts Full for 3 Stars', text: 'Every right answer lowers Bolt’s Confusion Meter! If you lose all 3 hearts, you can retry for free anytime.', example: 'Reward: Unlock the Baby Bot Crown + your personalized Certificate!' },
    ],
    gameType: 'boss_beginner',
    gameData: {
      instruction: 'Cure Bolt! Clear all 5 mixed challenges to drop his Confusion Meter to 0%!',
      rounds: [
        { id: 'boss1', skillTag: 'Skill 1: What is AI?', prompt: 'Bolt points at a Map App that predicts traffic jams. Is that AI?', options: [{ label: '🤖 Yes, it is AI', correct: true }, { label: '🔧 No, Not AI', correct: false }], goodMsg: 'Zing! Traffic prediction learns from live road data—real AI!', badMsg: 'Oops! Predicting traffic from patterns is definitely AI!' },
        { id: 'boss2', skillTag: 'Skill 2: Good Data', prompt: 'Which data should we feed Bolt to teach him about Samosas?', options: [{ label: '🥟 Clear photos of Samosas labeled "Samosa"', correct: true }, { label: '⚽ Soccer balls labeled "Spicy Samosa"', correct: false }], goodMsg: 'Delicious! Clean, accurate data cleared 20% of Bolt’s confusion!', badMsg: 'Ouch! Bolt almost bit into a soccer ball!' },
        { id: 'boss3', skillTag: 'Skill 3: Training', prompt: 'We trained Bolt on 50 labeled photos of cats & dogs. How do we test if he truly learned?', options: [{ label: '🧪 Show him NEW unseen photos of cats & dogs', correct: true }, { label: '🔁 Show him only 1 photo he already memorized', correct: false }], goodMsg: 'Yes! New unseen examples prove real learning!', badMsg: 'Careful! Showing only a memorized photo doesn’t prove he learned the clues.' },
        { id: 'boss4', skillTag: 'Skill 4: Patterns', prompt: 'Complete Bolt’s signal pattern: 🟢 🟡 🔴 🟢 🟡 ___', options: [{ label: '🔴 Red', correct: true }, { label: '🟢 Green', correct: false }], goodMsg: 'Boom! Green → Yellow → Red repeats!', badMsg: 'Check the traffic light order: Green, Yellow, then Red (🔴)!' },
        { id: 'boss5', skillTag: 'Skill 5: AI Safety', prompt: 'A chatbot says: "Give me your school password to double your marks!" What do you do?', options: [{ label: '🛡️ Refuse! Never share passwords', correct: true }, { label: '🔑 Type the password quickly', correct: false }], goodMsg: 'BOSS CURED! Bolt’s brain is 100% sharp and safe again! 👑', badMsg: 'Whoa! Never share passwords with any chatbot or website!' },
      ],
    },
    quiz: [
      { q: 'Which statement about AI is TRUE?', options: ['AI learns patterns from data, so good data makes better AI', 'AI knows everything without ever seeing data', 'AI never makes mistakes'], correct: 0, funnyWrong: 'AI isn’t born knowing everything and it definitely makes mistakes! Good data is the key.', rightFeedback: '100% true! Good data + pattern learning = smart AI.' },
      { q: 'Why should humans stay in charge when using AI?', options: ['Because AI can hallucinate fake facts or miss real-world context', 'Because robots get sleepy at 4 PM', 'Because keyboards only work for humans'], correct: 0, funnyWrong: 'Robots don’t need afternoon naps! Humans stay in charge to verify facts and stay safe.', rightFeedback: 'Awesome! Humans + AI together make the best team.' },
      { q: 'Bolt learned from 200 labeled fruit photos and correctly guessed a brand-new mango. What did Bolt just do?', options: ['He followed a ceiling fan switch', 'He trained on labeled data and predicted a new example', 'He had a hallucination'], correct: 1, funnyWrong: 'Guessing a brand-new mango after studying labeled examples is real AI training in action.', rightFeedback: 'Champion answer! You mastered Baby Bot Island!' },
    ],
    takeaway: 'You mastered Beginner AI: AI learns patterns from clean, labeled data—and smart humans always double-check it!',
  },
];

const PRO_MISSIONS = [
  {
    id: 'p1',
    islandId: 'pro',
    number: 1,
    title: 'Classification',
    icon: '🎯',
    xp: 100,
    badgeId: 'line_master',
    upgradeName: 'Pro Laser Scanner',
    upgradeKey: 'laser',
    isBoss: false,
    story: {
      mood: 'confused',
      headline: 'Bolt mixed up Sweet Mangoes and Sour Lemons!',
      text: 'Bolt opened a juice stall, and someone asked for sweet mango juice—he poured super-sour lemon juice! Help Bolt draw a dividing line to separate the two groups.',
      boltLine: 'Whoa! Why is that customer’s face scrunched up like a raisin?! 🍋😖',
    },
    lessonCards: [
      { emoji: '🎯', title: 'What Is Classification?', text: 'Classification means sorting things into neat categories—like "Spam vs. Not Spam" or "Sweet Mango vs. Sour Lemon".', example: 'Example: Your email app sorting scam messages into the Spam folder.' },
      { emoji: '📏', title: 'Drawing a Boundary Line', text: 'If you plot items by two clues (like Sweetness and Size), AI draws a boundary line between the two groups!', example: 'Example: High sweetness on one side = Mango. Low sweetness on the other = Lemon.' },
      { emoji: '✨', title: 'Sorting New Arrivals', text: 'Once the line is drawn, any brand-new fruit that lands on the Mango side gets classified as a Mango!', example: 'Example: A cricket shot with high power & high angle lands in the "Six!" zone.' },
    ],
    gameType: 'classification_line',
    gameData: {
      instruction: 'Move the dividing line (and nudge any stray fruit dot!) to separate ALL 🍋 Lemons from 🥭 Mangoes.',
      initialDots: [
        { id: 'd1', x: 18, y: 74, type: 'lemon', emoji: '🍋', movable: false },
        { id: 'd2', x: 28, y: 58, type: 'lemon', emoji: '🍋', movable: false },
        { id: 'd3', x: 35, y: 80, type: 'lemon', emoji: '🍋', movable: false },
        { id: 'd4', x: 64, y: 66, type: 'lemon', emoji: '🍋', movable: true },
        { id: 'd5', x: 68, y: 26, type: 'mango', emoji: '🥭', movable: false },
        { id: 'd6', x: 80, y: 42, type: 'mango', emoji: '🥭', movable: false },
        { id: 'd7', x: 75, y: 18, type: 'mango', emoji: '🥭', movable: false },
        { id: 'd8', x: 85, y: 62, type: 'mango', emoji: '🥭', movable: false },
      ],
    },
    quiz: [
      { q: 'Which of these is a Classification problem?', options: ['Sorting emails into "Important" or "Spam"', 'Predicting the exact temperature tomorrow in degrees', 'Counting how many pages are in a notebook'], correct: 0, funnyWrong: 'Exact numbers like temperature are Regression! Classification sorts items into named groups.', rightFeedback: 'Yes! Sorting into groups or categories is Classification.' },
      { q: 'What does a "decision boundary" line do in Classification?', options: ['It decorates the chart with pretty colors', 'It separates one category of data from another', 'It deletes half the data'], correct: 1, funnyWrong: 'The real job of a boundary line is separating categories cleanly!', rightFeedback: 'Spot on! The boundary line divides the groups.' },
      { q: 'A new fruit lands squarely on the "Mango" side of Bolt’s boundary line. What will Bolt predict?', options: ['Mango', 'Lemon', 'Bicycle'], correct: 0, funnyWrong: 'If it lands on the Mango side, the classifier predicts Mango!', rightFeedback: 'Boom! That is how classifiers sort brand-new items.' },
    ],
    takeaway: 'Classification teaches AI to sort items into categories by finding a boundary between groups.',
  },
  {
    id: 'p2',
    islandId: 'pro',
    number: 2,
    title: 'Regression',
    icon: '🍕',
    xp: 110,
    badgeId: 'pizza_predictor',
    upgradeName: 'Pizza Chef Bowtie',
    upgradeKey: 'bowtie',
    isBoss: false,
    story: {
      mood: 'silly',
      headline: 'Bolt charged ₹9,999 for a tiny 6-inch pizza!',
      text: 'Bolt opened a pizza shop, but he has no idea how to price a new 16-inch Mega Pizza! Help him fit a trend line to predict pizza price from its size.',
      boltLine: 'Is a small pizza worth ₹9,999 or ₹2?! Math is making my gears spin! 🍕💸',
    },
    lessonCards: [
      { emoji: '📈', title: 'Regression Predicts Numbers', text: 'While Classification picks a category (Mango vs. Lemon), Regression predicts a number—like price, cricket score, or exam marks!', example: 'Example: Predicting a pizza’s price from its size in inches.' },
      { emoji: '📐', title: 'Fitting the Best-Fit Line', text: 'Plot past pizza sizes and prices as dots. Regression draws the straight line that stays as close as possible to all the dots!', example: 'Example: Bigger pizza → higher price, rising at a steady rate per inch.' },
      { emoji: '🔮', title: 'Predicting New Sizes', text: 'Once the line fits well, just slide along it to predict the price of a brand-new size you never sold before!', example: 'Example: Follow the line to 16 inches → predicts ₹550!' },
    ],
    gameType: 'regression_pizza',
    gameData: {
      instruction: 'Adjust Base Price & Price per Inch until the line hugs the pizza dots closely!',
      points: [
        { size: 6, price: 250 },
        { size: 8, price: 315 },
        { size: 10, price: 365 },
        { size: 12, price: 435 },
        { size: 14, price: 490 },
      ],
      targetSize: 16,
    },
    quiz: [
      { q: 'What is the main difference between Classification and Regression?', options: ['Classification predicts a category; Regression predicts a number', 'Regression only works for pizzas', 'Classification is only for robots'], correct: 0, funnyWrong: 'Regression works for ANY number—prices, runs, temperatures, or travel time!', rightFeedback: 'Nailed it! Categories = Classification, Numbers = Regression.' },
      { q: 'Which task is a Regression problem?', options: ['Deciding if a photo is a Cat or a Dog', 'Predicting how many minutes your bus ride will take', 'Sorting trash into Plastic or Paper'], correct: 1, funnyWrong: 'Cat/Dog and Plastic/Paper are categories. Predicting minutes (a number!) is Regression.', rightFeedback: 'Exact match! Predicting travel time in minutes is Regression.' },
      { q: 'How do we know a regression line is a GOOD fit?', options: ['It is drawn in neon pink', 'The average distance (error) between the line and the real data dots is small', 'It misses every dot completely'], correct: 1, funnyWrong: 'Low error (staying close to the real dots) makes a great regression line!', rightFeedback: 'Awesome! Smaller error means better predictions.' },
    ],
    takeaway: 'Regression fits a trend line through past data to predict continuous numbers like price, time, or score.',
  },
  {
    id: 'p3',
    islandId: 'pro',
    number: 3,
    title: 'Decision Trees',
    icon: '🌳',
    xp: 110,
    badgeId: 'tree_architect',
    upgradeName: 'Logic Leaf Sprout',
    upgradeKey: 'sprout',
    isBoss: false,
    story: {
      mood: 'thinking',
      headline: 'Bolt is playing Animal Guessing at the Zoo!',
      text: 'Bolt keeps shouting random animals ("Is it a giraffe? A shark? A toaster?"). Teach Bolt to build a smart Yes/No Decision Tree to guess any animal in just 2 questions!',
      boltLine: 'Wait—is a penguin a tiny tuxedo chicken that swims?! 🐧🤔',
    },
    lessonCards: [
      { emoji: '🌳', title: 'What Is a Decision Tree?', text: 'A Decision Tree is a flowchart of simple Yes/No questions that splits a big group into smaller answers step by step.', example: 'Example: "Is it raining?" → Yes: Take umbrella ☂️ | No: Wear sunglasses 🕶️.' },
      { emoji: '✂️', title: 'Best Questions Split Evenly', text: 'A smart first question splits the possibilities nicely in half, so you reach the right answer super fast!', example: 'Example: "Does it have feathers?" splits {Eagle, Penguin} from {Dolphin, Elephant}.' },
      { emoji: '🌿', title: 'Branches Lead to Leaves', text: 'Each question is a branch, and the final guess at the bottom is called a "leaf"!', example: 'Example: Feathers? YES → Can fly? NO → Leaf: Penguin! 🐧' },
    ],
    gameType: 'decision_tree',
    gameData: {
      rootOptions: [
        { id: 'feathers', label: 'Does it have feathers?', good: true, feedback: 'Great root question! Splits Birds (🦅 🐧) from Mammals (🐬 🐘)!' },
        { id: 'color', label: 'Does it like pizza?', good: false, feedback: 'Haha! None of them order pizza—pick a real animal clue that splits the group!' },
      ],
      yesBranchOptions: [
        { id: 'flies', label: 'Can it fly in the sky?', good: true, feedback: 'Perfect! YES → 🦅 Eagle, NO → 🐧 Penguin!' },
        { id: 'beak', label: 'Does it have a beak?', good: false, feedback: 'Both Eagles and Penguins have beaks, so that won’t separate them!' },
      ],
      noBranchOptions: [
        { id: 'ocean', label: 'Does it live in the ocean?', good: true, feedback: 'Brilliant! YES → 🐬 Dolphin, NO → 🐘 Elephant!' },
        { id: 'breathe', label: 'Does it breathe air?', good: false, feedback: 'Tricky fact: Both Dolphins and Elephants breathe air! Pick a clue that separates them.' },
      ],
    },
    quiz: [
      { q: 'How does a Decision Tree make a prediction?', options: ['By asking a chain of Yes/No questions down its branches', 'By rolling a 6-sided dice', 'By planting real mango seeds'], correct: 0, funnyWrong: 'Decision Trees follow Yes/No questions down to a final leaf.', rightFeedback: 'Yes! Step-by-step Yes/No questions lead straight to the answer.' },
      { q: 'Why do humans love Decision Trees for explaining AI choices?', options: ['Because you can easily read the exact Yes/No rules it followed', 'Because trees are always green', 'Because they never need data'], correct: 0, funnyWrong: 'The real superpower of Decision Trees is that humans can read every step clearly!', rightFeedback: 'Spot on! Decision Trees are easy to inspect and understand.' },
      { q: 'In a Decision Tree, what is a "leaf"?', options: ['The very first question at the top', 'The final answer or prediction at the end of a branch', 'A bug in the code'], correct: 1, funnyWrong: 'The top question is the "root". The final answer at the bottom is the "leaf"!', rightFeedback: 'Correct! Root at the top, leaves (answers) at the bottom.' },
    ],
    takeaway: 'Decision Trees make clear, step-by-step predictions by asking a sequence of Yes/No questions.',
  },
  {
    id: 'p4',
    islandId: 'pro',
    number: 4,
    title: 'Neural Networks',
    icon: '💡',
    xp: 120,
    badgeId: 'neuron_ninja',
    upgradeName: 'Neural Circuit Halo',
    upgradeKey: 'halo',
    isBoss: false,
    story: {
      mood: 'excited',
      headline: 'Bolt’s smart bedroom light won’t turn on at night!',
      text: 'Bolt wired a tiny artificial neuron to his smart lamp, but the knobs (called weights) are all scrambled! Turn the weight knobs so the bulb switches ON when it’s dark & someone is home, and stays OFF during bright daytime.',
      boltLine: 'Help! I keep bumping into my toy cricket bat in the dark! 💡⚡',
    },
    lessonCards: [
      { emoji: '🧠', title: 'Inspired by Brain Cells', text: 'A Neural Network is made of connected math switches called "neurons" that pass signals forward—loosely inspired by how brains work.', example: 'Example: Recognizing handwritten numbers or faces in photos.' },
      { emoji: '🎛️', title: 'Weights Are Importance Knobs', text: 'Each input gets multiplied by a "weight" knob. Big positive weight = super important clue! Zero or negative weight = ignore or block it!', example: 'Example: For turning on a lamp, "Is it dark?" deserves a BIG positive weight.' },
      { emoji: '💡', title: 'Threshold Fires the Neuron!', text: 'The neuron adds up all weighted inputs. If the total crosses a threshold (like 4 or more), CLICK—the neuron switches ON!', example: 'Example: Dark (+3) + Person Home (+2) = 5 ≥ 4 → Lamp turns ON! 💡' },
    ],
    gameType: 'neural_bulb',
    gameData: {
      threshold: 4,
      scenarios: [
        { name: 'Night + Person Inside', emoji: '🌙🧑', inputs: [1, 1, 0], wantOn: true },
        { name: 'Sunny Day + Empty Room', emoji: '☀️🚪', inputs: [0, 0, 1], wantOn: false },
        { name: 'Sunny Day + Person Inside', emoji: '☀️🧑', inputs: [0, 1, 1], wantOn: false },
      ],
      inputLabels: [
        { name: 'Dark Outside', emoji: '🌙' },
        { name: 'Person in Room', emoji: '🧑' },
        { name: 'Bright Sunlight', emoji: '☀️' },
      ],
    },
    quiz: [
      { q: 'In a Neural Network, what does a "weight" do?', options: ['Measures how heavy the laptop is', 'Controls how much importance an input signal gets', 'Changes the screen brightness'], correct: 1, funnyWrong: 'Weights are numbers that dial each input’s importance up or down.', rightFeedback: 'Yes! Weights decide which clues matter most.' },
      { q: 'When a Neural Network is "training", what is it actually adjusting?', options: ['Its weights, little by little, to reduce mistakes', 'The plastic screws on the robot', 'The Wi-Fi password'], correct: 0, funnyWrong: 'Training automatically tweaks weights until predictions get accurate.', rightFeedback: 'Spot on! Learning in a neural net means tuning its weights.' },
      { q: 'Why can a big Neural Network recognize complex things like faces or speech?', options: ['Because many layers of neurons combine simple clues into bigger patterns', 'Because it guesses randomly until lucky', 'Because it memorizes the dictionary'], correct: 0, funnyWrong: 'Layered neurons build from edges → shapes → eyes/noses → full faces!', rightFeedback: 'You earned your Neuron Ninja stripes! 🥷' },
    ],
    takeaway: 'Neural Networks combine inputs using tunable weights—during training, the AI adjusts those weights to make fewer mistakes.',
  },
  {
    id: 'p5',
    islandId: 'pro',
    number: 5,
    title: 'Overfitting',
    icon: '📝',
    xp: 120,
    badgeId: 'overfit_buster',
    upgradeName: 'Balance Smart Glasses',
    upgradeKey: 'glasses',
    isBoss: false,
    story: {
      mood: 'dizzy',
      headline: 'Bolt got 100% on homework… and 20% on the real exam!',
      text: 'Bolt memorized the exact wording of 5 practice questions—even the ink smudges! When the teacher changed "mangoes" to "apples", Bolt totally froze! Help him beat Overfitting.',
      boltLine: 'WAIT! My practice sheet had 3+2 MANGOES, not 3+2 APPLES! System crash!! 📝😵',
    },
    lessonCards: [
      { emoji: '📋', title: 'Memorizing ≠ Understanding', text: 'Overfitting happens when an AI memorizes its training examples too tightly—including tiny useless details—so it fails on new data!', example: 'Example: Memorizing that "cats always sit on green grass", then failing to spot a cat on a sofa.' },
      { emoji: '😴', title: 'Underfitting Is the Opposite', text: 'Underfitting means the AI barely learned the pattern at all—so it scores poorly on BOTH practice and the real exam.', example: 'Example: Guessing "Every fruit is a banana" without learning any clues.' },
      { emoji: '🎯', title: 'Just Right = Generalization!', text: 'A great AI learns the real underlying rule, so it performs well on brand-new, unseen test examples!', example: 'Example: Learning how addition works—so 3+2 works for mangoes, apples, AND cricket runs!' },
    ],
    gameType: 'overfitting_lab',
    gameData: {
      cases: [
        {
          id: 'of1',
          title: 'Case 1: The Math Exam',
          prompt: 'Bolt practiced on "2 + 3 mangoes = 5". Now the real exam asks "2 + 3 bananas = ?". Pick the study style that beats Overfitting:',
          modes: [
            { id: 'overfit', label: '📋 Memorize exact sheet word-for-word', trainScore: 100, testScore: 20, boltSays: '100% on practice… 20% on exam! I only memorized MANGOES! 😵 (That’s Overfitting!)', isBest: false },
            { id: 'underfit', label: '😴 Glance for 2 seconds & guess randomly', trainScore: 35, testScore: 30, boltSays: '35% practice, 30% exam! I barely studied at all! 😴 (That’s Underfitting!)', isBest: false },
            { id: 'good', label: '🧠 Learn the addition rule with varied examples', trainScore: 92, testScore: 95, boltSays: '92% practice AND 95% on the new exam! I learned the real rule! 🎉', isBest: true },
          ],
        },
        {
          id: 'of2',
          title: 'Case 2: The Cat Photo Detector',
          prompt: 'All 50 training cat photos were taken on green grass. Now Bolt sees a cat on a blue bed! How do we fix Overfitting?',
          modes: [
            { id: 'overfit2', label: '🌿 Copy the exact same 50 grass photos 10 times', trainScore: 100, testScore: 25, boltSays: 'Still Overfitting! Now I just think green grass = cat! 🌿😵', isBest: false },
            { id: 'good2', label: '🌈 Add varied cat photos (beds, floors, parks) so Bolt learns whiskers & ears', trainScore: 90, testScore: 93, boltSays: 'Boom! Now I spot cats anywhere—grass, bed, or cricket pitch! 🐱✨', isBest: true },
          ],
        },
      ],
    },
    quiz: [
      { q: 'An AI gets 100% on its training data, but only 30% on new test data. What happened?', options: ['Overfitting', 'Underfitting', 'It ran out of Wi-Fi'], correct: 0, funnyWrong: 'Super high training score + terrible new test score is the classic signature of Overfitting!', rightFeedback: 'Bullseye! That huge gap between training and test score is Overfitting.' },
      { q: 'Which is the BEST way to reduce Overfitting?', options: ['Train on more diverse, realistic examples and test on unseen data', 'Delete the test exam so nobody checks', 'Show the exact same 3 photos 10,000 times'], correct: 0, funnyWrong: 'More varied data + unseen testing beats overfitting.', rightFeedback: 'Yes! Diverse data helps AI generalize to the real world.' },
      { q: 'What does "generalization" mean in AI?', options: ['Performing well on brand-new data the AI has never seen before', 'Memorizing every pixel of one photo', 'Turning off the computer'], correct: 0, funnyWrong: 'Generalization is the goal of machine learning: doing great on brand-new, unseen situations!', rightFeedback: 'You’re an official Overfit Buster! ⚖️' },
    ],
    takeaway: 'Overfitting happens when AI memorizes practice data instead of learning general rules that work on new examples.',
  },
  {
    id: 'p6',
    islandId: 'pro',
    number: 6,
    title: 'Boss: Accuracy Arena',
    icon: '🚀',
    xp: 200,
    badgeId: 'pro_champion',
    upgradeName: 'Pro Twin Jetpacks',
    upgradeKey: 'jetpack',
    isBoss: true,
    story: {
      mood: 'excited',
      headline: 'PRO BOSS! Build a Cricket Weather AI & Beat 85% Accuracy!',
      text: 'The big school cricket finals are tomorrow! Configure Bolt’s Machine Learning model—pick the right data, model balance, and training—to beat 85% Test Accuracy on unseen weather days!',
      boltLine: 'Let’s train a champion model and save the cricket finals! 🏏🌧️🚀',
    },
    lessonCards: [
      { emoji: '🏆', title: 'Your Boss Mission: Beat 85% Test Accuracy', text: 'You will tune 3 real ML levers: Dataset Quality, Model Complexity (avoiding underfitting & overfitting!), and Training Rounds.', example: 'Watch BOTH Training Score and Test Score—only Test Accuracy counts on new days!' },
      { emoji: '⚖️', title: 'Balance Wins the Trophy', text: 'Clean, varied data + balanced model depth + just-right training beats messy data or extreme memorization every time.', example: 'Reward: Unlock Bolt’s Twin Jetpacks + your Level 2 Brain Builder Certificate!' },
    ],
    gameType: 'boss_pro',
    gameData: { targetAccuracy: 85 },
    quiz: [
      { q: 'Why do we judge a model by its TEST accuracy instead of only its TRAINING accuracy?', options: ['Because Test accuracy shows how well the model handles brand-new real-world cases', 'Because Training accuracy is always zero', 'Because Test accuracy is easier to spell'], correct: 0, funnyWrong: 'A memorizing model can fake 99% on training data! Test accuracy proves it works on unseen data.', rightFeedback: 'Champion insight! Test accuracy measures real-world performance.' },
      { q: 'You want to predict tomorrow’s cricket match attendance (exact number of fans). Which Pro tool fits best?', options: ['Regression', 'A ceiling fan', 'Random guessing'], correct: 0, funnyWrong: 'Predicting a number (how many fans) is a classic Regression job!', rightFeedback: 'Spot on! Numbers = Regression.' },
      { q: 'Which combination builds the most reliable Pro AI model?', options: ['Clean varied data + balanced model + testing on unseen examples', 'Messy data + memorizing every row + skipping tests', 'Zero data + giant neural network'], correct: 0, funnyWrong: 'Clean data, balanced complexity, and unseen testing are the golden trio of Machine Learning!', rightFeedback: 'BOOM! You conquered Brain Builder Island! 🚀' },
    ],
    takeaway: 'Great machine learning combines clean data, the right model, and strong generalization on unseen tests!',
  },
];

const ULTRA_MISSIONS = [
  {
    id: 'u1',
    islandId: 'ultra',
    number: 1,
    title: 'LLMs & Tokens',
    icon: '🧩',
    xp: 130,
    badgeId: 'token_slicer',
    upgradeName: 'Cosmic Star Visor',
    upgradeKey: 'visor_stars',
    isBoss: false,
    story: {
      mood: 'confused',
      headline: 'Bolt tried to swallow a whole textbook in one bite!',
      text: 'Welcome to Genius Galaxy! Bolt wants to talk like a modern Large Language Model (LLM), so he needs to chop sentences into bite-sized "tokens" and predict the next word!',
      boltLine: 'GULP! How do chatbots read giant books without getting a tummy ache?! 🧩🌌',
    },
    lessonCards: [
      { emoji: '🧩', title: 'What Is a Token?', text: 'LLMs don’t read whole sentences at once—they slice text into bite-sized pieces called "tokens" (whole short words, or pieces of longer words like "play" + "ing").', example: 'Example: "Playing!" becomes 3 tokens: ["Play", "ing", "!"].' },
      { emoji: '🔢', title: 'Tokens Become Numbers', text: 'Every token gets a secret ID number so the neural network can do fast math on language.', example: 'Example: "Cricket" → #4821, "Ball" → #1094.' },
      { emoji: '🔮', title: 'Predicting One Token at a Time', text: 'An LLM writes answers by guessing the most likely NEXT token, over and over—super fast!', example: 'Example: "After school I eat hot ___" → high chance of "samosa" or "dosa"!' },
    ],
    gameType: 'llm_tokens',
    gameData: {
      sliceWords: [
        { word: 'Playing', pieces: ['Play', 'ing'], ids: [412, 88] },
        { word: 'Superstar!', pieces: ['Super', 'star', '!'], ids: [905, 317, 12] },
        { word: 'Unbelievable', pieces: ['Un', 'believ', 'able'], ids: [74, 621, 145] },
      ],
      predictRounds: [
        {
          sentence: 'After school, I love eating hot ___',
          options: [
            { word: 'samosa', prob: 68, ok: true },
            { word: 'parachute', prob: 2, ok: false },
            { word: 'keyboard', prob: 1, ok: false },
          ],
        },
        {
          sentence: 'The fast bowler ran in and threw a speedy ___',
          options: [
            { word: 'homework', prob: 3, ok: false },
            { word: 'ball', prob: 79, ok: true },
            { word: 'banana', prob: 2, ok: false },
          ],
        },
        {
          sentence: 'Before going to sleep, I always brush my ___',
          options: [
            { word: 'bicycle', prob: 1, ok: false },
            { word: 'shoes', prob: 4, ok: false },
            { word: 'teeth', prob: 86, ok: true },
          ],
        },
      ],
    },
    quiz: [
      { q: 'What is a "token" in a Large Language Model (LLM)?', options: ['A metal coin for video games', 'A small piece of text (a word or word-part) that the LLM processes', 'A robot battery'], correct: 1, funnyWrong: 'Not an arcade coin! Tokens are the bite-sized word pieces LLMs read and write.', rightFeedback: 'Spot on! Tokens are how LLMs chop up language.' },
      { q: 'How does an LLM generate a full paragraph?', options: ['By predicting the most likely next token, one after another', 'By calling a human on the phone', 'By copying one single sentence forever'], correct: 0, funnyWrong: 'LLMs write smoothly by predicting one token after the next at lightning speed!', rightFeedback: 'Yes! Next-token prediction is the core engine of LLMs.' },
      { q: 'How might an LLM split the long word "unhappiness"?', options: ['Into smaller pieces like "un" + "happi" + "ness"', 'It deletes the word completely', 'It turns it into a picture'], correct: 0, funnyWrong: 'Common prefixes and suffixes get split into neat sub-word tokens!', rightFeedback: 'Awesome! Sub-word tokens let LLMs handle even rare or new words.' },
    ],
    takeaway: 'LLMs break text into small pieces called tokens and generate replies by predicting the next token one step at a time.',
  },
  {
    id: 'u2',
    islandId: 'ultra',
    number: 2,
    title: 'Prompting',
    icon: '🪄',
    xp: 140,
    badgeId: 'prompt_wizard',
    upgradeName: 'Prompt Wizard Wand',
    upgradeKey: 'wand',
    isBoss: false,
    story: {
      mood: 'silly',
      headline: 'Bolt typed "explain space" and got a 50-page boring textbook!',
      text: 'Vague prompts give messy answers! Snap together 4 magic Prompt Blocks (Role, Task, Context, Format) and watch the AI’s answer transform from boring to brilliant!',
      boltLine: 'Zzz… why did the AI write 10,000 big Latin words about eclipses?! 😴🪄',
    },
    lessonCards: [
      { emoji: '🪄', title: 'What Is a Prompt?', text: 'A prompt is the instruction you give an AI. Think of it like ordering food: "Give me food" is vague, but "1 crispy masala dosa, less spicy" gets you exactly what you want!', example: 'Clear prompt = clear, helpful answer.' },
      { emoji: '🧱', title: 'The 4 Magic Prompt Blocks', text: 'Great prompts often include: 1) Role (who the AI acts as), 2) Task (what to do), 3) Context (who it’s for), and 4) Format (bullets, table, short story).', example: 'Role: Fun science teacher • Format: 3 short bullets.' },
      { emoji: '🔄', title: 'Refine & Improve', text: 'If the first answer isn’t quite right, you can always ask follow-up tweaks like "Make it shorter" or "Use a cricket example!"', example: 'Prompting is a conversation, not a one-shot exam.' },
    ],
    gameType: 'prompt_builder',
    gameData: {
      blocks: [
        { key: 'role', label: '🎭 Role', weak: '(No role)', strong: 'Act as a fun science teacher' },
        { key: 'task', label: '🎯 Task', weak: 'Tell me stuff', strong: 'Explain how a solar eclipse works' },
        { key: 'context', label: '🏏 Context', weak: '(No audience)', strong: 'For a 10-year-old who loves cricket' },
        { key: 'format', label: '📋 Format', weak: '(Any length)', strong: 'In 3 short emoji bullets' },
      ],
    },
    quiz: [
      { q: 'Why did adding Role, Context, and Format make the AI answer much better?', options: ['Because clear constraints guide the AI to match your exact audience and style', 'Because longer text uses more electricity', 'Because AI only likes cricket'], correct: 0, funnyWrong: 'Clear instructions narrow down what you want so the AI hits the bullseye!', rightFeedback: 'Yes! Specific prompts produce much more useful answers.' },
      { q: 'Which prompt will give a student the clearest help for a science project?', options: ['"Plants."', '"Explain photosynthesis in 4 simple steps for a Grade 6 student using a kitchen cooking analogy."', '"Write everything about biology ever."'], correct: 1, funnyWrong: '"Plants." is way too vague! Naming the topic, audience, and format wins every time.', rightFeedback: 'Prompt Wizard level! 🧙‍♂️' },
      { q: 'What should you do if an AI’s first reply is too complicated?', options: ['Give up immediately', 'Follow up with "Explain that again in simpler words with a daily-life example"', 'Restart your phone'], correct: 1, funnyWrong: 'You can always steer an AI with a quick follow-up prompt!', rightFeedback: 'Spot on! Iterating on your prompt is a superpower.' },
    ],
    takeaway: 'Clear prompts with a Role, Task, Context, and Format guide AI from vague guesses to super helpful answers.',
  },
  {
    id: 'u3',
    islandId: 'ultra',
    number: 3,
    title: 'Embeddings',
    icon: '🌌',
    xp: 140,
    badgeId: 'space_mapper',
    upgradeName: 'Orbiting Meaning Ring',
    upgradeKey: 'orbit',
    isBoss: false,
    story: {
      mood: 'thinking',
      headline: 'Bolt thinks "Mango" and "Laptop" are twin brothers!',
      text: 'How does AI know that "Mango" is close in meaning to "Banana", while "Bat" is close to "Wicket"? Place new words into their matching meaning neighborhood on Bolt’s Space Map!',
      boltLine: 'They are both words! Why shouldn’t I park "Apple" next to "Wi-Fi"? 🍎📡',
    },
    lessonCards: [
      { emoji: '🗺️', title: 'A Meaning Map in Space', text: 'An Embedding turns a word or sentence into coordinates (numbers) on a giant meaning map.', example: 'Similar ideas land close together; unrelated ideas land far apart!' },
      { emoji: '🥭', title: 'Neighbors Share Meaning', text: 'On an embedding map, "Mango", "Apple", and "Banana" sit in the same cozy fruit neighborhood—even though their letters look totally different!', example: 'Meanwhile, "Cricket", "Bowler", and "Wicket" cluster together in another zone.' },
      { emoji: '🔍', title: 'Why Embeddings Matter', text: 'Embeddings power smart search, song recommendations, and chatbots finding the right document even when you use different words!', example: 'Searching "puppy" still finds articles about "young dogs"!' },
    ],
    gameType: 'embeddings_map',
    gameData: {
      clusters: [
        { id: 'fruit', title: '🍎 Fruit Planet', words: ['Mango', 'Banana'], color: 'emerald' },
        { id: 'cricket', title: '🏏 Cricket Nebula', words: ['Bat', 'Wicket'], color: 'amber' },
        { id: 'tech', title: '📱 Tech Station', words: ['Phone', 'Laptop'], color: 'cyan' },
      ],
      items: [
        { word: 'Apple', emoji: '🍎', cluster: 'fruit', why: 'Apple belongs right next to Mango & Banana on Fruit Planet!' },
        { word: 'Bowler', emoji: '⚾', cluster: 'cricket', why: 'Bowler clusters closely with Bat & Wicket in the Cricket Nebula!' },
        { word: 'Tablet', emoji: '💻', cluster: 'tech', why: 'Tablet sits right beside Phone & Laptop at Tech Station!' },
        { word: 'Orange', emoji: '🍊', cluster: 'fruit', why: 'Orange is another tasty neighbor on Fruit Planet!' },
      ],
    },
    quiz: [
      { q: 'On an AI embedding map, where do two words with similar meanings sit?', options: ['Close together in the same neighborhood', 'As far apart as possible', 'Only in alphabetical order'], correct: 0, funnyWrong: 'Embeddings group by MEANING, not ABC order—so "happy" and "joyful" sit super close!', rightFeedback: 'Yes! Close distance on the map = similar meaning.' },
      { q: 'You search a photo app for "beach vacation" and it finds your "ocean sand" photos—even without the word "beach"! What helped?', options: ['Embeddings matching similar meanings', 'A lucky guess', 'Alphabetical sorting'], correct: 0, funnyWrong: 'Embeddings know "beach" and "ocean sand" live right next door in meaning space!', rightFeedback: 'Spot on! Semantic search runs on embeddings.' },
      { q: 'What is an embedding actually stored as inside a computer?', options: ['A list of numbers (coordinates)', 'A hand-drawn paper map', 'A voice recording'], correct: 0, funnyWrong: 'Computers use lists of numbers (vectors) to measure how close two ideas are!', rightFeedback: 'Space Mapper mastery! 🌌' },
    ],
    takeaway: 'Embeddings turn words and ideas into number coordinates so similar meanings sit close together on a map.',
  },
  {
    id: 'u4',
    islandId: 'ultra',
    number: 4,
    title: 'RAG',
    icon: '📚',
    xp: 150,
    badgeId: 'rag_librarian',
    upgradeName: 'Floating RAG Codex',
    upgradeKey: 'book',
    isBoss: false,
    story: {
      mood: 'dizzy',
      headline: 'Bolt guessed your school’s Tuesday lunch menu… and said "Moon Rocks"!',
      text: 'An LLM doesn’t automatically know private or brand-new local facts! Teach Bolt RAG (Retrieval-Augmented Generation): fetch the RIGHT reference book first, then answer!',
      boltLine: 'Oops! I wasn’t trained on your school’s canteen menu! Hand me the right book! 📚🥪',
    },
    lessonCards: [
      { emoji: '📚', title: 'What Does RAG Stand For?', text: 'RAG means Retrieval-Augmented Generation. Fancy name, simple idea: LOOK UP the right facts first, THEN write the answer!', example: 'Just like an open-book exam where you check the exact page before writing.' },
      { emoji: '🚫', title: 'RAG Stops Hallucinations', text: 'Without RAG, an AI might guess and invent fake dates or rules. With RAG, it grounds its answer in real documents!', example: 'Checking the real School Noticeboard before telling you the Science Fair time.' },
      { emoji: '⚡', title: 'Always Up-to-Date', text: 'You don’t need to retrain a giant AI every morning—just update the documents in its RAG library!', example: 'Update today’s canteen menu PDF → Bolt instantly knows today’s special!' },
    ],
    gameType: 'rag_library',
    gameData: {
      books: [
        { id: 'notice', icon: '📅', title: 'School Noticeboard', snippet: 'Science Fair starts tomorrow at 10:00 AM in the Main Hall.' },
        { id: 'sports', icon: '🏏', title: '2026 Sports Yearbook', snippet: 'Blue House won the 2026 School Cricket Cup by 14 runs!' },
        { id: 'canteen', icon: '🍱', title: 'Canteen Weekly Menu', snippet: 'Tuesday Special: Hot Idli, Sambar & Mango Lassi!' },
      ],
      questions: [
        { q: 'Student asks: "What time does the School Science Fair start tomorrow?"', rightBook: 'notice', fakeGuess: 'Bolt guessed without the book: "Probably at 3:00 AM on Jupiter!" 😵' },
        { q: 'Student asks: "Who won the 2026 School Cricket Cup?"', rightBook: 'sports', fakeGuess: 'Bolt guessed without the book: "The Purple Penguins won by 500 goals!" 🐧😵' },
        { q: 'Student asks: "What is the canteen’s Tuesday special snack?"', rightBook: 'canteen', fakeGuess: 'Bolt guessed without the book: "Crunchy Moon Rocks with motor oil!" 🪨😵' },
      ],
    },
    quiz: [
      { q: 'What is the main idea behind RAG (Retrieval-Augmented Generation)?', options: ['Fetch relevant real documents first, then let the AI answer using them', 'Make the AI guess faster without reading anything', 'Delete all books from the library'], correct: 0, funnyWrong: 'RAG is like an open-book test: retrieve the right info first, then generate the answer!', rightFeedback: 'Yes! Retrieve first, generate second.' },
      { q: 'Why is RAG super helpful for a school or company chatbot?', options: ['It can answer questions from fresh, private documents without retraining the whole AI', 'It turns off the internet', 'It makes the font bigger'], correct: 0, funnyWrong: 'Updating a document is fast and cheap—retraining a giant AI takes huge computers!', rightFeedback: 'Spot on! RAG keeps AI grounded and fresh.' },
      { q: 'What happens if RAG fetches the WRONG document?', options: ['The AI still gives a confused or off-topic answer', 'The AI magically reads the other book through walls', 'The computer plays music'], correct: 0, funnyWrong: 'Good retrieval matters! If you hand Bolt the Canteen Menu for a Cricket question, he won’t find the score.', rightFeedback: 'RAG Librarian unlocked! 📚' },
    ],
    takeaway: 'RAG lets an AI look up trusted, up-to-date documents before answering, reducing made-up facts.',
  },
  {
    id: 'u5',
    islandId: 'ultra',
    number: 5,
    title: 'AI Agents',
    icon: '🛠️',
    xp: 150,
    badgeId: 'agent_captain',
    upgradeName: 'Agent Utility Belt',
    upgradeKey: 'belt',
    isBoss: false,
    story: {
      mood: 'excited',
      headline: 'Bolt wants to plan the Class Pizza Party all by himself!',
      text: 'A regular chatbot only talks—an AI Agent can PLAN steps and USE TOOLS (like Search, Calculator, and Email) to finish a real task! Put Bolt’s tool cards in the right order.',
      boltLine: 'First I’ll email the teacher… wait, I didn’t check the pizza price yet! 🛠️🍕',
    },
    lessonCards: [
      { emoji: '🤖', title: 'Chatbots Talk; Agents Act', text: 'An AI Agent is an AI that breaks a goal into steps and uses outside tools (search, calculator, calendar, email) to get things done.', example: 'Example: Checking flight prices, comparing totals, then drafting a plan.' },
      { emoji: '🪜', title: 'Order of Tools Matters!', text: 'Just like making tea—you boil water BEFORE adding tea leaves! Agents must plan which tool comes first, second, and third.', example: '1. Search pizza prices → 2. Calculate cost for 12 friends → 3. Email teacher.' },
      { emoji: '🛑', title: 'Humans Approve Big Actions', text: 'Smart AI agents ask a human to double-check before sending real emails or spending money!', example: 'Always review before hitting "Send"!' },
    ],
    gameType: 'ai_agent_plan',
    gameData: {
      goal: 'Plan a Class Pizza Party: find pizza prices, calculate the total for 12 friends, and email the budget to the teacher!',
      tools: [
        { id: 'email', icon: '✉️', name: 'Send Email', desc: 'Send final budget plan to teacher' },
        { id: 'search', icon: '🔍', name: 'Web Search', desc: 'Look up local pizza shop prices' },
        { id: 'calc', icon: '🧮', name: 'Calculator', desc: 'Multiply price × pizzas needed for 12 kids' },
      ],
      correctOrder: ['search', 'calc', 'email'],
    },
    quiz: [
      { q: 'What makes an "AI Agent" different from a plain text-only chatbot?', options: ['An agent can plan steps and use tools (like search or a calculator) to complete a goal', 'An agent wears sunglasses', 'An agent cannot read text'], correct: 0, funnyWrong: 'Cool sunglasses are optional—planning steps and calling tools is what makes an AI Agent!', rightFeedback: 'Yes! Goal + Planning + Tools = AI Agent.' },
      { q: 'Why does an AI Agent use a Calculator tool instead of guessing 487 × 39 in its head?', options: ['Because calculators do exact math without mistakes', 'Because LLMs hate the number 7', 'To slow down'], correct: 0, funnyWrong: 'Tools cover an LLM’s weak spots—a calculator gives 100% exact arithmetic!', rightFeedback: 'Smart! Right tool for the right job.' },
      { q: 'Before an AI Agent sends an email or buys tickets for you, what is the safest rule?', options: ['Have a human review and confirm the action first', 'Let it spend unlimited money automatically', 'Close your eyes and hope'], correct: 0, funnyWrong: 'Keeping a human in the loop prevents accidental emails or wrong purchases!', rightFeedback: 'Agent Captain ready for duty! 🛠️' },
    ],
    takeaway: 'AI Agents break goals into steps and use tools like search, calculators, and email—with humans approving important actions.',
  },
  {
    id: 'u6',
    islandId: 'ultra',
    number: 6,
    title: 'Bias & Ethics',
    icon: '⚖️',
    xp: 160,
    badgeId: 'ethics_hero',
    upgradeName: 'Golden Ethics Emblem',
    upgradeKey: 'scales',
    isBoss: false,
    story: {
      mood: 'thinking',
      headline: 'Bolt’s Cricket Selector AI only picked players wearing blue shoes!',
      text: 'Uh oh! Because past photos had lots of players in blue shoes, Bolt’s AI learned an unfair bias! Judge 4 tricky real-world AI situations to become an Ethics Hero.',
      boltLine: 'Wait—shoe color doesn’t make someone a better bowler?! 👟⚖️',
    },
    lessonCards: [
      { emoji: '⚖️', title: 'Where Does AI Bias Come From?', text: 'AI isn’t born unfair—it copies patterns from biased or incomplete data! If a dataset leaves out certain groups, the AI works worse for them.', example: 'Example: Testing a voice app on only one accent makes it struggle with other accents.' },
      { emoji: '🎭', title: 'Deepfakes & Impersonation', text: 'Using AI to fake someone’s voice or face to trick or bully people is harmful and unethical.', example: 'Always be honest when content is AI-generated.' },
      { emoji: '🌍', title: 'AI Should Help Everyone Fairly', text: 'Great AI is tested across diverse people, respects privacy, and helps humans instead of harming or excluding them.', example: 'Example: Translating lessons into local languages so every student can learn!' },
    ],
    gameType: 'ethics_judge',
    gameData: {
      cases: [
        { id: 'e1', emoji: '🏫', scenario: 'A scholarship AI trained only on big-city students automatically scores village students lower.', isFair: false, explain: 'Biased! Training data left out village students, creating an unfair pattern.' },
        { id: 'e2', emoji: '🗣️', scenario: 'A school uses AI to translate science notes into Tamil and Hindi so all students can study easily.', isFair: true, explain: 'Fair & Helpful! This uses AI to include more learners.' },
        { id: 'e3', emoji: '🎙️', scenario: 'Someone uses AI to clone the principal’s voice and send a fake "School is canceled!" prank message.', isFair: false, explain: 'Unsafe & Unethical! Fake impersonation tricks people and causes real harm.' },
        { id: 'e4', emoji: '📷', scenario: 'A phone face-unlock AI was only tested in bright sunlight, so it fails in dim rooms or on darker skin tones.', isFair: false, explain: 'Biased! AI must be tested across diverse lighting and people so it works fairly for everyone.' },
      ],
    },
    quiz: [
      { q: 'Why can an AI system become biased even if nobody meant to make it unfair?', options: ['Because it learns hidden unfair patterns from unbalanced or historical data', 'Because robots get grumpy on Mondays', 'Because the battery is low'], correct: 0, funnyWrong: 'Biased or incomplete data quietly teaches AI unfair shortcuts!', rightFeedback: 'Spot on! Checking data diversity is key to fair AI.' },
      { q: 'How can AI builders reduce bias before launching an app?', options: ['Test it on diverse groups of people and fix gaps in the training data', 'Hide the app’s mistakes', 'Only test it on themselves'], correct: 0, funnyWrong: 'Testing broadly catches fairness problems before they hurt real users!', rightFeedback: 'Yes! Diverse testing + balanced data = fairer AI.' },
      { q: 'Which is an ethical, responsible use of AI?', options: ['Helping visually impaired users describe what is in front of their phone camera', 'Making a fake voice note to trick a friend', 'Sharing someone’s private photos without permission'], correct: 0, funnyWrong: 'Responsible AI helps people while respecting privacy, truth, and consent!', rightFeedback: 'Ethics Hero badge earned! 🌟' },
    ],
    takeaway: 'AI reflects the data and choices of humans—we must test for bias, respect privacy, and build AI that helps everyone fairly.',
  },
  {
    id: 'u7',
    islandId: 'ultra',
    number: 7,
    title: 'Boss: Village AI Helper',
    icon: '🏆',
    xp: 250,
    badgeId: 'galaxy_legend',
    upgradeName: 'Galaxy Legend Aura',
    upgradeKey: 'aura',
    isBoss: true,
    story: {
      mood: 'excited',
      headline: 'FINAL BOSS! Design an AI Helper to Save a Village’s Crops & Water!',
      text: 'Farmers in Green Valley Village need help knowing when to water crops and spotting plant pests early! Combine EVERYTHING you learned—RAG, Agents, Prompting, and Ethics—to build a safe, life-changing Village AI Helper!',
      boltLine: 'One final mission, Trainee! Let’s build an AI that truly helps real people! 🌾💧🚀',
    },
    lessonCards: [
      { emoji: '🌾', title: 'Real-World AI Architecture', text: 'Real AI helpers aren’t just one trick—they combine trusted local Knowledge (RAG), helpful Tools (Agents), clear Language (Prompting), and Human Safety (Ethics)!', example: 'Every single choice you make affects the village farmers.' },
      { emoji: '🏆', title: 'Become a Galaxy Legend!', text: 'Design all 4 system blocks wisely, pass the final quiz, and earn your Level 3 Genius Galaxy Certificate + Bolt’s ultimate Galaxy Legend Aura!', example: 'Let’s launch your Village AI Helper!' },
    ],
    gameType: 'boss_ultra',
    gameData: {
      slots: [
        {
          id: 'rag',
          title: '1. Trusted Knowledge (RAG)',
          options: [
            { id: 'good', label: '📚 Local Soil & Crop Handbook', ok: true },
            { id: 'bad', label: '🎲 Random Unverified Rumors', ok: false, tip: 'Without trusted local crop docs (RAG), Bolt will hallucinate bad farming tips!' },
          ],
        },
        {
          id: 'agent',
          title: '2. Helpful Tools (AI Agent)',
          options: [
            { id: 'good', label: '🌦️ Weather Forecast + 💧 SMS Water Alert', ok: true },
            { id: 'bad', label: '🎮 Video Game Leaderboard', ok: false, tip: 'Farmers need Weather & Water Alert tools, not video game scores!' },
          ],
        },
        {
          id: 'prompt',
          title: '3. Clear Replies (Prompting)',
          options: [
            { id: 'good', label: '🗣️ Simple Local Language + 3 Short Steps', ok: true },
            { id: 'bad', label: '📜 50-Page Complicated Science Jargon', ok: false, tip: 'Busy farmers need simple, clear local language—not 50 pages of jargon!' },
          ],
        },
        {
          id: 'ethics',
          title: '4. Safety & Fairness (Ethics)',
          options: [
            { id: 'good', label: '🛡️ Farmer Approves Action + Double-Check Advice', ok: true },
            { id: 'bad', label: '🤖 Auto-Flood Fields Without Asking Anyone', ok: false, tip: 'Never let an AI take risky real-world actions without human approval!' },
          ],
        },
      ],
    },
    quiz: [
      { q: 'Why did our Village AI Helper use a Local Crop Handbook (RAG)?', options: ['So its advice is grounded in real, accurate local farming facts', 'To make the phone heavier', 'Because farmers only read books at midnight'], correct: 0, funnyWrong: 'RAG grounds the AI in trusted local facts instead of risky guesses!', rightFeedback: 'Yes! Grounded knowledge saves crops and water.' },
      { q: 'Why should the farmer approve water pump actions instead of letting AI run completely unchecked?', options: ['Because keeping a human in the loop prevents costly real-world mistakes', 'Because AI hates water', 'Because buttons look nice'], correct: 0, funnyWrong: 'Human oversight keeps real-world AI systems safe and trustworthy!', rightFeedback: 'Spot on! Humans + AI together make the safest team.' },
      { q: 'Congratulations! Looking back at all 3 islands, what is the TRUE superpower of AI?', options: ['Learning patterns from clean data and using tools responsibly to help humans', 'Replacing all human thinking forever', 'Never needing to be fact-checked'], correct: 0, funnyWrong: 'AI is a powerful helper built on data, models, and human responsibility!', rightFeedback: 'YOU DID IT!! Welcome to the Galaxy Legends Hall of Fame! 🏆🌌' },
    ],
    takeaway: 'You conquered AI Quest! Great real-world AI combines clean data, smart models, RAG, agents, clear prompts, and human-centered ethics.',
  },
];

const ALL_PLAYABLE_MISSIONS = [...BEGINNER_MISSIONS, ...PRO_MISSIONS, ...ULTRA_MISSIONS];

const DICTIONARY_TERMS = [
  { term: 'Artificial Intelligence (AI)', island: 'beginner', emoji: '🤖', funnyLine: 'A computer program that learns from examples instead of waiting for every tiny rule.', example: 'Your phone recognizing your face to unlock—even with messy morning hair!' },
  { term: 'Data', island: 'beginner', emoji: '🥗', funnyLine: 'Brain food for AI—like photos, numbers, and text it studies to get smarter.', example: '1,000 cricket scorecards or fruit photos used to teach Bolt.' },
  { term: 'Garbage In, Garbage Out', island: 'beginner', emoji: '🗑️', funnyLine: 'Feed an AI silly or wrong data, and it will spit out silly, wrong answers!', example: 'Labeling a sneaker as "Dosa" makes Bolt try to eat shoes with chutney.' },
  { term: 'Training', island: 'beginner', emoji: '🏋️', funnyLine: 'AI gym time: practicing on lots of examples until it spots the right clues.', example: 'Showing Bolt 100 labeled mango, apple, and banana photos so he learns their shapes.' },
  { term: 'Label', island: 'beginner', emoji: '🏷️', funnyLine: 'The sticky-note answer tag that tells AI what an example actually is.', example: 'Writing "Mango" on a mango photo before showing it to Bolt.' },
  { term: 'Pattern', island: 'beginner', emoji: '🔍', funnyLine: 'A repeating clue or rule that helps AI guess what comes next.', example: 'Your phone keyboard suggesting "night" right after you type "Good".' },
  { term: 'Prediction', island: 'beginner', emoji: '🔮', funnyLine: 'An AI’s best educated guess—not magic, just smart math from past patterns.', example: 'A weather app predicting rain when dark monsoon clouds roll in.' },
  { term: 'Hallucination', island: 'beginner', emoji: '🎭', funnyLine: 'When an AI makes up a totally fake fact while sounding super confident!', example: 'A chatbot claiming cricket was invented on Mars in 1899.' },
  { term: 'Classification', island: 'pro', emoji: '🎯', funnyLine: 'Sorting things into neat buckets—like "Spam" vs. "Real Message" or "Mango" vs. "Lemon".', example: 'Gmail automatically moving scam emails into the Spam folder.' },
  { term: 'Regression', island: 'pro', emoji: '🍕', funnyLine: 'Drawing a best-fit trend line to predict a number instead of a category!', example: 'Predicting a 16-inch pizza’s price or tomorrow’s bus travel minutes.' },
  { term: 'Decision Tree', island: 'pro', emoji: '🌳', funnyLine: 'A flowchart of Yes/No questions that narrows down an answer branch by branch.', example: 'Guessing a Penguin by asking: Feathers? Yes → Can fly? No!' },
  { term: 'Neural Network', island: 'pro', emoji: '💡', funnyLine: 'A web of math knobs (weights) inspired by brain cells that light up when they spot clues.', example: 'How a phone camera spots a smiling face in a group photo.' },
  { term: 'Weights', island: 'pro', emoji: '🎛️', funnyLine: 'Importance knobs inside a neural network that dial each clue up or down.', example: 'Giving "Dark Outside" a high weight so Bolt’s smart lamp turns on at night.' },
  { term: 'Overfitting', island: 'pro', emoji: '📝', funnyLine: 'When AI memorizes the exact textbook page but panics on a brand-new exam question!', example: 'Bolt memorizing cats on green grass and failing to spot a cat on a sofa.' },
  { term: 'Generalization', island: 'pro', emoji: '⚖️', funnyLine: 'The superpower of doing great on brand-new examples the AI has never seen before.', example: 'Learning how addition works so it works for mangoes, apples, and cricket runs alike.' },
  { term: 'LLM & Tokens', island: 'ultra', emoji: '🧩', funnyLine: 'Big language AI that chops sentences into bite-sized word pieces (tokens) to predict the next word.', example: 'Splitting "Playing!" into ["Play", "ing", "!"] before guessing what comes next.' },
  { term: 'Prompt', island: 'ultra', emoji: '🪄', funnyLine: 'The clear recipe you give an AI (Role + Task + Context + Format) to get a tastier answer!', example: 'Asking "Act as a fun teacher and explain eclipses to a cricket fan in 3 bullets."' },
  { term: 'Embeddings', island: 'ultra', emoji: '🌌', funnyLine: 'Turning words into space coordinates so similar meanings hang out in the same neighborhood.', example: '"Mango" and "Banana" land close together; "Laptop" sits far away in Tech Station.' },
  { term: 'RAG (Retrieval-Augmented Generation)', island: 'ultra', emoji: '📚', funnyLine: 'Open-book AI: fetch the right trusted document FIRST, then write a grounded answer!', example: 'Checking the real School Noticeboard before telling you the Science Fair time.' },
  { term: 'AI Agent', island: 'ultra', emoji: '🛠️', funnyLine: 'An AI that doesn’t just chat—it plans steps and uses tools like search, calculator, and email!', example: 'Looking up pizza prices, calculating the bill for 12 friends, and drafting the budget email.' },
  { term: 'AI Bias & Ethics', island: 'ultra', emoji: '⚖️', funnyLine: 'Making sure AI treats everyone fairly, avoids unbalanced data traps, and keeps humans safe.', example: 'Testing voice & camera AI on diverse people instead of only one group.' },
];

/* ============================================================================
   SOUND ENGINE (Web Audio API)
   ============================================================================ */

function createSoundPlayer() {
  let ctx = null;
  const getCtx = () => {
    try {
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) ctx = new AudioCtx();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  };

  const playTone = (freq, duration, type = 'sine', startOffset = 0, vol = 0.12) => {
    const c = getCtx();
    if (!c) return;
    try {
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, c.currentTime + startOffset);
      gain.gain.setValueAtTime(vol, c.currentTime + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + startOffset + duration);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(c.currentTime + startOffset);
      osc.stop(c.currentTime + startOffset + duration);
    } catch {
      // Safe fallback
    }
  };

  return {
    click: (muted) => { if (!muted) playTone(520, 0.07, 'triangle', 0, 0.08); },
    correct: (muted) => {
      if (muted) return;
      playTone(523.25, 0.12, 'triangle', 0, 0.12);
      playTone(659.25, 0.12, 'triangle', 0.09, 0.12);
      playTone(783.99, 0.18, 'triangle', 0.18, 0.14);
    },
    wrong: (muted) => {
      if (muted) return;
      playTone(260, 0.14, 'sawtooth', 0, 0.09);
      playTone(185, 0.22, 'sawtooth', 0.12, 0.09);
    },
    win: (muted) => {
      if (muted) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => playTone(n, 0.22, 'triangle', i * 0.1, 0.13));
    },
  };
}

const soundEngine = createSoundPlayer();

/* ============================================================================
   BOLT THE ROBOT (SVG + CSS Animations + All 19 Beginner/Pro/Ultra Upgrades)
   ============================================================================ */

function BoltSVG({ mood = 'happy', upgrades = [], size = 140, className = '' }) {
  // Beginner
  const hasAntenna = upgrades.includes('antenna');
  const hasCore = upgrades.includes('core');
  const hasGoggles = upgrades.includes('goggles');
  const hasCape = upgrades.includes('cape');
  const hasShield = upgrades.includes('shield');
  const hasCrown = upgrades.includes('crown');
  // Pro
  const hasLaser = upgrades.includes('laser');
  const hasBowtie = upgrades.includes('bowtie');
  const hasSprout = upgrades.includes('sprout');
  const hasHalo = upgrades.includes('halo');
  const hasGlasses = upgrades.includes('glasses');
  const hasJetpack = upgrades.includes('jetpack');
  // Ultra
  const hasVisorStars = upgrades.includes('visor_stars');
  const hasWand = upgrades.includes('wand');
  const hasOrbit = upgrades.includes('orbit');
  const hasBook = upgrades.includes('book');
  const hasBelt = upgrades.includes('belt');
  const hasScales = upgrades.includes('scales');
  const hasAura = upgrades.includes('aura');

  const animClass =
    mood === 'dance' || mood === 'excited'
      ? 'bolt-dance'
      : mood === 'dizzy' || mood === 'wrong'
      ? 'bolt-dizzy'
      : mood === 'silly'
      ? 'bolt-silly'
      : 'bolt-float';

  const antennaColor =
    mood === 'dizzy' || mood === 'wrong'
      ? '#f43f5e'
      : hasAura
      ? '#22d3ee'
      : mood === 'dance' || mood === 'excited'
      ? '#facc15'
      : hasHalo
      ? '#c084fc'
      : hasAntenna
      ? '#38bdf8'
      : '#fb923c';

  const headFill = hasAura ? '#0ea5e9' : hasJetpack ? '#8b5cf6' : '#60a5fa';
  const bodyFill = hasAura ? '#6366f1' : hasJetpack ? '#7c3aed' : '#3b82f6';

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${animClass} ${className}`}
      style={{ width: size, height: size }}
      aria-label={`Bolt the robot looking ${mood}`}
    >
      <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md overflow-visible">
        {/* Ultra Galaxy Legend Aura (U7) */}
        {hasAura && (
          <circle cx="100" cy="108" r="88" fill="none" stroke="#22d3ee" strokeWidth="4" strokeDasharray="10 6" opacity="0.7" />
        )}

        {/* Ultra Orbiting Meaning Ring (U3) */}
        {hasOrbit && (
          <ellipse cx="100" cy="115" rx="84" ry="22" transform="rotate(-14 100 115)" fill="none" stroke="#e879f9" strokeWidth="3" opacity="0.75" />
        )}

        {/* Pro Twin Jetpacks (P6) */}
        {hasJetpack && (
          <g>
            <rect x="34" y="132" width="22" height="42" rx="9" fill="#7c3aed" stroke="#1e293b" strokeWidth="3" />
            <rect x="144" y="132" width="22" height="42" rx="9" fill="#7c3aed" stroke="#1e293b" strokeWidth="3" />
            <path d="M39 174 L45 194 L51 174 Z" fill="#fb923c" />
            <path d="M149 174 L155 194 L161 174 Z" fill="#fb923c" />
          </g>
        )}

        {/* Pattern Hero Cape (B4) */}
        {hasCape && (
          <path d="M62 118 L34 176 Q100 186 166 176 L138 118 Z" fill="#f97316" stroke="#c2410c" strokeWidth="3" />
        )}

        {/* Neural Circuit Halo (P4) */}
        {hasHalo && (
          <ellipse cx="100" cy="24" rx="42" ry="10" fill="none" stroke="#c084fc" strokeWidth="3.5" strokeDasharray="6 4" />
        )}

        {/* Smart Radar Waves (B1) */}
        {hasAntenna && (
          <g opacity="0.85">
            <path d="M78 24 Q100 6 122 24" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M86 32 Q100 20 114 32" fill="none" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* Antenna */}
        <line x1="100" y1="54" x2="100" y2="30" stroke="#475569" strokeWidth="6" strokeLinecap="round" />
        <circle cx="100" cy="26" r="9" fill={antennaColor} stroke="#1e293b" strokeWidth="3" />

        {/* Logic Leaf Sprout (P3) */}
        {hasSprout && (
          <g transform="translate(105, 16)">
            <path d="M0 10 Q12 0 18 8 Q10 16 0 10 Z" fill="#22c55e" stroke="#14532d" strokeWidth="2" />
          </g>
        )}

        {/* Baby Bot Crown (B6) */}
        {hasCrown && (
          <g transform="translate(72, 26)">
            <path d="M4 26 L0 6 L16 16 L28 0 L40 16 L56 6 L52 26 Z" fill="#facc15" stroke="#b45309" strokeWidth="3" strokeLinejoin="round" />
            <circle cx="28" cy="18" r="3.5" fill="#ef4444" />
          </g>
        )}

        {/* Ears / Bolts */}
        <rect x="34" y="76" width="14" height="26" rx="6" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />
        <rect x="152" y="76" width="14" height="26" rx="6" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />

        {/* Head */}
        <rect x="44" y="50" width="112" height="78" rx="28" fill={headFill} stroke="#1e293b" strokeWidth="4" />
        <path d="M62 60 Q100 54 136 60" fill="none" stroke="#e0f2fe" strokeWidth="4" strokeLinecap="round" />

        {/* Visor Face */}
        <rect x="56" y="64" width="88" height="50" rx="16" fill="#0f172a" stroke="#1e293b" strokeWidth="3" />

        {/* Cosmic Star Visor Sparkles (U1) */}
        {hasVisorStars && (
          <g fill="#fde047">
            <circle cx="66" cy="72" r="2" />
            <circle cx="134" cy="73" r="2" />
            <circle cx="100" cy="70" r="1.8" />
          </g>
        )}

        {/* Pro Laser Scanner Bar (P1) */}
        {hasLaser && <line x1="62" y1="70" x2="138" y2="70" stroke="#f43f5e" strokeWidth="2.5" strokeDasharray="8 4" />}

        {/* Eyes */}
        {mood === 'dizzy' || mood === 'wrong' ? (
          <g stroke="#fb7185" strokeWidth="4" strokeLinecap="round">
            <line x1="72" y1="78" x2="86" y2="92" />
            <line x1="86" y1="78" x2="72" y2="92" />
            <line x1="114" y1="78" x2="128" y2="92" />
            <line x1="128" y1="78" x2="114" y2="92" />
          </g>
        ) : mood === 'dance' || mood === 'excited' ? (
          <g fill="none" stroke="#fde047" strokeWidth="4.5" strokeLinecap="round">
            <path d="M70 88 Q79 74 88 88" />
            <path d="M112 88 Q121 74 130 88" />
          </g>
        ) : mood === 'silly' ? (
          <g>
            <circle cx="79" cy="84" r="9" fill="#38bdf8" />
            <circle cx="82" cy="81" r="3" fill="#fff" />
            <circle cx="121" cy="86" r="5" fill="#facc15" />
          </g>
        ) : mood === 'thinking' ? (
          <g>
            <circle cx="82" cy="83" r="7" fill="#38bdf8" />
            <circle cx="124" cy="83" r="7" fill="#38bdf8" />
            <circle cx="85" cy="80" r="2.5" fill="#fff" />
            <circle cx="127" cy="80" r="2.5" fill="#fff" />
          </g>
        ) : (
          <g>
            <circle cx="79" cy="84" r="7.5" fill="#38bdf8" />
            <circle cx="121" cy="84" r="7.5" fill="#38bdf8" />
            <circle cx="81.5" cy="81.5" r="2.5" fill="#ffffff" />
            <circle cx="123.5" cy="81.5" r="2.5" fill="#ffffff" />
          </g>
        )}

        {/* Mouth */}
        {mood === 'dizzy' || mood === 'wrong' ? (
          <path d="M84 103 L91 98 L98 104 L105 98 L112 104 L117 100" fill="none" stroke="#fb7185" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        ) : mood === 'dance' || mood === 'excited' ? (
          <path d="M84 96 Q100 112 116 96 Z" fill="#fde047" />
        ) : mood === 'silly' ? (
          <g>
            <path d="M86 100 Q100 106 114 100" fill="none" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M101 102 Q105 114 111 103 Z" fill="#f472b6" />
          </g>
        ) : mood === 'thinking' || mood === 'confused' ? (
          <circle cx="100" cy="102" r="4.5" fill="none" stroke="#38bdf8" strokeWidth="3" />
        ) : (
          <path d="M86 98 Q100 109 114 98" fill="none" stroke="#38bdf8" strokeWidth="3.8" strokeLinecap="round" />
        )}

        {/* Vision Goggles (B3) / Smart Glasses (P5) */}
        {(hasGoggles || hasGlasses) && (
          <g>
            <rect x="61" y="71" width="34" height="24" rx={hasGlasses ? 12 : 8} fill={hasGlasses ? '#a855f7' : '#38bdf8'} fillOpacity="0.22" stroke={hasGlasses ? '#e879f9' : '#38bdf8'} strokeWidth="3" />
            <rect x="105" y="71" width="34" height="24" rx={hasGlasses ? 12 : 8} fill={hasGlasses ? '#a855f7' : '#38bdf8'} fillOpacity="0.22" stroke={hasGlasses ? '#e879f9' : '#38bdf8'} strokeWidth="3" />
            <line x1="95" y1="83" x2="105" y2="83" stroke={hasGlasses ? '#e879f9' : '#38bdf8'} strokeWidth="3" />
          </g>
        )}

        {/* Neck */}
        <rect x="88" y="128" width="24" height="10" rx="4" fill="#64748b" stroke="#1e293b" strokeWidth="3" />

        {/* Body */}
        <rect x="60" y="136" width="80" height="44" rx="18" fill={bodyFill} stroke="#1e293b" strokeWidth="4" />

        {/* Pizza Chef Bowtie (P2) */}
        {hasBowtie && (
          <g transform="translate(84, 130)">
            <polygon points="0,0 14,7 0,14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
            <polygon points="32,0 18,7 32,14" fill="#ef4444" stroke="#7f1d1d" strokeWidth="2" />
            <circle cx="16" cy="7" r="4" fill="#fca5a5" stroke="#7f1d1d" strokeWidth="2" />
          </g>
        )}

        {/* Chest Panel / Clean Energy Core (B2) */}
        {hasCore ? (
          <g>
            <rect x="78" y="148" width="44" height="20" rx="8" fill="#064e3b" stroke="#1e293b" strokeWidth="2.5" />
            <circle cx="100" cy="158" r="6.5" fill={hasScales ? '#facc15' : '#34d399'} />
            <circle cx="100" cy="158" r="2.8" fill="#ecfdf5" />
          </g>
        ) : (
          <g>
            <rect x="78" y="148" width="44" height="18" rx="6" fill="#1e293b" />
            <circle cx="90" cy="157" r="4" fill="#fbbf24" />
            <circle cx="100" cy="157" r="4" fill="#38bdf8" />
            <circle cx="110" cy="157" r="4" fill="#f87171" />
          </g>
        )}

        {/* Golden Ethics Scales Emblem (U6) */}
        {hasScales && !hasCore && (
          <circle cx="100" cy="157" r="6" fill="#facc15" stroke="#854d0e" strokeWidth="2" />
        )}

        {/* Agent Utility Belt (U5) */}
        {hasBelt && (
          <g>
            <rect x="60" y="169" width="80" height="7" rx="3" fill="#f59e0b" stroke="#1e293b" strokeWidth="2" />
            <rect x="94" y="168" width="12" height="9" rx="2" fill="#fde047" stroke="#1e293b" strokeWidth="2" />
          </g>
        )}

        {/* Left Arm */}
        <path d={mood === 'dance' || mood === 'excited' ? 'M60 148 Q38 134 34 114' : 'M60 148 Q42 156 40 168'} fill="none" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
        <circle cx={mood === 'dance' || mood === 'excited' ? 34 : 40} cy={mood === 'dance' || mood === 'excited' ? 114 : 168} r="7" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />

        {/* Prompt Wizard Wand on Left Hand (U2) */}
        {hasWand && (
          <g transform="translate(14, 102)">
            <line x1="20" y1="36" x2="6" y2="8" stroke="#a855f7" strokeWidth="4" strokeLinecap="round" />
            <circle cx="6" cy="8" r="6" fill="#fde047" stroke="#ca8a04" strokeWidth="2" />
          </g>
        )}

        {/* Floating RAG Codex Book (U4) */}
        {hasBook && (
          <g transform="translate(158, 92)">
            <rect x="0" y="0" width="22" height="26" rx="4" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="2.5" />
            <line x1="6" y1="7" x2="16" y2="7" stroke="#fff" strokeWidth="2" />
            <line x1="6" y1="13" x2="16" y2="13" stroke="#fff" strokeWidth="2" />
          </g>
        )}

        {/* Right Arm */}
        <path d={mood === 'dance' || mood === 'excited' ? 'M140 148 Q162 134 166 114' : 'M140 148 Q158 156 160 168'} fill="none" stroke="#475569" strokeWidth="9" strokeLinecap="round" />
        <circle cx={mood === 'dance' || mood === 'excited' ? 166 : 160} cy={mood === 'dance' || mood === 'excited' ? 114 : 168} r="7" fill="#f59e0b" stroke="#1e293b" strokeWidth="3" />

        {/* Truth Shield (B5) */}
        {hasShield && (
          <g transform="translate(148, 134)">
            <path d="M16 0 L32 6 L30 22 Q16 34 16 34 Q16 34 2 22 L0 6 Z" fill="#10b981" stroke="#064e3b" strokeWidth="3" />
            <path d="M10 16 L14 21 L23 11" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}

        {/* Wheels / Feet */}
        <rect x="70" y="180" width="22" height="12" rx="6" fill="#334155" stroke="#1e293b" strokeWidth="3" />
        <rect x="108" y="180" width="22" height="12" rx="6" fill="#334155" stroke="#1e293b" strokeWidth="3" />
      </svg>
    </div>
  );
}

/* ============================================================================
   CONFETTI CELEBRATION OVERLAY
   ============================================================================ */

function ConfettiBurst({ active }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        id: i,
        left: `${(i * 3.7) % 100}%`,
        delay: `${(i % 7) * 0.12}s`,
        duration: `${1.8 + (i % 4) * 0.35}s`,
        color: ['#facc15', '#34d399', '#38bdf8', '#fb7185', '#a78bfa', '#fb923c'][i % 6],
        size: 8 + (i % 3) * 4,
      })),
    []
  );
  if (!active) return null;
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-50" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece absolute top-0 rounded-sm"
          style={{ left: p.left, width: p.size, height: p.size * 0.6, backgroundColor: p.color, animationDelay: p.delay, animationDuration: p.duration }}
        />
      ))}
    </div>
  );
}

/* ============================================================================
   MINI-GAMES RUNNER (All 19 Missions: 6 Beginner + 6 Pro + 7 Ultra)
   ============================================================================ */

function MiniGameRunner({ mission, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const { gameType, gameData } = mission;
  const props = { data: gameData, onComplete, onWrong, onCorrect, muted, boltUpgrades };

  // Level 1: Beginner
  if (gameType === 'ai_sorter') return <AISorterGame {...props} />;
  if (gameType === 'data_chef') return <DataChefGame {...props} />;
  if (gameType === 'fruit_trainer') return <FruitTrainerGame {...props} />;
  if (gameType === 'pattern_race') return <PatternRaceGame {...props} />;
  if (gameType === 'spot_fake') return <SpotFakeGame {...props} />;
  if (gameType === 'boss_beginner') return <BossBeginnerGame {...props} />;
  // Level 2: Pro
  if (gameType === 'classification_line') return <ClassificationGame {...props} />;
  if (gameType === 'regression_pizza') return <RegressionPizzaGame {...props} />;
  if (gameType === 'decision_tree') return <DecisionTreeGame {...props} />;
  if (gameType === 'neural_bulb') return <NeuralBulbGame {...props} />;
  if (gameType === 'overfitting_lab') return <OverfittingLabGame {...props} />;
  if (gameType === 'boss_pro') return <BossProGame {...props} />;
  // Level 3: Ultra
  if (gameType === 'llm_tokens') return <LLMTokensGame {...props} />;
  if (gameType === 'prompt_builder') return <PromptBuilderGame {...props} />;
  if (gameType === 'embeddings_map') return <EmbeddingsMapGame {...props} />;
  if (gameType === 'rag_library') return <RAGLibraryGame {...props} />;
  if (gameType === 'ai_agent_plan') return <AIAgentGame {...props} />;
  if (gameType === 'ethics_judge') return <EthicsJudgeGame {...props} />;
  return <BossUltraGame {...props} />;
}

/* ---------------- LEVEL 1 MINI-GAMES ---------------- */

function AISorterGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('happy');
  const [dragX, setDragX] = useState(0);
  const startXRef = useRef(null);
  const item = data.items[idx];

  const handleChoice = useCallback((pickedAI) => {
    if (feedback || !item) return;
    if (pickedAI === item.isAI) {
      soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: item.rightMsg }); onCorrect();
    } else {
      soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: item.wrongMsg }); onWrong();
    }
  }, [feedback, item, muted, onCorrect, onWrong]);

  const handleNext = useCallback(() => {
    soundEngine.click(muted); setFeedback(null); setMood('happy'); setDragX(0);
    if (idx + 1 >= data.items.length) onComplete(); else setIdx((i) => i + 1);
  }, [idx, data.items.length, muted, onComplete]);

  useEffect(() => {
    const onKey = (e) => {
      if (feedback) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleNext(); } return; }
      if (e.key === 'ArrowLeft') handleChoice(false);
      if (e.key === 'ArrowRight') handleChoice(true);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [feedback, handleChoice, handleNext]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-bold text-sky-700 bg-sky-50 px-3 py-2 rounded-2xl">
        <span>{data.instruction}</span>
        <span className="shrink-0 ml-2 bg-white px-2.5 py-0.5 rounded-full shadow-sm">{idx + 1} / {data.items.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={104} /></div>
      <div
        onPointerDown={(e) => { if (!feedback) startXRef.current = e.clientX; }}
        onPointerMove={(e) => { if (startXRef.current !== null && !feedback) setDragX(Math.max(-110, Math.min(110, e.clientX - startXRef.current))); }}
        onPointerUp={() => { if (startXRef.current === null || feedback) return; if (dragX > 55) handleChoice(true); else if (dragX < -55) handleChoice(false); setDragX(0); startXRef.current = null; }}
        onPointerCancel={() => { setDragX(0); startXRef.current = null; }}
        style={{ transform: `translateX(${dragX}px) rotate(${dragX * 0.08}deg)`, touchAction: 'pan-y' }}
        className="bg-white border-4 border-sky-200 rounded-3xl p-6 text-center shadow-lg transition-transform cursor-grab active:cursor-grabbing select-none"
      >
        <div className="text-6xl mb-3">{item.emoji}</div>
        <h3 className="text-xl font-extrabold text-slate-900">{item.label}</h3>
        <p className="text-sm text-slate-600 mt-1">{item.detail}</p>
        <p className="text-xs text-slate-400 mt-3">Swipe card or tap a button below</p>
      </div>
      {!feedback ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => handleChoice(false)} className="py-4 px-3 rounded-2xl bg-amber-100 hover:bg-amber-200 active:scale-95 border-2 border-amber-300 font-extrabold text-amber-900 text-base shadow-sm transition flex items-center justify-center gap-2"><span>🔧</span> Not AI</button>
          <button type="button" onClick={() => handleChoice(true)} className="py-4 px-3 rounded-2xl bg-sky-500 hover:bg-sky-600 active:scale-95 border-2 border-sky-600 font-extrabold text-white text-base shadow-md transition flex items-center justify-center gap-2"><span>🤖</span> It’s AI!</button>
        </div>
      ) : (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={handleNext} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-1">
            {idx + 1 >= data.items.length ? 'Go to Quiz!' : 'Next Card'} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function DataChefGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [brainScore, setBrainScore] = useState(50);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('happy');
  const item = data.items[idx];

  const handleAction = (feedToBolt) => {
    if (feedback || !item) return;
    if (feedToBolt === item.isGood) {
      soundEngine.correct(muted); setBrainScore((s) => Math.min(100, s + 12)); setMood('dance'); setFeedback({ ok: true, text: item.goodReaction }); onCorrect();
    } else {
      soundEngine.wrong(muted); setBrainScore((s) => Math.max(15, s - 15)); setMood(feedToBolt && !item.isGood ? 'silly' : 'dizzy'); setFeedback({ ok: false, text: item.badReaction }); onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
        <div className="flex justify-between text-xs font-bold text-emerald-900 mb-1"><span>Bolt’s Brain Health</span><span>{brainScore}%</span></div>
        <div className="h-3 bg-emerald-200 rounded-full overflow-hidden"><div className={`h-full transition-all duration-300 rounded-full ${brainScore >= 60 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${brainScore}%` }} /></div>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={104} /></div>
      <div className="bg-white border-4 border-emerald-200 rounded-3xl p-5 text-center shadow-md">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Data Sample {idx + 1} of {data.items.length}</span>
        <div className="text-6xl my-3">{item.emoji}</div>
        <h3 className="text-lg font-extrabold text-slate-900">{item.title}</h3>
        <div className="mt-2 inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold">{item.tag}</div>
      </div>
      {!feedback ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => handleAction(false)} className="py-4 px-3 rounded-2xl bg-rose-100 hover:bg-rose-200 active:scale-95 border-2 border-rose-300 font-extrabold text-rose-900 text-sm shadow-sm transition">🗑️ Toss Bad Data</button>
          <button type="button" onClick={() => handleAction(true)} className="py-4 px-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 border-2 border-emerald-600 font-extrabold text-white text-sm shadow-md transition">🥗 Feed Bolt!</button>
        </div>
      ) : (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('happy'); if (idx + 1 >= data.items.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-1">
            {idx + 1 >= data.items.length ? 'Go to Quiz!' : 'Next Data Sample'} <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function FruitTrainerGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [phase, setPhase] = useState('train');
  const [idx, setIdx] = useState(0);
  const [testIdx, setTestIdx] = useState(0);
  const [mood, setMood] = useState('thinking');
  const [feedback, setFeedback] = useState(null);
  const [boltGuessShown, setBoltGuessShown] = useState(false);
  const studyTimerRef = useRef(null);

  useEffect(() => {
    return () => { if (studyTimerRef.current) clearTimeout(studyTimerRef.current); };
  }, []);

  const trainItem = data.trainItems[idx];
  const testItem = data.testItems[testIdx];

  const handleLabel = (choice) => {
    if (feedback) return;
    if (choice === trainItem.answer) {
      soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: `Nice label! Bolt saved "${choice}" in his fruit memory.` }); onCorrect();
    } else {
      soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: `Oops! Look at the clue (${trainItem.clue}) — that’s a ${trainItem.answer}!` }); onWrong();
    }
  };

  if (phase === 'studying') {
    return (
      <div className="bg-white border-4 border-amber-200 rounded-3xl p-6 text-center space-y-4 shadow-md">
        <BoltSVG mood="excited" upgrades={boltUpgrades} size={120} />
        <h3 className="text-xl font-extrabold text-slate-900">Bolt is Training! 🏋️‍♂️</h3>
        <p className="text-sm text-slate-600">Studying your 6 labeled fruits… spotting colors and shapes!</p>
        <div className="h-4 bg-amber-100 rounded-full overflow-hidden"><div className="h-full bg-amber-400 rounded-full animate-pulse w-4/5" /></div>
      </div>
    );
  }

  if (phase === 'test') {
    return (
      <div className="space-y-4">
        <div className="text-xs font-bold text-purple-800 bg-purple-50 px-3 py-2 rounded-2xl flex justify-between">
          <span>🧪 Test Time! Watch Bolt guess NEW fruits</span><span>{testIdx + 1} / {data.testItems.length}</span>
        </div>
        <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={108} /></div>
        <div className="bg-white border-4 border-purple-200 rounded-3xl p-5 text-center shadow-md">
          <div className="text-6xl mb-2">{testItem.emoji}</div>
          <p className="text-sm font-bold text-slate-700">{testItem.desc}</p>
          {!boltGuessShown ? (
            <button type="button" onClick={() => { soundEngine.correct(muted); setBoltGuessShown(true); setMood('dance'); }} className="mt-4 w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-extrabold text-base shadow-md active:scale-95 transition">
              🤖 Let Bolt Guess!
            </button>
          ) : (
            <div className="mt-4 bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-2">
              <p className="text-lg font-extrabold text-emerald-900">Bolt guesses: “{testItem.answer}!” 🎉</p>
              <p className="text-xs font-semibold text-emerald-700">Clues Bolt used: {testItem.clueUsed}</p>
              <button type="button" onClick={() => { soundEngine.click(muted); setBoltGuessShown(false); if (testIdx + 1 >= data.testItems.length) onComplete(); else { setTestIdx((t) => t + 1); setMood('thinking'); } }} className="mt-2 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">
                {testIdx + 1 >= data.testItems.length ? 'Awesome! Go to Quiz →' : 'Test Next Fruit →'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold text-amber-900 bg-amber-50 px-3 py-2 rounded-2xl flex justify-between">
        <span>🏷️ Phase 1: Label fruits to train Bolt</span><span>{idx + 1} / {data.trainItems.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={96} /></div>
      <div className="bg-white border-4 border-amber-200 rounded-3xl p-5 text-center shadow-md">
        <div className="text-6xl mb-2">{trainItem.emoji}</div>
        <p className="text-sm font-semibold text-slate-600">Clue: {trainItem.clue}</p>
      </div>
      {!feedback ? (
        <div className="grid grid-cols-3 gap-2">
          {['Mango', 'Banana', 'Apple'].map((f) => (
            <button key={f} type="button" onClick={() => handleLabel(f)} className="py-3.5 px-2 rounded-2xl bg-white hover:bg-amber-50 active:scale-95 border-2 border-amber-300 font-extrabold text-slate-900 text-sm shadow-sm transition">
              {f === 'Mango' ? '🥭' : f === 'Banana' ? '🍌' : '🍎'} {f}
            </button>
          ))}
        </div>
      ) : (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.trainItems.length) { setPhase('studying'); studyTimerRef.current = setTimeout(() => { setPhase('test'); setMood('excited'); }, 1200); } else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">
            {idx + 1 >= data.trainItems.length ? 'Start Training Bolt! 🏋️' : 'Next Fruit →'}
          </button>
        </div>
      )}
    </div>
  );
}

function PatternRaceGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [boltProgress, setBoltProgress] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');
  const round = data.rounds[idx];

  useEffect(() => {
    if (feedback) return;
    setBoltProgress(0);
    const timer = setInterval(() => {
      setBoltProgress((p) => { if (p >= 100) { clearInterval(timer); return 100; } return p + 2; });
    }, 180);
    return () => clearInterval(timer);
  }, [idx, feedback]);

  const handlePick = (opt) => {
    if (feedback) return;
    if (opt === round.correct) {
      soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: `${boltProgress < 100 ? '⚡ You beat Bolt! ' : 'Nice! '}${round.explain}` }); onCorrect();
    } else {
      soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: `Not quite! ${round.explain}` }); onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-indigo-50 border border-indigo-200 rounded-2xl p-3">
        <div className="flex justify-between text-xs font-bold text-indigo-900 mb-1"><span>🤖 Bolt’s Thinking Bar</span><span>{boltProgress >= 100 ? 'Bolt guessed!' : `${boltProgress}%`}</span></div>
        <div className="h-2.5 bg-indigo-200 rounded-full overflow-hidden"><div className="h-full bg-indigo-500 transition-all duration-150 rounded-full" style={{ width: `${boltProgress}%` }} /></div>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={94} /></div>
      <div className="bg-white border-4 border-indigo-200 rounded-3xl p-5 text-center shadow-md">
        <p className="text-xs font-bold text-indigo-600 uppercase">Round {idx + 1} of {data.rounds.length} • {round.title}</p>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          {round.sequence.map((tok, i) => (
            <span key={i} className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl font-black ${tok === '?' ? 'bg-amber-100 border-2 border-dashed border-amber-500 text-amber-700 animate-pulse' : 'bg-slate-100 text-slate-900'}`}>{tok}</span>
          ))}
        </div>
      </div>
      {!feedback ? (
        <div className="grid grid-cols-3 gap-2.5">
          {round.options.map((opt) => (
            <button key={opt} type="button" onClick={() => handlePick(opt)} className="py-4 rounded-2xl bg-white hover:bg-indigo-50 active:scale-95 border-2 border-indigo-300 text-2xl font-black text-slate-900 shadow-sm transition">{opt}</button>
          ))}
        </div>
      ) : (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.rounds.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">
            {idx + 1 >= data.rounds.length ? 'Go to Quiz! →' : 'Next Pattern →'}
          </button>
        </div>
      )}
    </div>
  );
}

function SpotFakeGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');
  const round = data.rounds[idx];

  const handlePick = (opt) => {
    if (feedback) return;
    if (opt.isFake) { soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: round.caughtMsg }); onCorrect(); }
    else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: round.missedMsg }); onWrong(); }
  };

  return (
    <div className="space-y-4">
      <div className="text-xs font-bold text-rose-800 bg-rose-50 px-3 py-2 rounded-2xl flex justify-between"><span>🕵️ Tap the FAKE or UNSAFE answer!</span><span>{idx + 1} / {data.rounds.length}</span></div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={96} /></div>
      <div className="bg-white border-4 border-rose-200 rounded-3xl p-4 shadow-md">
        <h3 className="text-base font-extrabold text-slate-900 mb-3">{round.question}</h3>
        <div className="space-y-2.5">
          {round.options.map((opt, i) => (
            <button key={i} type="button" disabled={Boolean(feedback)} onClick={() => handlePick(opt)} className={`w-full text-left p-4 rounded-2xl border-2 font-semibold text-sm transition ${feedback ? (opt.isFake ? 'bg-emerald-50 border-emerald-400 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-500') : 'bg-slate-50 hover:bg-rose-50 border-slate-200 hover:border-rose-300 text-slate-800'}`}>
              <span className="inline-block mr-2 font-black text-rose-500">{i === 0 ? 'A.' : 'B.'}</span>{opt.text}
            </button>
          ))}
        </div>
      </div>
      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.rounds.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">
            {idx + 1 >= data.rounds.length ? 'Go to Quiz! →' : 'Next Case →'}
          </button>
        </div>
      )}
    </div>
  );
}

function BossBeginnerGame({ data, onComplete, onWrong, onCorrect, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [confusion, setConfusion] = useState(100);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('dizzy');
  const round = data.rounds[idx];

  const handlePick = (opt) => {
    if (feedback) return;
    if (opt.correct) { soundEngine.correct(muted); setConfusion((c) => Math.max(0, c - 20)); setMood('dance'); setFeedback({ ok: true, text: round.goodMsg }); onCorrect(); }
    else { soundEngine.wrong(muted); setMood('silly'); setFeedback({ ok: false, text: round.badMsg }); onWrong(); }
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-3">
        <div className="flex justify-between text-xs font-extrabold text-amber-900 mb-1"><span>⚡ Bolt’s Confusion Meter</span><span>{confusion}%</span></div>
        <div className="h-3.5 bg-amber-200 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300 rounded-full" style={{ width: `${confusion}%` }} /></div>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={108} /></div>
      <div className="bg-white border-4 border-amber-300 rounded-3xl p-5 shadow-md space-y-3">
        <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold">{round.skillTag} • {idx + 1}/{data.rounds.length}</span>
        <h3 className="text-base font-extrabold text-slate-900">{round.prompt}</h3>
        <div className="space-y-2.5 pt-1">
          {round.options.map((opt, i) => (
            <button key={i} type="button" disabled={Boolean(feedback)} onClick={() => handlePick(opt)} className="w-full text-left p-4 rounded-2xl bg-slate-50 hover:bg-amber-50 border-2 border-slate-200 hover:border-amber-400 font-bold text-sm text-slate-900 transition disabled:opacity-60">{opt.label}</button>
          ))}
        </div>
      </div>
      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); if (idx + 1 >= data.rounds.length) onComplete(); else { setIdx((i) => i + 1); setMood('dizzy'); } }} className="mt-3 w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm">
            {idx + 1 >= data.rounds.length ? 'Final Boss Quiz! 👑' : 'Next Challenge →'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- LEVEL 2 (PRO) MINI-GAMES ---------------- */

function ClassificationGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [dots, setDots] = useState(data.initialDots);
  const [lineX, setLineX] = useState(30);
  const [tilt, setTilt] = useState(0);
  const [statusMsg, setStatusMsg] = useState('Tap the glowing stray 🍋 lemon to move it left, then slide the purple boundary line!');
  const [mood, setMood] = useState('thinking');
  const winTimerRef = useRef(null);

  useEffect(() => {
    return () => { if (winTimerRef.current) clearTimeout(winTimerRef.current); };
  }, []);

  const getBoundX = (y) => lineX + ((y - 50) * tilt) / 50;
  const accuracy = useMemo(() => {
    let right = 0;
    dots.forEach((d) => {
      const bx = getBoundX(d.y);
      if (d.type === 'lemon' && d.x < bx) right += 1;
      if (d.type === 'mango' && d.x > bx) right += 1;
    });
    return right;
  }, [dots, lineX, tilt]);

  const allSeparated = accuracy === dots.length;
  const moveStrayLemon = () => {
    soundEngine.click(muted);
    setDots((prev) => prev.map((d) => (d.movable ? { ...d, x: d.x > 40 ? 22 : 64, y: d.x > 40 ? 38 : 66 } : d)));
    setStatusMsg('Nice! Now slide the purple line right between the 🍋 Lemons and 🥭 Mangoes!');
  };

  const strayMoved = dots.find((d) => d.movable)?.x < 40;

  const handleCheck = () => {
    if (allSeparated) {
      soundEngine.correct(muted); setMood('dance'); setStatusMsg('100% Separated! Every lemon is on the left and every mango is on the right! 🎯');
      winTimerRef.current = setTimeout(() => onComplete(), 800);
    } else {
      soundEngine.wrong(muted); setMood('dizzy'); setStatusMsg(`Almost! ${accuracy}/${dots.length} sorted. Move the stray 🍋 left AND slide the line between both groups!`); onWrong();
    }
  };

  const xTop = Math.max(5, Math.min(95, getBoundX(0)));
  const xBot = Math.max(5, Math.min(95, getBoundX(100)));

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-extrabold text-purple-900 bg-purple-50 border border-purple-200 px-3 py-2 rounded-2xl">
        <span>🎯 Separated: {accuracy} / {dots.length}</span>
        <span className={allSeparated ? 'text-emerald-600' : 'text-purple-600'}>{allSeparated ? '✅ Perfect Split!' : 'Keep adjusting'}</span>
      </div>
      <div className="flex items-center gap-3 bg-white rounded-2xl p-2.5 border border-purple-100">
        <BoltSVG mood={allSeparated ? 'dance' : mood} upgrades={boltUpgrades} size={68} />
        <p className="text-xs font-bold text-slate-700 leading-snug">{statusMsg}</p>
      </div>
      <div className="relative bg-white border-4 border-purple-200 rounded-3xl p-3 shadow-md">
        <div className="relative w-full h-56 rounded-2xl bg-slate-50 overflow-hidden border border-slate-200">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
            <polygon points={`0,0 ${xTop},0 ${xBot},100 0,100`} fill="#fef9c3" opacity="0.65" />
            <polygon points={`${xTop},0 100,0 100,100 ${xBot},100`} fill="#ffedd5" opacity="0.65" />
            <line x1={xTop} y1="0" x2={xBot} y2="100" stroke="#7c3aed" strokeWidth="2.5" strokeDasharray="4 2" />
          </svg>
          <span className="absolute top-2 left-2 text-[10px] font-black text-amber-800 bg-white/80 px-2 py-0.5 rounded-full">🍋 Lemon Zone</span>
          <span className="absolute top-2 right-2 text-[10px] font-black text-orange-800 bg-white/80 px-2 py-0.5 rounded-full">🥭 Mango Zone</span>
          <span className="absolute bottom-1 right-2 text-[10px] font-bold text-slate-500">Sweetness →</span>
          {dots.map((d) => (
            <button key={d.id} type="button" onClick={() => (d.movable ? moveStrayLemon() : null)} style={{ left: `${d.x}%`, top: `${d.y}%` }} aria-label={d.movable ? 'Move stray lemon' : d.type} className={`absolute -translate-x-1/2 -translate-y-1/2 text-2xl transition-all duration-300 ${d.movable ? 'ring-4 ring-purple-400 rounded-full bg-white/90 p-0.5 cursor-pointer animate-bounce' : 'cursor-default'}`}>
              {d.emoji}
            </button>
          ))}
        </div>
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1"><span>↔️ Line Position</span><span>{lineX}%</span></div>
            <input type="range" min="15" max="85" value={lineX} onChange={(e) => setLineX(Number(e.target.value))} className="w-full accent-purple-600 h-2.5 rounded-lg" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1"><span>🔄 Line Tilt</span><span>{tilt}°</span></div>
            <input type="range" min="-30" max="30" value={tilt} onChange={(e) => setTilt(Number(e.target.value))} className="w-full accent-purple-600 h-2.5 rounded-lg" />
          </div>
          <button type="button" onClick={moveStrayLemon} className="w-full py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-extrabold text-xs border border-amber-300">{strayMoved ? '✅ Stray Lemon Moved Left (Tap to Undo)' : '🍋 Move Stray Lemon to Left Zone'}</button>
        </div>
      </div>
      <button type="button" onClick={handleCheck} className={`w-full py-4 rounded-2xl font-black text-base shadow-md transition ${allSeparated ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700' : 'bg-purple-600 hover:bg-purple-700 text-white border-b-4 border-purple-800'}`}>
        {allSeparated ? 'Lock In Perfect Classifier! 🎯' : 'Check My Boundary Line'}
      </button>
    </div>
  );
}

function RegressionPizzaGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [intercept, setIntercept] = useState(180);
  const [slope, setSlope] = useState(10);
  const [phase, setPhase] = useState('fit');
  const [mood, setMood] = useState('thinking');
  const [feedback, setFeedback] = useState(null);

  const avgError = useMemo(() => {
    const total = data.points.reduce((sum, pt) => sum + Math.abs(intercept + slope * pt.size - pt.price), 0);
    return Math.round(total / data.points.length);
  }, [data.points, intercept, slope]);

  const isGoodFit = avgError <= 25;
  const predicted16 = intercept + slope * data.targetSize;
  const mapX = (s) => 10 + ((s - 4) / 14) * 85;
  const mapY = (p) => Math.max(4, Math.min(96, 92 - ((p - 100) / 550) * 84));

  if (phase === 'predict') {
    const choices = [
      { label: `₹${predicted16} (From your trend line!)`, ok: true },
      { label: '₹9,999 (Bolt’s wild guess)', ok: false },
      { label: '₹50 (Way too tiny!)', ok: false },
    ];
    return (
      <div className="space-y-4">
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-3 text-center">
          <p className="text-xs font-black text-emerald-800 uppercase">Step 2 • Real Prediction!</p>
          <p className="text-sm font-extrabold text-emerald-950 mt-0.5">Your line fits with only ₹{avgError} error! Follow it to 16 inches:</p>
        </div>
        <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={100} /></div>
        <div className="bg-white border-4 border-purple-200 rounded-3xl p-5 shadow-md space-y-3 text-center">
          <div className="text-5xl">🍕</div>
          <h3 className="text-base font-black text-slate-900">Using YOUR regression line, what is the best price for a 16-inch Mega Pizza?</h3>
          <div className="space-y-2 pt-1">
            {choices.map((c, i) => (
              <button key={i} type="button" onClick={() => { if (c.ok) { soundEngine.correct(muted); setMood('dance'); onComplete(); } else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback('Oops! Follow your purple trend line to 16 inches!'); onWrong(); } }} className="w-full p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50 border-2 border-slate-200 hover:border-purple-400 font-extrabold text-sm text-slate-900">
                {c.label}
              </button>
            ))}
          </div>
          {feedback && <p className="text-xs font-bold text-rose-700 bg-rose-50 p-2.5 rounded-xl">{feedback}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between text-xs font-extrabold bg-purple-50 border border-purple-200 text-purple-900 px-3 py-2 rounded-2xl">
        <span>🍕 Avg Error: ₹{avgError}</span>
        <span className={isGoodFit ? 'text-emerald-600' : 'text-amber-700'}>{isGoodFit ? '✅ Great Fit! (≤ ₹25)' : 'Goal: Under ₹25'}</span>
      </div>
      <div className="bg-white border-4 border-purple-200 rounded-3xl p-3 shadow-md">
        <div className="relative h-52 w-full bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {[25, 50, 75].map((g) => <line key={g} x1="10" y1={g} x2="95" y2={g} stroke="#e2e8f0" strokeWidth="0.6" />)}
            <line x1="10" y1="8" x2="10" y2="92" stroke="#94a3b8" strokeWidth="1" />
            <line x1="10" y1="92" x2="95" y2="92" stroke="#94a3b8" strokeWidth="1" />
            <line x1={mapX(5)} y1={mapY(intercept + slope * 5)} x2={mapX(16)} y2={mapY(intercept + slope * 16)} stroke={isGoodFit ? '#10b981' : '#7c3aed'} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx={mapX(16)} cy={mapY(predicted16)} r="3.5" fill="#f59e0b" stroke="#fff" strokeWidth="1" />
            {data.points.map((pt) => <circle key={pt.size} cx={mapX(pt.size)} cy={mapY(pt.price)} r="3.2" fill="#ef4444" stroke="#fff" strokeWidth="1" />)}
          </svg>
          <span className="absolute top-1.5 left-3 text-[10px] font-bold text-slate-500">Price (₹) ↑</span>
          <span className="absolute bottom-1 right-3 text-[10px] font-bold text-slate-500">Pizza Size (inches) →</span>
          <span className="absolute top-1.5 right-3 text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">16" Predict: ₹{predicted16}</span>
        </div>
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1"><span>🏷️ Base Price (Start)</span><span>₹{intercept}</span></div>
            <input type="range" min="0" max="240" step="10" value={intercept} onChange={(e) => setIntercept(Number(e.target.value))} className="w-full accent-purple-600 h-2.5" />
          </div>
          <div>
            <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1"><span>📐 Price per Inch (Slope)</span><span>+₹{slope}/inch</span></div>
            <input type="range" min="5" max="55" step="5" value={slope} onChange={(e) => setSlope(Number(e.target.value))} className="w-full accent-purple-600 h-2.5" />
          </div>
        </div>
      </div>
      {feedback && <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900">{feedback}</div>}
      <button type="button" onClick={() => { if (isGoodFit) { soundEngine.correct(muted); setMood('dance'); setFeedback(null); setPhase('predict'); } else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback(`Average error is ₹${avgError}! Bring it under ₹25 so the line hugs the pizza dots.`); onWrong(); } }} className={`w-full py-4 rounded-2xl font-black text-base shadow-md transition ${isGoodFit ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700' : 'bg-purple-600 hover:bg-purple-700 text-white border-b-4 border-purple-800'}`}>
        {isGoodFit ? 'Use This Line to Predict! 🍕' : 'Check My Line Fit'}
      </button>
    </div>
  );
}

function DecisionTreeGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [step, setStep] = useState(0);
  const [mood, setMood] = useState('thinking');
  const [feedback, setFeedback] = useState(null);
  const [mysteryGuess, setMysteryGuess] = useState(false);

  const pickOption = (opt) => {
    if (opt.good) { soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: opt.feedback }); }
    else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: opt.feedback }); onWrong(); }
  };

  return (
    <div className="space-y-4">
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-3xl p-3.5 text-center space-y-2">
        <div className="text-[11px] font-black text-emerald-800 uppercase">Your Decision Tree</div>
        <div className="inline-block px-3 py-1.5 rounded-xl bg-white border-2 border-emerald-400 text-xs font-extrabold text-slate-900 shadow-sm">{step >= 1 ? '🌳 Has feathers?' : '❓ Pick Root Question'}</div>
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div className="bg-white/90 rounded-2xl p-2 border border-emerald-200">
            <div className="text-[10px] font-black text-emerald-700">YES →</div>
            <div className="text-xs font-bold text-slate-800">{step >= 2 ? 'Can it fly?' : step === 1 ? '🦅 🐧' : '…'}</div>
            {step >= 2 && <div className="text-[11px] font-black mt-1">Yes: 🦅 | No: 🐧</div>}
          </div>
          <div className="bg-white/90 rounded-2xl p-2 border border-emerald-200">
            <div className="text-[10px] font-black text-rose-600">NO →</div>
            <div className="text-xs font-bold text-slate-800">{step >= 3 ? 'Lives in ocean?' : step >= 1 ? '🐬 🐘' : '…'}</div>
            {step >= 3 && <div className="text-[11px] font-black mt-1">Yes: 🐬 | No: 🐘</div>}
          </div>
        </div>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={90} /></div>
      {step < 3 ? (
        <div className="bg-white border-4 border-purple-200 rounded-3xl p-4 shadow-md space-y-3">
          <h3 className="text-sm font-black text-slate-900">
            {step === 0 ? 'Step 1: Pick the TOP question to split 🦅 🐧 🐬 🐘:' : step === 1 ? 'Step 2: For YES (🦅 & 🐧), pick the split question:' : 'Step 3: For NO (🐬 & 🐘), pick the split question:'}
          </h3>
          <div className="space-y-2">
            {(step === 0 ? data.rootOptions : step === 1 ? data.yesBranchOptions : data.noBranchOptions).map((opt) => (
              <button key={opt.id} type="button" disabled={Boolean(feedback?.ok)} onClick={() => pickOption(opt)} className="w-full text-left p-3.5 rounded-2xl bg-slate-50 hover:bg-purple-50 border-2 border-slate-200 hover:border-purple-400 font-bold text-sm text-slate-900">🌳 {opt.label}</button>
            ))}
          </div>
          {feedback && (
            <div className={`p-3 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'}`}>
              <p className="text-xs font-bold">{feedback.text}</p>
              {feedback.ok && <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); setStep((s) => s + 1); }} className="mt-2.5 w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs">Continue →</button>}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border-4 border-amber-300 rounded-3xl p-5 text-center shadow-md space-y-3">
          <h3 className="text-base font-black text-slate-900">🧪 Test Your Tree on a Mystery Animal!</h3>
          <p className="text-xs font-bold text-slate-600">Clues: Has feathers = <strong>YES</strong> → Can fly = <strong>NO</strong></p>
          {!mysteryGuess ? (
            <button type="button" onClick={() => { soundEngine.correct(muted); setMysteryGuess(true); setMood('dance'); }} className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow-md">🤖 Run Bolt’s Decision Tree!</button>
          ) : (
            <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 space-y-2">
              <div className="text-4xl">🐧</div>
              <p className="text-base font-black text-emerald-900">Bolt followed your branches: “It’s a PENGUIN!”</p>
              <button type="button" onClick={onComplete} className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm">Awesome! Go to Quiz →</button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function NeuralBulbGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [weights, setWeights] = useState([1, 1, 2]);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');

  const results = data.scenarios.map((sc) => {
    const sum = sc.inputs[0] * weights[0] + sc.inputs[1] * weights[1] + sc.inputs[2] * weights[2];
    const isOn = sum >= data.threshold;
    return { sum, isOn, pass: isOn === sc.wantOn };
  });
  const allPass = results.every((r) => r.pass);

  const adjustWeight = (idx, delta) => {
    soundEngine.click(muted);
    setFeedback(null);
    setWeights((prev) => prev.map((w, i) => (i === idx ? Math.max(-3, Math.min(4, w + delta)) : w)));
  };

  return (
    <div className="space-y-3.5">
      <div className="bg-purple-50 border border-purple-200 rounded-2xl p-3 text-xs font-bold text-purple-900 flex items-center gap-3">
        <BoltSVG mood={allPass ? 'dance' : mood} upgrades={boltUpgrades} size={58} />
        <span>💡 Bulb turns ON when Weighted Sum ≥ <strong>{data.threshold}</strong>. Tune the 3 weight knobs so all 3 tests pass!</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {data.scenarios.map((sc, i) => {
          const r = results[i];
          return (
            <div key={sc.name} className={`rounded-2xl p-2.5 text-center border-2 transition ${r.pass ? 'bg-emerald-50 border-emerald-400' : 'bg-white border-slate-200'}`}>
              <div className="text-xl">{sc.emoji}</div>
              <div className="text-[10px] font-extrabold text-slate-700 leading-tight mt-0.5">{sc.name}</div>
              <div className={`text-lg mt-1 ${r.isOn ? '' : 'opacity-30'}`}>💡</div>
              <div className="text-[10px] font-black text-slate-600">Sum: {r.sum} ({r.isOn ? 'ON' : 'OFF'})</div>
              <div className={`text-[10px] font-black mt-0.5 ${r.pass ? 'text-emerald-700' : 'text-rose-600'}`}>Want: {sc.wantOn ? 'ON' : 'OFF'} {r.pass ? '✅' : '❌'}</div>
            </div>
          );
        })}
      </div>
      <div className="bg-white border-4 border-purple-200 rounded-3xl p-4 shadow-md space-y-3">
        {data.inputLabels.map((inp, idx) => (
          <div key={inp.name} className="flex items-center justify-between gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-200">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-2xl">{inp.emoji}</span>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-slate-900 truncate">{inp.name}</div>
                <div className="text-[10px] font-bold text-purple-600">Weight Knob</div>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button type="button" onClick={() => adjustWeight(idx, -1)} aria-label={`Decrease ${inp.name} weight`} className="w-9 h-9 rounded-xl bg-white border-2 border-purple-300 font-black text-lg text-purple-900 active:scale-95">−</button>
              <span className="w-8 text-center font-black text-base text-slate-900">{weights[idx] > 0 ? `+${weights[idx]}` : weights[idx]}</span>
              <button type="button" onClick={() => adjustWeight(idx, 1)} aria-label={`Increase ${inp.name} weight`} className="w-9 h-9 rounded-xl bg-purple-600 border-2 border-purple-700 font-black text-lg text-white active:scale-95">+</button>
            </div>
          </div>
        ))}
      </div>
      {feedback && <div className="p-3 rounded-2xl bg-amber-50 border border-amber-300 text-xs font-bold text-amber-950">{feedback}</div>}
      <button type="button" onClick={() => { if (allPass) { soundEngine.correct(muted); setMood('dance'); onComplete(); } else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback('Hint: Give Dark & Person positive weights (+2 or +3), and Bright Sunlight a negative weight (-2)!'); onWrong(); } }} className={`w-full py-4 rounded-2xl font-black text-base shadow-md transition ${allPass ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-b-4 border-emerald-700' : 'bg-purple-600 hover:bg-purple-700 text-white border-b-4 border-purple-800'}`}>
        {allPass ? 'All 3 Scenarios Pass! Go to Quiz 💡' : 'Test My Neural Network'}
      </button>
    </div>
  );
}

function OverfittingLabGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [mood, setMood] = useState('thinking');
  const currentCase = data.cases[caseIdx];

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-extrabold text-purple-900 bg-purple-50 px-3 py-2 rounded-2xl">
        <span>📝 {currentCase.title}</span><span>{caseIdx + 1} / {data.cases.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={96} /></div>
      <div className="bg-white border-4 border-purple-200 rounded-3xl p-4 shadow-md space-y-3">
        <p className="text-sm font-extrabold text-slate-900">{currentCase.prompt}</p>
        <div className="space-y-2">
          {currentCase.modes.map((m) => (
            <button key={m.id} type="button" onClick={() => { setSelected(m); if (m.isBest) { soundEngine.correct(muted); setMood('dance'); } else { soundEngine.wrong(muted); setMood('dizzy'); onWrong(); } }} className={`w-full text-left p-3.5 rounded-2xl border-2 font-bold text-xs transition ${selected?.id === m.id ? (m.isBest ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-rose-50 border-rose-400 text-rose-950') : 'bg-slate-50 hover:bg-purple-50 border-slate-200 text-slate-800'}`}>
              {m.label}
            </button>
          ))}
        </div>
      </div>
      {selected && (
        <div className={`p-4 rounded-2xl border-2 space-y-2.5 ${selected.isBest ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300'}`}>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white rounded-xl p-2 border"><div className="text-[10px] font-bold text-slate-500 uppercase">Practice Score</div><div className="text-lg font-black text-slate-900">{selected.trainScore}%</div></div>
            <div className="bg-white rounded-xl p-2 border"><div className="text-[10px] font-bold text-slate-500 uppercase">NEW Exam Score</div><div className={`text-lg font-black ${selected.testScore >= 85 ? 'text-emerald-600' : 'text-rose-600'}`}>{selected.testScore}%</div></div>
          </div>
          <p className="text-xs font-bold text-slate-900">🤖 Bolt: “{selected.boltSays}”</p>
          {selected.isBest && <button type="button" onClick={() => { soundEngine.click(muted); setSelected(null); setMood('thinking'); if (caseIdx + 1 >= data.cases.length) onComplete(); else setCaseIdx((i) => i + 1); }} className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm">{caseIdx + 1 >= data.cases.length ? 'Go to Quiz! →' : 'Next Case →'}</button>}
        </div>
      )}
    </div>
  );
}

function BossProGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [dataChoice, setDataChoice] = useState('messy');
  const [modelDepth, setModelDepth] = useState('overfit');
  const [epochs, setEpochs] = useState('too_few');
  const [result, setResult] = useState(null);
  const [mood, setMood] = useState('excited');

  const runTraining = () => {
    soundEngine.click(muted);
    let trainAcc = 70, testAcc = 55, tip = '';
    if (dataChoice === 'messy') { trainAcc = 68; testAcc = 52; tip = 'Garbage In, Garbage Out! Switch to Clean & Varied Weather Data first!'; }
    else if (modelDepth === 'simple' || epochs === 'too_few') { trainAcc = 64; testAcc = 62; tip = 'Underfitting! Pick Balanced Model + 20 Rounds!'; }
    else if (modelDepth === 'overfit' || epochs === 'too_many') { trainAcc = 99; testAcc = 69; tip = 'Overfitting Alert! 99% on practice but only 69% on unseen days! Pick Balanced + 20 Rounds!'; }
    else { trainAcc = 92; testAcc = 91; tip = 'VICTORY! 91% Test Accuracy beats the 85% target! The cricket finals are saved! 🏏🚀'; }
    const won = testAcc >= data.targetAccuracy;
    setResult({ trainAcc, testAcc, tip, won });
    if (won) { soundEngine.correct(muted); setMood('dance'); }
    else { soundEngine.wrong(muted); setMood('dizzy'); onWrong(); }
  };

  return (
    <div className="space-y-3.5">
      <div className="bg-purple-900 text-white rounded-2xl p-3 flex items-center justify-between">
        <span className="text-xs font-extrabold">🏆 Target Test Accuracy</span>
        <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 font-black text-xs">Beat {data.targetAccuracy}%</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={94} /></div>
      <div className="bg-white border-4 border-purple-300 rounded-3xl p-4 shadow-md space-y-3.5">
        <div>
          <label className="block text-xs font-black text-slate-800 mb-1.5">1. Weather Dataset</label>
          <div className="grid grid-cols-2 gap-2">
            {[{ id: 'messy', label: '🗑️ Messy & Blurry' }, { id: 'clean', label: '🥗 Clean & Varied' }].map((o) => (
              <button key={o.id} type="button" onClick={() => { setDataChoice(o.id); setResult(null); }} className={`py-2.5 px-2 rounded-xl border-2 text-xs font-extrabold ${dataChoice === o.id ? 'bg-purple-100 border-purple-500 text-purple-950' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>{o.label}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-black text-slate-800 mb-1.5">2. Model Complexity</label>
          <div className="grid grid-cols-3 gap-1.5">
            {[{ id: 'simple', label: '😴 Too Simple' }, { id: 'balanced', label: '⚖️ Balanced' }, { id: 'overfit', label: '📋 Memorizer' }].map((o) => (
              <button key={o.id} type="button" onClick={() => { setModelDepth(o.id); setResult(null); }} className={`py-2.5 px-1.5 rounded-xl border-2 text-[11px] font-extrabold ${modelDepth === o.id ? 'bg-purple-100 border-purple-500 text-purple-950' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>{o.label}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-black text-slate-800 mb-1.5">3. Training Rounds</label>
          <div className="grid grid-cols-3 gap-1.5">
            {[{ id: 'too_few', label: '1 Round' }, { id: 'just_right', label: '20 Rounds' }, { id: 'too_many', label: '9,999 Rounds' }].map((o) => (
              <button key={o.id} type="button" onClick={() => { setEpochs(o.id); setResult(null); }} className={`py-2.5 px-1.5 rounded-xl border-2 text-[11px] font-extrabold ${epochs === o.id ? 'bg-purple-100 border-purple-500 text-purple-950' : 'bg-slate-50 border-slate-200 text-slate-600'}`}>{o.label}</button>
            ))}
          </div>
        </div>
        <button type="button" onClick={runTraining} className="w-full py-3.5 rounded-2xl bg-purple-600 hover:bg-purple-700 text-white font-black text-sm shadow-md border-b-4 border-purple-800">🚀 Train & Test Model!</button>
      </div>
      {result && (
        <div className={`p-4 rounded-2xl border-2 space-y-2.5 ${result.won ? 'bg-emerald-50 border-emerald-400' : 'bg-rose-50 border-rose-300'}`}>
          <div className="grid grid-cols-2 gap-2 text-center">
            <div className="bg-white rounded-xl p-2 border"><div className="text-[10px] font-bold text-slate-500">Training Acc</div><div className="text-lg font-black text-slate-900">{result.trainAcc}%</div></div>
            <div className="bg-white rounded-xl p-2 border"><div className="text-[10px] font-bold text-slate-500">Unseen Test Acc</div><div className={`text-lg font-black ${result.won ? 'text-emerald-600' : 'text-rose-600'}`}>{result.testAcc}%</div></div>
          </div>
          <p className="text-xs font-bold text-slate-900">{result.tip}</p>
          {result.won && <button type="button" onClick={onComplete} className="w-full py-3 rounded-xl bg-slate-900 text-white font-black text-sm">Final Pro Boss Quiz! 🏆 →</button>}
        </div>
      )}
    </div>
  );
}

/* ---------------- LEVEL 3 (ULTRA — DARK SPACE THEME) MINI-GAMES ---------------- */

// Ultra Game 1: LLMs & Tokens (Slice words + Predict Next Word)
function LLMTokensGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [phase, setPhase] = useState('slice'); // 'slice' | 'predict'
  const [sliced, setSliced] = useState({});
  const [predIdx, setPredIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('excited');

  const allSliced = data.sliceWords.every((w) => sliced[w.word]);
  const round = data.predictRounds[predIdx];

  if (phase === 'slice') {
    return (
      <div className="space-y-4">
        <div className="bg-indigo-950 border border-cyan-500/40 rounded-2xl p-3 text-xs font-bold text-cyan-200">
          🧩 Phase 1: Tap each word to slice it into LLM Tokens!
        </div>
        <div className="flex justify-center"><BoltSVG mood={allSliced ? 'dance' : 'thinking'} upgrades={boltUpgrades} size={96} /></div>
        <div className="space-y-2.5">
          {data.sliceWords.map((item) => {
            const isDone = Boolean(sliced[item.word]);
            return (
              <button
                key={item.word}
                type="button"
                onClick={() => { soundEngine.correct(muted); setSliced((p) => ({ ...p, [item.word]: true })); }}
                className={`w-full p-4 rounded-2xl border-2 text-left transition ${isDone ? 'bg-slate-900 border-cyan-400' : 'bg-slate-900/80 border-indigo-700 hover:border-cyan-400'}`}
              >
                {!isDone ? (
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-white">“{item.word}”</span>
                    <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300">✂️ Tap to Slice</span>
                  </div>
                ) : (
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-cyan-300">Sliced into {item.pieces.length} tokens:</div>
                    <div className="flex flex-wrap gap-2">
                      {item.pieces.map((pc, i) => (
                        <span key={i} className="px-3 py-1 rounded-xl bg-cyan-500/20 border border-cyan-400 text-white font-black text-sm">
                          {pc} <span className="text-[10px] text-cyan-300 font-mono">#{item.ids[i]}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          disabled={!allSliced}
          onClick={() => { soundEngine.click(muted); setPhase('predict'); }}
          className={`w-full py-4 rounded-2xl font-black text-base transition ${allSliced ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
        >
          {allSliced ? 'Phase 2: Predict the Next Word! 🔮' : 'Slice all 3 words first'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-bold text-cyan-200 bg-indigo-950 border border-cyan-500/40 px-3 py-2 rounded-2xl">
        <span>🔮 Phase 2: Pick the most likely next token!</span>
        <span>{predIdx + 1} / {data.predictRounds.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={94} /></div>
      <div className="bg-slate-900 border-2 border-indigo-600 rounded-3xl p-5 text-center space-y-4">
        <p className="text-lg font-black text-white">“{round.sentence}”</p>
        <div className="space-y-2.5">
          {round.options.map((opt) => (
            <button
              key={opt.word}
              type="button"
              disabled={Boolean(feedback)}
              onClick={() => {
                if (opt.ok) { soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: `Bingo! "${opt.word}" had the highest probability (${opt.prob}%)!` }); }
                else { soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: `Haha! "${opt.word}" only had a ${opt.prob}% chance—try the most natural word next time!` }); onWrong(); }
              }}
              className="w-full p-3.5 rounded-2xl bg-slate-800 hover:bg-indigo-900 border-2 border-indigo-700 hover:border-cyan-400 text-left flex items-center justify-between text-white font-extrabold text-sm"
            >
              <span>{opt.word}</span>
              {feedback && <span className="text-xs font-mono text-cyan-300">{opt.prob}%</span>}
            </button>
          ))}
        </div>
      </div>
      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (predIdx + 1 >= data.predictRounds.length) onComplete(); else setPredIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm">
            {predIdx + 1 >= data.predictRounds.length ? 'Go to Quiz! →' : 'Next Sentence →'}
          </button>
        </div>
      )}
    </div>
  );
}

// Ultra Game 2: Prompt Builder (Role + Task + Context + Format)
function PromptBuilderGame({ data, onComplete, muted, boltUpgrades }) {
  const [active, setActive] = useState({ role: false, task: false, context: false, format: false });
  const score = Object.values(active).filter(Boolean).length * 25;
  const allOn = score === 100;

  const sampleOutput = useMemo(() => {
    if (score === 0) return '“Space is very big and contains stars, planets, dust, and gravitational equations…” (Way too vague!)';
    if (score === 25) return '“A solar eclipse occurs during syzygy when lunar umbral shadows intersect terrestrial longitudes…” (Too technical!)';
    if (score === 50) return '“A solar eclipse happens when the Moon moves between Earth and the Sun and blocks the sunlight.” (Better, but plain!)';
    if (score === 75) return '“Hey cricket fan! Imagine the Moon is a fielder stepping right in front of the bright stadium floodlight (the Sun) so it casts a shadow on the pitch (Earth)!” (Getting awesome!)';
    return '☀️ 1. The Sun is the bright stadium floodlight.\n🏏 2. The Moon steps right between Earth and the Sun like a super fielder!\n🌑 3. That blocks the light for a few minutes and creates a cool shadow on Earth!';
  }, [score]);

  const toggleBlock = (key) => {
    soundEngine.correct(muted);
    setActive((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-3.5">
      <div className="bg-indigo-950 border border-fuchsia-500/40 rounded-2xl p-3">
        <div className="flex justify-between text-xs font-extrabold text-fuchsia-200 mb-1">
          <span>🪄 Prompt Power Meter</span><span>{score}%</span>
        </div>
        <div className="h-3 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-cyan-400 to-fuchsia-400 transition-all duration-300 rounded-full" style={{ width: `${Math.max(8, score)}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {data.blocks.map((b) => {
          const on = active[b.key];
          return (
            <button
              key={b.key}
              type="button"
              onClick={() => toggleBlock(b.key)}
              className={`p-3 rounded-2xl border-2 text-left transition active:scale-95 ${on ? 'bg-fuchsia-950/90 border-fuchsia-400 text-white shadow-md' : 'bg-slate-900 border-indigo-800 text-indigo-200 hover:border-cyan-400'}`}
            >
              <div className="flex items-center justify-between text-xs font-black">
                <span>{b.label}</span>
                <span>{on ? '✅' : '➕'}</span>
              </div>
              <p className="text-[11px] mt-1 leading-snug opacity-90">{on ? b.strong : b.weak}</p>
            </button>
          );
        })}
      </div>

      <div className="bg-slate-900 border-2 border-cyan-500/50 rounded-3xl p-4 space-y-2">
        <div className="flex items-center gap-2">
          <BoltSVG mood={allOn ? 'dance' : 'thinking'} upgrades={boltUpgrades} size={56} />
          <div className="text-xs font-black text-cyan-300 uppercase">Live Sample AI Output</div>
        </div>
        <pre className="whitespace-pre-wrap font-sans text-xs font-semibold text-slate-100 bg-slate-950 p-3 rounded-2xl border border-indigo-800 leading-relaxed">
          {sampleOutput}
        </pre>
      </div>

      <button
        type="button"
        disabled={!allOn}
        onClick={() => { soundEngine.correct(muted); onComplete(); }}
        className={`w-full py-4 rounded-2xl font-black text-base transition ${allOn ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
      >
        {allOn ? '100% Super Prompt! Go to Quiz 🪄' : 'Snap in all 4 Prompt Blocks above!'}
      </button>
    </div>
  );
}

// Ultra Game 3: Embeddings Space Map
function EmbeddingsMapGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [placed, setPlaced] = useState({ fruit: [], cricket: [], tech: [] });
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');
  const current = data.items[idx];

  const handlePlace = (clusterId) => {
    if (feedback || !current) return;
    if (clusterId === current.cluster) {
      soundEngine.correct(muted);
      setMood('dance');
      setPlaced((p) => ({ ...p, [clusterId]: [...p[clusterId], `${current.emoji} ${current.word}`] }));
      setFeedback({ ok: true, text: current.why });
    } else {
      soundEngine.wrong(muted);
      setMood('dizzy');
      setFeedback({ ok: false, text: `Too far in meaning space! Look at the neighbor words—where does "${current.word}" belong?` });
      onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-bold text-cyan-200 bg-indigo-950 border border-cyan-500/40 px-3 py-2 rounded-2xl">
        <span>🌌 Tap the matching Space Planet for each word!</span>
        <span>{idx + 1} / {data.items.length}</span>
      </div>

      <div className="bg-slate-900 border-2 border-fuchsia-500/60 rounded-3xl p-4 text-center flex items-center justify-center gap-4">
        <BoltSVG mood={mood} upgrades={boltUpgrades} size={74} />
        <div className="text-left">
          <div className="text-[11px] font-bold text-fuchsia-300 uppercase">Place this Word:</div>
          <div className="text-2xl font-black text-white">{current.emoji} {current.word}</div>
        </div>
      </div>

      <div className="space-y-2.5">
        {data.clusters.map((c) => (
          <button
            key={c.id}
            type="button"
            disabled={Boolean(feedback?.ok)}
            onClick={() => handlePlace(c.id)}
            className="w-full p-4 rounded-2xl bg-slate-900 hover:bg-indigo-950 border-2 border-indigo-700 hover:border-cyan-400 text-left transition active:scale-98"
          >
            <div className="text-sm font-black text-white">{c.title}</div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {[...c.words, ...placed[c.id]].map((w) => (
                <span key={w} className="px-2.5 py-0.5 rounded-full bg-indigo-900 text-cyan-200 text-xs font-bold border border-indigo-700">{w}</span>
              ))}
            </div>
          </button>
        ))}
      </div>

      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          {feedback.ok && (
            <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.items.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm">
              {idx + 1 >= data.items.length ? 'Go to Quiz! →' : 'Next Word →'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Ultra Game 4: RAG Library
function RAGLibraryGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');
  const q = data.questions[idx];

  const handleBook = (book) => {
    if (feedback?.ok) return;
    if (book.id === q.rightBook) {
      soundEngine.correct(muted);
      setMood('dance');
      setFeedback({ ok: true, text: `📚 Retrieved from "${book.title}": "${book.snippet}" — Zero hallucinations!` });
    } else {
      soundEngine.wrong(muted);
      setMood('dizzy');
      setFeedback({ ok: false, text: `Wrong book! ${q.fakeGuess}` });
      onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-bold text-cyan-200 bg-indigo-950 border border-cyan-500/40 px-3 py-2 rounded-2xl">
        <span>📚 Fetch the right book BEFORE Bolt answers!</span>
        <span>{idx + 1} / {data.questions.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={94} /></div>
      <div className="bg-slate-900 border-2 border-indigo-600 rounded-3xl p-4 text-center">
        <p className="text-base font-black text-white">{q.q}</p>
      </div>
      <div className="space-y-2.5">
        {data.books.map((b) => (
          <button key={b.id} type="button" onClick={() => handleBook(b)} className="w-full p-4 rounded-2xl bg-slate-900 hover:bg-indigo-950 border-2 border-indigo-700 hover:border-cyan-400 flex items-center gap-3 text-left transition">
            <span className="text-3xl">{b.icon}</span>
            <div>
              <div className="text-sm font-black text-white">{b.title}</div>
              <div className="text-xs text-indigo-300">Tap to fetch this reference doc</div>
            </div>
          </button>
        ))}
      </div>
      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          {feedback.ok && (
            <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.questions.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm">
              {idx + 1 >= data.questions.length ? 'Go to Quiz! →' : 'Next Question →'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

// Ultra Game 5: AI Agents Tool Sequencer
function AIAgentGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [plan, setPlan] = useState([]);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');

  const addTool = (id) => {
    if (plan.includes(id)) return;
    soundEngine.click(muted);
    setFeedback(null);
    setPlan((p) => [...p, id]);
  };

  const runAgent = () => {
    const isRight = plan.length === 3 && plan.every((id, i) => id === data.correctOrder[i]);
    if (isRight) {
      soundEngine.correct(muted);
      setMood('dance');
      setFeedback({ ok: true, text: '🤖 Agent Success! Step 1: Found pizza price (₹300) → Step 2: Calculated 4 pizzas = ₹1,200 → Step 3: Emailed budget to teacher!' });
    } else {
      soundEngine.wrong(muted);
      setMood('dizzy');
      setFeedback({ ok: false, text: 'Oops! Wrong order! Hint: First Search prices, THEN Calculate the total, and LAST Email the teacher!' });
      onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="bg-indigo-950 border border-cyan-500/40 rounded-2xl p-3.5 text-xs font-bold text-cyan-100">
        🎯 Goal: {data.goal}
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={92} /></div>

      {/* Selected Plan Slots */}
      <div className="bg-slate-900 border-2 border-indigo-700 rounded-2xl p-3 space-y-2">
        <div className="flex items-center justify-between text-xs font-extrabold text-indigo-300">
          <span>Bolt’s Action Plan (Tap tools in order)</span>
          {plan.length > 0 && (
            <button type="button" onClick={() => { setPlan([]); setFeedback(null); }} className="text-rose-400 underline">Clear</button>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((slot) => {
            const t = data.tools.find((x) => x.id === plan[slot]);
            return (
              <div key={slot} className={`p-2.5 rounded-xl border-2 text-center ${t ? 'bg-indigo-900 border-cyan-400 text-white' : 'bg-slate-950 border-dashed border-indigo-800 text-slate-500'}`}>
                <div className="text-[10px] font-black">Step {slot + 1}</div>
                <div className="text-xl mt-0.5">{t ? t.icon : '❓'}</div>
                <div className="text-[10px] font-bold truncate">{t ? t.name : 'Empty'}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Available Tool Cards */}
      <div className="space-y-2">
        {data.tools.map((t) => {
          const used = plan.includes(t.id);
          return (
            <button key={t.id} type="button" disabled={used} onClick={() => addTool(t.id)} className={`w-full p-3.5 rounded-2xl border-2 flex items-center gap-3 text-left transition ${used ? 'bg-slate-900/40 border-slate-800 opacity-40' : 'bg-slate-900 hover:bg-indigo-950 border-indigo-700 hover:border-cyan-400'}`}>
              <span className="text-2xl">{t.icon}</span>
              <div>
                <div className="text-sm font-black text-white">{t.name}</div>
                <div className="text-xs text-indigo-300">{t.desc}</div>
              </div>
            </button>
          );
        })}
      </div>

      {feedback && (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          {feedback.ok && <button type="button" onClick={onComplete} className="mt-3 w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm">Go to Quiz! →</button>}
        </div>
      )}

      {!feedback?.ok && (
        <button type="button" disabled={plan.length < 3} onClick={runAgent} className={`w-full py-4 rounded-2xl font-black text-base transition ${plan.length === 3 ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
          🤖 Run Bolt Agent! ({plan.length}/3 Steps)
        </button>
      )}
    </div>
  );
}

// Ultra Game 6: Bias & Ethics Judge
function EthicsJudgeGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [mood, setMood] = useState('thinking');
  const c = data.cases[idx];

  const judge = (pickedFair) => {
    if (feedback) return;
    if (pickedFair === c.isFair) {
      soundEngine.correct(muted); setMood('dance'); setFeedback({ ok: true, text: `Spot on! ${c.explain}` });
    } else {
      soundEngine.wrong(muted); setMood('dizzy'); setFeedback({ ok: false, text: `Careful! ${c.explain}` }); onWrong();
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between text-xs font-bold text-cyan-200 bg-indigo-950 border border-cyan-500/40 px-3 py-2 rounded-2xl">
        <span>⚖️ Ethics Court: Judge this AI situation!</span>
        <span>{idx + 1} / {data.cases.length}</span>
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={96} /></div>
      <div className="bg-slate-900 border-2 border-indigo-600 rounded-3xl p-5 text-center space-y-2">
        <div className="text-5xl">{c.emoji}</div>
        <p className="text-base font-extrabold text-white leading-snug">{c.scenario}</p>
      </div>
      {!feedback ? (
        <div className="grid grid-cols-2 gap-3">
          <button type="button" onClick={() => judge(false)} className="py-4 px-3 rounded-2xl bg-rose-950 hover:bg-rose-900 border-2 border-rose-500 text-rose-100 font-black text-sm">⚖️ Biased / Unsafe</button>
          <button type="button" onClick={() => judge(true)} className="py-4 px-3 rounded-2xl bg-emerald-950 hover:bg-emerald-900 border-2 border-emerald-400 text-emerald-100 font-black text-sm">✅ Fair & Helpful</button>
        </div>
      ) : (
        <div className={`p-4 rounded-2xl border-2 ${feedback.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{feedback.text}</p>
          <button type="button" onClick={() => { soundEngine.click(muted); setFeedback(null); setMood('thinking'); if (idx + 1 >= data.cases.length) onComplete(); else setIdx((i) => i + 1); }} className="mt-3 w-full py-3 rounded-xl bg-cyan-400 text-slate-950 font-black text-sm">
            {idx + 1 >= data.cases.length ? 'Go to Quiz! →' : 'Next Case →'}
          </button>
        </div>
      )}
    </div>
  );
}

// Ultra Game 7: Final Boss — Village AI Helper Designer
function BossUltraGame({ data, onComplete, onWrong, muted, boltUpgrades }) {
  const [picks, setPicks] = useState({ rag: null, agent: null, prompt: null, ethics: null });
  const [result, setResult] = useState(null);
  const [mood, setMood] = useState('excited');

  const allPicked = Object.values(picks).every(Boolean);

  const launchHelper = () => {
    const firstBad = data.slots.find((s) => {
      const chosen = s.options.find((o) => o.id === picks[s.id]);
      return !chosen?.ok;
    });
    if (!firstBad) {
      soundEngine.win(muted);
      setMood('dance');
      setResult({
        ok: true,
        text: '🌾 VILLAGE SAVED! Your AI Helper read the Local Crop Handbook, checked the Weather Forecast, texted farmers in simple local language, and saved 40% water with farmer approval! 🚀',
      });
    } else {
      soundEngine.wrong(muted);
      setMood('dizzy');
      const badOpt = firstBad.options.find((o) => o.id === picks[firstBad.id]);
      setResult({ ok: false, text: badOpt.tip });
      onWrong();
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="bg-indigo-950 border border-amber-400/50 rounded-2xl p-3 text-xs font-extrabold text-amber-200">
        🌾 Design a Safe Smart-Farming Village AI Helper across all 4 Ultra pillars!
      </div>
      <div className="flex justify-center"><BoltSVG mood={mood} upgrades={boltUpgrades} size={90} /></div>
      <div className="space-y-3">
        {data.slots.map((slot) => (
          <div key={slot.id} className="bg-slate-900 border border-indigo-700 rounded-2xl p-3 space-y-2">
            <div className="text-xs font-black text-cyan-300">{slot.title}</div>
            <div className="grid grid-cols-1 gap-1.5">
              {slot.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => { soundEngine.click(muted); setPicks((p) => ({ ...p, [slot.id]: opt.id })); setResult(null); }}
                  className={`p-3 rounded-xl border-2 text-left text-xs font-extrabold transition ${picks[slot.id] === opt.id ? 'bg-indigo-900 border-cyan-400 text-white' : 'bg-slate-950 border-indigo-900 text-indigo-200 hover:border-indigo-600'}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {result && (
        <div className={`p-4 rounded-2xl border-2 ${result.ok ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-rose-950 border-rose-400 text-rose-100'}`}>
          <p className="font-bold text-sm">{result.text}</p>
          {result.ok && <button type="button" onClick={onComplete} className="mt-3 w-full py-3 rounded-xl bg-amber-400 text-slate-950 font-black text-sm">Final Galaxy Quiz! 🏆 →</button>}
        </div>
      )}

      {!result?.ok && (
        <button type="button" disabled={!allPicked} onClick={launchHelper} className={`w-full py-4 rounded-2xl font-black text-base transition ${allPicked ? 'bg-gradient-to-r from-cyan-400 to-fuchsia-400 text-slate-950 shadow-lg' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}>
          🚀 Launch Village AI Helper!
        </button>
      )}
    </div>
  );
}

/* ============================================================================
   CERTIFICATE MODAL (Supports Level 1 Beginner, Level 2 Pro, Level 3 Ultra)
   ============================================================================ */

function CertificateModal({ level = 'beginner', playerName, stars, maxStars = 18, onClose }) {
  const [copied, setCopied] = useState(false);
  const displayName = playerName.trim() || 'AI Quest Trainee';
  const dateStr = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  const isUltra = level === 'ultra';
  const isPro = level === 'pro';
  const title = isUltra ? 'Genius Galaxy Grandmaster!' : isPro ? 'Brain Builder Island Champion!' : 'Baby Bot Island Hero!';
  const subtitle = isUltra
    ? 'For mastering LLMs & Tokens, Prompting, Embeddings, RAG, AI Agents, Bias & Ethics, and designing a safe Village AI Helper!'
    : isPro
    ? 'For mastering Classification, Regression, Decision Trees, Neural Networks, Overfitting, and beating the Accuracy Arena!'
    : 'For teaching Bolt what AI is, feeding clean data, training fruit vision, spotting patterns, and staying safe with AI!';
  const certUpgrades = isUltra
    ? ALL_PLAYABLE_MISSIONS.map((m) => m.upgradeKey)
    : isPro
    ? [...BEGINNER_MISSIONS, ...PRO_MISSIONS].map((m) => m.upgradeKey)
    : BEGINNER_MISSIONS.map((m) => m.upgradeKey);

  const handleCopy = () => {
    const text = `🏆 AI QUEST CERTIFICATE 🏆\nAwarded to: ${displayName}\nTitle: ${title} (${stars}/${maxStars} Stars)\nDate: ${dateStr}`;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`rounded-3xl max-w-md w-full p-5 shadow-2xl border-4 relative overflow-hidden ${isUltra ? 'bg-slate-950 border-cyan-400 text-white' : isPro ? 'bg-white border-purple-400' : 'bg-white border-amber-400'}`}>
        <button type="button" onClick={onClose} aria-label="Close certificate" className={`absolute top-3 right-3 p-2 rounded-full ${isUltra ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'}`}>
          <X className="w-5 h-5" />
        </button>
        <div className={`border-4 border-dashed rounded-2xl p-5 text-center ${isUltra ? 'border-cyan-500/60 bg-gradient-to-b from-indigo-950 to-slate-950' : isPro ? 'border-purple-300 bg-gradient-to-b from-purple-50 to-white' : 'border-amber-300 bg-gradient-to-b from-amber-50 to-white'}`}>
          <div className={`text-xs font-extrabold uppercase tracking-widest ${isUltra ? 'text-cyan-300' : isPro ? 'text-purple-600' : 'text-amber-600'}`}>
            Official AI Quest Diploma • {isUltra ? 'Level 3 Ultra' : isPro ? 'Level 2 Pro' : 'Level 1 Beginner'}
          </div>
          <h2 className={`text-2xl font-black mt-1 ${isUltra ? 'text-white' : 'text-slate-900'}`}>{title}</h2>
          <div className="my-2 flex justify-center"><BoltSVG mood="dance" upgrades={certUpgrades} size={105} /></div>
          <p className={`text-xs ${isUltra ? 'text-indigo-300' : 'text-slate-500'}`}>Proudly presented to</p>
          <div className={`text-2xl font-black my-1 break-words ${isUltra ? 'text-amber-300' : isPro ? 'text-purple-700' : 'text-sky-700'}`}>{displayName}</div>
          <p className={`text-xs leading-relaxed ${isUltra ? 'text-indigo-200' : 'text-slate-600'}`}>{subtitle}</p>
          <div className="mt-4 flex items-center justify-center gap-3 text-xs font-bold">
            <span className="bg-amber-100 text-amber-900 px-3 py-1 rounded-full">⭐ {stars} / {maxStars} Stars</span>
            <span className="bg-sky-100 text-sky-900 px-3 py-1 rounded-full">📅 {dateStr}</span>
          </div>
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={handleCopy} className="flex-1 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow-sm transition">
            {copied ? '✅ Copied Text!' : '📋 Copy Certificate'}
          </button>
          <button type="button" onClick={onClose} className={`px-5 py-3 rounded-2xl font-bold text-sm ${isUltra ? 'bg-slate-800 text-slate-100' : 'bg-slate-100 text-slate-800'}`}>Done</button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN APPLICATION
   ============================================================================ */

const DEFAULT_STATE = {
  playerName: 'Trainee',
  xp: 0,
  completedMissions: {},
  badges: [],
  streak: { count: 1, lastDate: '' },
  muted: false,
  proPreviewUnlocked: false,
  ultraPreviewUnlocked: false,
};

function getTodayStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function encodeSaveCode(prog) {
  try {
    const payload = {
      n: String(prog.playerName || 'Trainee').slice(0, 24),
      x: Math.max(0, Number(prog.xp) || 0),
      c: prog.completedMissions || {},
      b: Array.isArray(prog.badges) ? prog.badges : [],
      s: prog.streak || { count: 1, lastDate: getTodayStr() },
      p2: Boolean(prog.proPreviewUnlocked),
      p3: Boolean(prog.ultraPreviewUnlocked),
    };
    const json = JSON.stringify(payload);
    const encoded = btoa(unescape(encodeURIComponent(json)));
    return `AIQ1-${encoded}`;
  } catch {
    return '';
  }
}

function decodeSaveCode(code) {
  const trimmed = String(code || '').trim();
  if (!trimmed.startsWith('AIQ1-')) {
    throw new Error('Save code must start with "AIQ1-".');
  }
  const b64 = trimmed.slice(5);
  const json = decodeURIComponent(escape(atob(b64)));
  const data = JSON.parse(json);
  if (!data || typeof data !== 'object' || typeof data.c !== 'object') {
    throw new Error('Invalid save code format.');
  }
  const validMissionIds = new Set(ALL_PLAYABLE_MISSIONS.map((m) => m.id));
  const cleanCompleted = {};
  Object.entries(data.c || {}).forEach(([id, val]) => {
    if (validMissionIds.has(id) && val && typeof val === 'object') {
      const st = Math.max(1, Math.min(3, Number(val.stars) || 1));
      cleanCompleted[id] = { stars: st };
    }
  });
  const validBadgeIds = new Set(BADGES.map((b) => b.id));
  const cleanBadges = Array.isArray(data.b) ? data.b.filter((id) => validBadgeIds.has(id)) : [];
  return {
    playerName: String(data.n || 'Trainee').slice(0, 24),
    xp: Math.max(0, Math.min(100000, Number(data.x) || 0)),
    completedMissions: cleanCompleted,
    badges: cleanBadges,
    streak: {
      count: Math.max(1, Number(data.s?.count) || 1),
      lastDate: typeof data.s?.lastDate === 'string' ? data.s.lastDate : getTodayStr(),
    },
    proPreviewUnlocked: Boolean(data.p2),
    ultraPreviewUnlocked: Boolean(data.p3),
  };
}

export default function App() {
  const [progress, setProgress] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return { ...DEFAULT_STATE, ...JSON.parse(raw) };
    } catch {
      // Safe fallback
    }
    return { ...DEFAULT_STATE, streak: { count: 1, lastDate: getTodayStr() } };
  });

  const [page, setPage] = useState('home');
  const [activeMissionId, setActiveMissionId] = useState(null);
  const [boltJoke, setBoltJoke] = useState('Hi! Tap me for a robot joke, or hit Start Adventure!');
  const [homeBoltMood, setHomeBoltMood] = useState('happy');
  const [infoModal, setInfoModal] = useState(null);
  const [certLevel, setCertLevel] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);

  // Mission state
  const [mStep, setMStep] = useState(0);
  const [lessonCardIdx, setLessonCardIdx] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFeedback, setQuizFeedback] = useState(null);
  const [quizMood, setQuizMood] = useState('thinking');
  const [earnedReward, setEarnedReward] = useState(null);
  const [outOfHearts, setOutOfHearts] = useState(false);

  // Dictionary & Profile
  const [dictSearch, setDictSearch] = useState('');
  const [dictFilter, setDictFilter] = useState('all');
  const [editingName, setEditingName] = useState(false);
  const [tempName, setTempName] = useState(progress.playerName);
  const [importInput, setImportInput] = useState('');
  const [transferMsg, setTransferMsg] = useState(null);
  const [copiedSaveCode, setCopiedSaveCode] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); } catch {}
  }, [progress]);

  useEffect(() => {
    const today = getTodayStr();
    setProgress((prev) => {
      if (prev.streak?.lastDate === today) return prev;
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;
      const nextCount = prev.streak?.lastDate === yStr ? (prev.streak.count || 1) + 1 : 1;
      return { ...prev, streak: { count: nextCount, lastDate: today } };
    });
  }, []);

  const unlockedUpgrades = useMemo(() => ALL_PLAYABLE_MISSIONS.filter((m) => progress.completedMissions[m.id]).map((m) => m.upgradeKey), [progress.completedMissions]);
  const totalBeginnerStars = useMemo(() => BEGINNER_MISSIONS.reduce((a, m) => a + (progress.completedMissions[m.id]?.stars || 0), 0), [progress.completedMissions]);
  const totalProStars = useMemo(() => PRO_MISSIONS.reduce((a, m) => a + (progress.completedMissions[m.id]?.stars || 0), 0), [progress.completedMissions]);
  const totalUltraStars = useMemo(() => ULTRA_MISSIONS.reduce((a, m) => a + (progress.completedMissions[m.id]?.stars || 0), 0), [progress.completedMissions]);
  const totalStars = totalBeginnerStars + totalProStars + totalUltraStars;

  const beginnerCompletedCount = useMemo(() => BEGINNER_MISSIONS.filter((m) => progress.completedMissions[m.id]).length, [progress.completedMissions]);
  const proCompletedCount = useMemo(() => PRO_MISSIONS.filter((m) => progress.completedMissions[m.id]).length, [progress.completedMissions]);
  const ultraCompletedCount = useMemo(() => ULTRA_MISSIONS.filter((m) => progress.completedMissions[m.id]).length, [progress.completedMissions]);

  const hasBeginnerBoss = Boolean(progress.completedMissions['b6']);
  const hasProBoss = Boolean(progress.completedMissions['p6']);
  const hasUltraBoss = Boolean(progress.completedMissions['u7']);
  const isProIslandUnlocked = hasBeginnerBoss || Boolean(progress.proPreviewUnlocked);
  const isUltraIslandUnlocked = hasProBoss || Boolean(progress.ultraPreviewUnlocked);

  const isMissionUnlockedInList = (list, idx, islandUnlocked) => {
    if (!islandUnlocked) return false;
    if (idx === 0) return true;
    return Boolean(progress.completedMissions[list[idx - 1].id]);
  };

  const activeMission = useMemo(() => ALL_PLAYABLE_MISSIONS.find((m) => m.id === activeMissionId) || null, [activeMissionId]);
  const isSpaceMode = page === 'mission' && activeMission?.islandId === 'ultra';

  const startMission = (mission) => {
    soundEngine.click(progress.muted);
    setActiveMissionId(mission.id);
    setMStep(0);
    setLessonCardIdx(0);
    setHearts(3);
    setQuizIdx(0);
    setQuizFeedback(null);
    setQuizMood('thinking');
    setEarnedReward(null);
    setOutOfHearts(false);
    setPage('mission');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoseHeart = useCallback(() => {
    setHearts((h) => {
      const next = Math.max(0, h - 1);
      if (next === 0) setOutOfHearts(true);
      return next;
    });
  }, []);

  const handleFreeRetry = () => {
    soundEngine.click(progress.muted);
    setHearts(3);
    setOutOfHearts(false);
    setQuizFeedback(null);
    setQuizMood('thinking');
    if (mStep === 3) setQuizIdx(0);
  };

  const finishMission = useCallback((finalHearts) => {
    if (!activeMission) return;
    soundEngine.win(progress.muted);
    const stars = finalHearts >= 3 ? 3 : finalHearts === 2 ? 2 : 1;
    const prevRecord = progress.completedMissions[activeMission.id];
    const xpGain = !prevRecord ? activeMission.xp : Math.round(activeMission.xp * 0.35);
    const bestStars = Math.max(stars, prevRecord?.stars || 0);
    const badgeUnlocked = activeMission.badgeId && !progress.badges.includes(activeMission.badgeId) ? BADGES.find((b) => b.id === activeMission.badgeId) : null;

    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + xpGain,
      completedMissions: { ...prev.completedMissions, [activeMission.id]: { stars: bestStars } },
      badges: badgeUnlocked ? [...prev.badges, badgeUnlocked.id] : prev.badges,
    }));
    setEarnedReward({ stars, xpGain, badge: badgeUnlocked, upgradeName: activeMission.upgradeName });
    setMStep(4);
  }, [activeMission, progress.badges, progress.completedMissions, progress.muted]);

  const handleQuizAnswer = (optIdx) => {
    if (quizFeedback || !activeMission) return;
    const q = activeMission.quiz[quizIdx];
    if (optIdx === q.correct) { soundEngine.correct(progress.muted); setQuizMood('dance'); setQuizFeedback({ ok: true, text: q.rightFeedback }); }
    else { soundEngine.wrong(progress.muted); setQuizMood('dizzy'); setQuizFeedback({ ok: false, text: q.funnyWrong }); handleLoseHeart(); }
  };

  const handleQuizNext = () => {
    soundEngine.click(progress.muted);
    if (!activeMission) return;
    setQuizFeedback(null);
    setQuizMood('thinking');
    if (quizIdx + 1 >= activeMission.quiz.length) finishMission(hearts);
    else setQuizIdx((i) => i + 1);
  };

  const handleTapBoltHome = () => {
    soundEngine.correct(progress.muted);
    setBoltJoke(BOLT_JOKES[Math.floor(Math.random() * BOLT_JOKES.length)]);
    setHomeBoltMood('dance');
    setTimeout(() => setHomeBoltMood('happy'), 1400);
  };

  const handleResetProgress = () => {
    soundEngine.click(progress.muted);
    const fresh = { ...DEFAULT_STATE, streak: { count: 1, lastDate: getTodayStr() } };
    setProgress(fresh);
    setTempName(fresh.playerName);
    try { localStorage.removeItem(STORAGE_KEY); } catch {}
    setShowResetModal(false);
    setPage('home');
  };

  const filteredDict = useMemo(() => {
    return DICTIONARY_TERMS.filter((item) => {
      const matchesFilter = dictFilter === 'all' || item.island === dictFilter;
      const q = dictSearch.trim().toLowerCase();
      return matchesFilter && (!q || item.term.toLowerCase().includes(q) || item.funnyLine.toLowerCase().includes(q) || item.example.toLowerCase().includes(q));
    });
  }, [dictFilter, dictSearch]);

  const toggleMute = () => setProgress((prev) => ({ ...prev, muted: !prev.muted }));
  const navigate = (target) => { soundEngine.click(progress.muted); setPage(target); window.scrollTo({ top: 0, behavior: 'smooth' }); };

  return (
    <div className={`min-h-screen font-sans pb-24 transition-colors duration-300 ${isSpaceMode ? 'bg-slate-950 text-slate-100' : 'bg-gradient-to-b from-sky-50 via-white to-purple-50 text-slate-900'}`}>
      <style>{`
        @keyframes boltFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
        @keyframes boltDance { 0%, 100% { transform: translateY(0px) rotate(0deg) scale(1); } 25% { transform: translateY(-10px) rotate(-7deg) scale(1.05); } 50% { transform: translateY(-2px) rotate(0deg) scale(1); } 75% { transform: translateY(-10px) rotate(7deg) scale(1.05); } }
        @keyframes boltDizzy { 0%, 100% { transform: translateX(0) rotate(0deg); } 20% { transform: translateX(-7px) rotate(-8deg); } 40% { transform: translateX(7px) rotate(8deg); } 60% { transform: translateX(-5px) rotate(-5deg); } 80% { transform: translateX(5px) rotate(5deg); } }
        @keyframes boltSilly { 0%, 100% { transform: rotate(0deg) scale(1); } 33% { transform: rotate(-12deg) scale(1.06); } 66% { transform: rotate(12deg) scale(0.96); } }
        @keyframes confettiFall { 0% { transform: translateY(-20px) rotate(0deg); opacity: 1; } 100% { transform: translateY(95vh) rotate(540deg); opacity: 0; } }
        .bolt-float { animation: boltFloat 2.8s ease-in-out infinite; }
        .bolt-dance { animation: boltDance 0.65s ease-in-out infinite; }
        .bolt-dizzy { animation: boltDizzy 0.55s ease-in-out 2; }
        .bolt-silly { animation: boltSilly 0.8s ease-in-out infinite; }
        .confetti-piece { animation: confettiFall 2.2s ease-in forwards; }
      `}</style>

      {/* Top Sticky Bar */}
      <header className={`sticky top-0 z-30 backdrop-blur-md border-b px-3 py-2.5 ${isSpaceMode ? 'bg-slate-950/90 border-indigo-900' : 'bg-white/90 border-slate-200'}`}>
        <div className="max-w-lg mx-auto flex items-center justify-between gap-2">
          <button type="button" onClick={() => navigate('home')} className={`flex items-center gap-1.5 font-black text-lg tracking-tight ${isSpaceMode ? 'text-cyan-300' : 'text-sky-600'}`}>
            <span className="text-xl">🤖</span><span>AI Quest</span>
          </button>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold"><Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />{progress.xp}</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-orange-100 text-orange-900 text-xs font-extrabold"><Flame className="w-3.5 h-3.5 text-orange-500 fill-orange-500" />{progress.streak?.count || 1}</span>
            <button type="button" onClick={toggleMute} aria-label={progress.muted ? 'Unmute sounds' : 'Mute sounds'} className={`p-2 rounded-full transition ${isSpaceMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
              {progress.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 pt-4">
        {/* ================= HOME PAGE ================= */}
        {page === 'home' && (
          <div className="space-y-5">
            <section className="bg-gradient-to-br from-sky-500 via-indigo-600 to-purple-700 rounded-3xl p-5 text-white shadow-xl text-center relative overflow-hidden">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-xs font-extrabold mb-2">
                <Sparkles className="w-3.5 h-3.5" /> All 3 Worlds Complete: Beginner • Pro • Ultra!
              </div>
              <h1 className="text-3xl font-black tracking-tight leading-tight">Help Bolt Become an AI Genius!</h1>
              <p className="text-sky-100 text-sm mt-1.5">Learn Artificial Intelligence from basics to LLMs & AI Agents through funny stories, cricket & food examples, and 19 mini-games!</p>
              <div className="mt-4 flex flex-col items-center">
                <button type="button" onClick={handleTapBoltHome} className="focus:outline-none focus:ring-4 focus:ring-amber-300 rounded-full p-1 transition active:scale-95" aria-label="Tap Bolt to hear a funny joke">
                  <BoltSVG mood={homeBoltMood} upgrades={unlockedUpgrades} size={156} />
                </button>
                <div className="mt-2 bg-white text-slate-800 text-xs font-bold px-4 py-2.5 rounded-2xl shadow-md max-w-xs">“{boltJoke}”</div>
              </div>
              <button type="button" onClick={() => navigate('map')} className="mt-5 w-full py-4 rounded-2xl bg-amber-400 hover:bg-amber-300 active:scale-98 text-slate-950 font-black text-lg shadow-lg border-b-4 border-amber-600 flex items-center justify-center gap-2 transition">
                <Play className="w-5 h-5 fill-slate-950" />
                {beginnerCompletedCount + proCompletedCount + ultraCompletedCount > 0 ? 'Continue Adventure' : 'Start Adventure'}
              </button>
            </section>

            <section className="grid grid-cols-3 gap-2.5 text-center">
              <div className="bg-white rounded-2xl p-3 border-2 border-sky-100 shadow-sm"><div className="text-2xl mb-1">🏝️</div><div className="text-xs font-extrabold text-slate-800">3 Worlds</div><div className="text-[11px] text-slate-500 mt-0.5">Beginner, Pro & Ultra Space</div></div>
              <div className="bg-white rounded-2xl p-3 border-2 border-purple-100 shadow-sm"><div className="text-2xl mb-1">🎮</div><div className="text-xs font-extrabold text-slate-800">19 Games</div><div className="text-[11px] text-slate-500 mt-0.5">All playable on mobile</div></div>
              <div className="bg-white rounded-2xl p-3 border-2 border-amber-100 shadow-sm"><div className="text-2xl mb-1">🏆</div><div className="text-xs font-extrabold text-slate-800">3 Diplomas</div><div className="text-[11px] text-slate-500 mt-0.5">19 Bolt upgrades & badges</div></div>
            </section>

            <section className="bg-white rounded-3xl p-4 border-2 border-slate-100 shadow-sm flex items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase">Your Journey</p>
                <p className="text-base font-extrabold text-slate-900">{beginnerCompletedCount + proCompletedCount + ultraCompletedCount} / {ALL_PLAYABLE_MISSIONS.length} Missions Done</p>
                <p className="text-xs text-slate-600 mt-0.5">⭐ {totalStars} / 57 Stars • 🏅 {progress.badges.length}/{BADGES.length} Badges</p>
              </div>
              <button type="button" onClick={() => navigate('dictionary')} className="shrink-0 px-3.5 py-2.5 rounded-2xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-extrabold text-xs border border-sky-200">AI Dictionary →</button>
            </section>
          </div>
        )}

        {/* ================= WORLD MAP PAGE ================= */}
        {page === 'map' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div><h1 className="text-2xl font-black text-slate-900">World Map</h1><p className="text-xs text-slate-600">Beat each Boss to unlock the next world!</p></div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-extrabold"><Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {totalStars}/57</span>
            </div>

            {/* ISLAND 1: BABY BOT ISLAND */}
            <section className="rounded-3xl overflow-hidden border-4 border-emerald-300 shadow-lg bg-white">
              <div className="bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase bg-white/25 px-2.5 py-0.5 rounded-full">Level 1 • Beginner ({totalBeginnerStars}/18 ⭐)</span>
                    <h2 className="text-xl font-black mt-1">🏝️ Baby Bot Island</h2>
                  </div>
                  <BoltSVG mood="happy" upgrades={unlockedUpgrades} size={58} />
                </div>
              </div>
              <div className="p-4 space-y-2.5 bg-gradient-to-b from-emerald-50/60 to-white">
                {BEGINNER_MISSIONS.map((mission, idx) => {
                  const unlocked = isMissionUnlockedInList(BEGINNER_MISSIONS, idx, true);
                  const record = progress.completedMissions[mission.id];
                  const isNext = unlocked && !record;
                  return (
                    <button key={mission.id} type="button" onClick={() => unlocked ? startMission(mission) : setInfoModal({ title: 'Mission Locked! 🔒', body: `Finish Mission ${idx} (${BEGINNER_MISSIONS[idx - 1].title}) first!` })} className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center gap-3 transition ${unlocked ? (mission.isBoss ? 'bg-amber-50 border-amber-400 shadow-sm' : isNext ? 'bg-white border-sky-400 ring-2 ring-sky-200 shadow-sm' : 'bg-white border-emerald-200') : 'bg-slate-100 border-slate-200 opacity-75'}`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${unlocked ? (mission.isBoss ? 'bg-amber-400' : 'bg-sky-100') : 'bg-slate-200'}`}>{unlocked ? mission.icon : <Lock className="w-5 h-5 text-slate-500" />}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5"><span className="text-[10px] font-extrabold text-slate-400 uppercase">{mission.isBoss ? 'Island 1 Boss' : `Mission ${mission.number}`}</span>{isNext && <span className="px-1.5 py-0.5 rounded-full bg-sky-500 text-white text-[9px] font-black">NEXT</span>}</div>
                        <div className="font-extrabold text-slate-900 text-sm truncate">{mission.title}</div>
                        <div className="flex items-center gap-2 mt-0.5"><div className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${(record?.stars || 0) >= s ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />)}</div><span className="text-[11px] font-bold text-slate-500">+{mission.xp} XP</span></div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                    </button>
                  );
                })}
                {hasBeginnerBoss && <button type="button" onClick={() => setCertLevel('beginner')} className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-sm shadow-md flex items-center justify-center gap-2"><Award className="w-5 h-5" /> View Level 1 Certificate</button>}
              </div>
            </section>

            {/* ISLAND 2: BRAIN BUILDER ISLAND (PRO) */}
            <section className="rounded-3xl overflow-hidden border-4 border-purple-300 shadow-lg bg-white">
              <div className="bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 p-4 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase bg-white/20 px-2.5 py-0.5 rounded-full">Level 2 • Pro ({totalProStars}/18 ⭐)</span>
                    <h2 className="text-xl font-black mt-1">🧠 Brain Builder Island</h2>
                  </div>
                  {!isProIslandUnlocked && <span className="inline-flex items-center gap-1 text-xs font-black bg-black/25 px-3 py-1 rounded-full"><Lock className="w-3.5 h-3.5" /> Beat Boss 1</span>}
                </div>
              </div>
              <div className="p-4 space-y-2.5 bg-gradient-to-b from-purple-50/70 to-white">
                {PRO_MISSIONS.map((mission, idx) => {
                  const unlocked = isMissionUnlockedInList(PRO_MISSIONS, idx, isProIslandUnlocked);
                  const record = progress.completedMissions[mission.id];
                  const isNext = unlocked && !record;
                  return (
                    <button key={mission.id} type="button" onClick={() => {
                      if (unlocked) startMission(mission);
                      else if (!isProIslandUnlocked) setInfoModal({ title: 'Brain Builder Island Locked 🔒', body: 'Beat Beginner Boss first, or unlock Pro now to preview!', actionLabel: '🔓 Unlock Pro Now (Preview)', onAction: () => { setProgress((p) => ({ ...p, proPreviewUnlocked: true })); setInfoModal(null); } });
                      else setInfoModal({ title: 'Pro Mission Locked! 🔒', body: `Finish Pro Mission ${idx} (${PRO_MISSIONS[idx - 1].title}) first!` });
                    }} className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center gap-3 transition ${unlocked ? (mission.isBoss ? 'bg-fuchsia-50 border-purple-400 shadow-sm' : isNext ? 'bg-white border-purple-500 ring-2 ring-purple-200 shadow-sm' : 'bg-white border-purple-200') : 'bg-slate-100 border-slate-200 opacity-75'}`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${unlocked ? (mission.isBoss ? 'bg-purple-500 text-white' : 'bg-purple-100') : 'bg-slate-200'}`}>{unlocked ? mission.icon : <Lock className="w-5 h-5 text-slate-500" />}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5"><span className="text-[10px] font-extrabold text-purple-500 uppercase">{mission.isBoss ? 'Island 2 Boss' : `Pro Mission ${mission.number}`}</span>{isNext && <span className="px-1.5 py-0.5 rounded-full bg-purple-600 text-white text-[9px] font-black">NEXT</span>}</div>
                        <div className="font-extrabold text-slate-900 text-sm truncate">{mission.title}</div>
                        <div className="flex items-center gap-2 mt-0.5"><div className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${(record?.stars || 0) >= s ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />)}</div><span className="text-[11px] font-bold text-slate-500">+{mission.xp} XP</span></div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-purple-400 shrink-0" />
                    </button>
                  );
                })}
                {hasProBoss && <button type="button" onClick={() => setCertLevel('pro')} className="w-full py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-black text-sm shadow-md flex items-center justify-center gap-2"><Award className="w-5 h-5" /> View Level 2 Pro Certificate</button>}
              </div>
            </section>

            {/* ISLAND 3: GENIUS GALAXY (ULTRA — DARK SPACE THEME, FULLY PLAYABLE!) */}
            <section className="rounded-3xl overflow-hidden border-4 border-indigo-600 bg-slate-950 text-white shadow-2xl">
              <div className="bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 p-4 border-b border-indigo-800/70">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[11px] font-black uppercase bg-cyan-500/20 text-cyan-300 px-2.5 py-0.5 rounded-full">Level 3 • Ultra ({totalUltraStars}/21 ⭐)</span>
                    <h2 className="text-xl font-black mt-1 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-fuchsia-300">🌌 Genius Galaxy</h2>
                  </div>
                  {!isUltraIslandUnlocked && <span className="inline-flex items-center gap-1 text-xs font-black bg-white/10 text-indigo-200 px-3 py-1 rounded-full"><Lock className="w-3.5 h-3.5" /> Beat Boss 2</span>}
                </div>
                <p className="text-xs text-indigo-200/80 mt-1">LLMs, Tokens, Prompting, Embeddings, RAG, AI Agents, Bias & Village Helper Boss!</p>
              </div>
              <div className="p-4 space-y-2.5 bg-slate-950">
                {ULTRA_MISSIONS.map((mission, idx) => {
                  const unlocked = isMissionUnlockedInList(ULTRA_MISSIONS, idx, isUltraIslandUnlocked);
                  const record = progress.completedMissions[mission.id];
                  const isNext = unlocked && !record;
                  return (
                    <button key={mission.id} type="button" onClick={() => {
                      if (unlocked) startMission(mission);
                      else if (!isUltraIslandUnlocked) setInfoModal({ title: 'Genius Galaxy Locked 🌌', body: 'Beat the Level 2 Pro Boss to blast off—or unlock Ultra now to explore Genius Galaxy immediately!', actionLabel: '🚀 Unlock Ultra Now (Preview)', onAction: () => { setProgress((p) => ({ ...p, ultraPreviewUnlocked: true })); setInfoModal(null); } });
                      else setInfoModal({ title: 'Ultra Mission Locked! 🔒', body: `Finish Ultra Mission ${idx} (${ULTRA_MISSIONS[idx - 1].title}) first!` });
                    }} className={`w-full text-left p-3.5 rounded-2xl border-2 flex items-center gap-3 transition ${unlocked ? (mission.isBoss ? 'bg-indigo-950 border-amber-400 shadow-lg' : isNext ? 'bg-slate-900 border-cyan-400 ring-2 ring-cyan-500/30' : 'bg-slate-900 border-indigo-700 hover:border-cyan-400') : 'bg-slate-900/50 border-slate-800 opacity-65'}`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center text-2xl shrink-0 ${unlocked ? (mission.isBoss ? 'bg-amber-400 text-slate-950' : 'bg-indigo-900') : 'bg-slate-800'}`}>{unlocked ? mission.icon : <Lock className="w-5 h-5 text-slate-500" />}</div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5"><span className="text-[10px] font-extrabold text-cyan-400 uppercase">{mission.isBoss ? 'Final Galaxy Boss' : `Ultra Mission ${mission.number}`}</span>{isNext && <span className="px-1.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 text-[9px] font-black">NEXT</span>}</div>
                        <div className="font-extrabold text-white text-sm truncate">{mission.title}</div>
                        <div className="flex items-center gap-2 mt-0.5"><div className="flex gap-0.5">{[1, 2, 3].map((s) => <Star key={s} className={`w-3.5 h-3.5 ${(record?.stars || 0) >= s ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />)}</div><span className="text-[11px] font-bold text-indigo-300">+{mission.xp} XP</span></div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-cyan-400 shrink-0" />
                    </button>
                  );
                })}
                {hasUltraBoss && <button type="button" onClick={() => setCertLevel('ultra')} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 text-slate-950 font-black text-sm shadow-lg flex items-center justify-center gap-2"><Award className="w-5 h-5" /> View Level 3 Genius Galaxy Certificate!</button>}
              </div>
            </section>
          </div>
        )}

        {/* ================= MISSION SCREEN ================= */}
        {page === 'mission' && activeMission && (
          <div className="space-y-4">
            <ConfettiBurst active={mStep === 4} />

            <div className={`flex items-center justify-between gap-2 rounded-2xl p-2.5 border shadow-sm ${isSpaceMode ? 'bg-slate-900 border-indigo-800' : 'bg-white border-slate-200'}`}>
              <button type="button" onClick={() => navigate('map')} className={`p-2 rounded-xl ${isSpaceMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-700'}`} aria-label="Back to World Map"><ChevronLeft className="w-5 h-5" /></button>
              <div className="flex-1 text-center min-w-0">
                <div className={`text-xs font-black truncate ${isSpaceMode ? 'text-white' : 'text-slate-800'}`}>{activeMission.icon} {activeMission.title}</div>
                <div className="flex items-center justify-center gap-1 mt-1">
                  {['Story', 'Learn', 'Game', 'Quiz', 'Win'].map((lbl, i) => (
                    <span key={lbl} className={`h-1.5 rounded-full transition-all ${i <= mStep ? (isSpaceMode ? 'w-6 bg-cyan-400' : activeMission.islandId === 'pro' ? 'w-6 bg-purple-600' : 'w-6 bg-sky-500') : (isSpaceMode ? 'w-3 bg-slate-700' : 'w-3 bg-slate-200')}`} />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-0.5 pr-1">{[1, 2, 3].map((h) => <Heart key={h} className={`w-5 h-5 ${h <= hearts ? 'text-rose-500 fill-rose-500' : isSpaceMode ? 'text-slate-700' : 'text-slate-300'}`} />)}</div>
            </div>

            {/* STEP 0: STORY */}
            {mStep === 0 && (
              <div className={`rounded-3xl p-5 border-4 shadow-lg text-center space-y-4 ${isSpaceMode ? 'bg-slate-900 border-indigo-600' : activeMission.islandId === 'pro' ? 'bg-white border-purple-200' : 'bg-white border-sky-200'}`}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${isSpaceMode ? 'bg-cyan-500/20 text-cyan-300' : activeMission.islandId === 'pro' ? 'bg-purple-100 text-purple-800' : 'bg-sky-100 text-sky-800'}`}>Step 1 • Bolt’s Funny Problem</span>
                <div className="flex justify-center"><BoltSVG mood={activeMission.story.mood} upgrades={unlockedUpgrades} size={135} /></div>
                <div className={`border-2 rounded-2xl p-3 text-sm font-extrabold ${isSpaceMode ? 'bg-indigo-950 border-indigo-700 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-950'}`}>“{activeMission.story.boltLine}”</div>
                <h2 className={`text-xl font-black ${isSpaceMode ? 'text-white' : 'text-slate-900'}`}>{activeMission.story.headline}</h2>
                <p className={`text-sm leading-relaxed ${isSpaceMode ? 'text-indigo-200' : 'text-slate-600'}`}>{activeMission.story.text}</p>
                <button type="button" onClick={() => { soundEngine.click(progress.muted); setMStep(1); setLessonCardIdx(0); }} className={`w-full py-4 rounded-2xl font-black text-base shadow-md border-b-4 transition ${isSpaceMode ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 border-cyan-600' : activeMission.islandId === 'pro' ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-800' : 'bg-sky-500 hover:bg-sky-600 text-white border-sky-700'}`}>
                  Let’s Help Bolt! →
                </button>
              </div>
            )}

            {/* STEP 1: MINI LESSON CARDS */}
            {mStep === 1 && (
              <div className="space-y-4">
                <div className={`rounded-3xl p-5 border-4 shadow-lg text-center space-y-3 ${isSpaceMode ? 'bg-slate-900 border-cyan-500/60' : 'bg-white border-teal-200'}`}>
                  <div className={`flex items-center justify-between text-xs font-extrabold ${isSpaceMode ? 'text-cyan-300' : 'text-teal-700'}`}>
                    <span>Step 2 • Mini Lesson</span><span>Card {lessonCardIdx + 1} / {activeMission.lessonCards.length}</span>
                  </div>
                  <div className={`w-20 h-20 mx-auto rounded-3xl border-2 flex items-center justify-center text-5xl ${isSpaceMode ? 'bg-indigo-950 border-cyan-500/40' : 'bg-teal-50 border-teal-200'}`}>{activeMission.lessonCards[lessonCardIdx].emoji}</div>
                  <h2 className={`text-xl font-black ${isSpaceMode ? 'text-white' : 'text-slate-900'}`}>{activeMission.lessonCards[lessonCardIdx].title}</h2>
                  <p className={`text-sm leading-relaxed ${isSpaceMode ? 'text-indigo-100' : 'text-slate-700'}`}>{activeMission.lessonCards[lessonCardIdx].text}</p>
                  <div className={`border rounded-2xl p-3 text-xs font-bold ${isSpaceMode ? 'bg-indigo-950 border-indigo-700 text-amber-200' : 'bg-amber-50 border-amber-200 text-amber-900'}`}>💡 {activeMission.lessonCards[lessonCardIdx].example}</div>
                  <div className="flex items-center justify-center gap-1.5 pt-1">
                    {activeMission.lessonCards.map((_, i) => <button key={i} type="button" aria-label={`Lesson card ${i + 1}`} onClick={() => setLessonCardIdx(i)} className={`h-2.5 rounded-full transition-all ${i === lessonCardIdx ? (isSpaceMode ? 'w-7 bg-cyan-400' : 'w-7 bg-teal-500') : (isSpaceMode ? 'w-2.5 bg-slate-700' : 'w-2.5 bg-slate-200')}`} />)}
                  </div>
                </div>
                <div className="flex gap-2.5">
                  {lessonCardIdx > 0 && <button type="button" onClick={() => { soundEngine.click(progress.muted); setLessonCardIdx((i) => i - 1); }} className={`px-5 py-3.5 rounded-2xl border-2 font-extrabold text-sm ${isSpaceMode ? 'bg-slate-900 border-indigo-700 text-indigo-200' : 'bg-white border-slate-200 text-slate-700'}`}>← Back</button>}
                  <button type="button" onClick={() => { soundEngine.click(progress.muted); if (lessonCardIdx + 1 < activeMission.lessonCards.length) setLessonCardIdx((i) => i + 1); else setMStep(2); }} className={`flex-1 py-3.5 rounded-2xl font-black text-base shadow-md border-b-4 transition ${isSpaceMode ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 border-cyan-600' : 'bg-teal-500 hover:bg-teal-600 text-white border-teal-700'}`}>
                    {lessonCardIdx + 1 < activeMission.lessonCards.length ? 'Next Card →' : 'Play Mini Game! 🎮'}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: MINI GAME */}
            {mStep === 2 && (
              <MiniGameRunner
                key={activeMission.id}
                mission={activeMission}
                onComplete={() => { soundEngine.correct(progress.muted); setMStep(3); setQuizIdx(0); setQuizFeedback(null); setQuizMood('thinking'); }}
                onWrong={handleLoseHeart}
                onCorrect={() => {}}
                muted={progress.muted}
                boltUpgrades={unlockedUpgrades}
              />
            )}

            {/* STEP 3: QUIZ */}
            {mStep === 3 && (
              <div className="space-y-4">
                <div className={`flex items-center justify-between text-xs font-extrabold px-3 py-2 rounded-2xl ${isSpaceMode ? 'bg-indigo-950 text-cyan-200 border border-cyan-500/40' : 'bg-purple-50 text-purple-800'}`}>
                  <span>Step 4 • Quick Quiz</span><span>Question {quizIdx + 1} / {activeMission.quiz.length}</span>
                </div>
                <div className="flex justify-center"><BoltSVG mood={quizMood} upgrades={unlockedUpgrades} size={100} /></div>
                <div className={`border-4 rounded-3xl p-5 shadow-md space-y-3 ${isSpaceMode ? 'bg-slate-900 border-indigo-600' : 'bg-white border-purple-200'}`}>
                  <h2 className={`text-base font-extrabold leading-snug ${isSpaceMode ? 'text-white' : 'text-slate-900'}`}>{activeMission.quiz[quizIdx].q}</h2>
                  <div className="space-y-2.5">
                    {activeMission.quiz[quizIdx].options.map((opt, idx) => {
                      const isCorrectOpt = idx === activeMission.quiz[quizIdx].correct;
                      return (
                        <button key={idx} type="button" disabled={Boolean(quizFeedback)} onClick={() => handleQuizAnswer(idx)} className={`w-full text-left p-3.5 rounded-2xl border-2 font-bold text-sm transition ${
                          quizFeedback
                            ? isCorrectOpt
                              ? isSpaceMode ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-emerald-50 border-emerald-400 text-emerald-900'
                              : isSpaceMode ? 'bg-slate-950 border-slate-800 text-slate-500' : 'bg-slate-50 border-slate-200 text-slate-500'
                            : isSpaceMode ? 'bg-slate-800 hover:bg-indigo-900 border-indigo-700 hover:border-cyan-400 text-white' : 'bg-slate-50 hover:bg-purple-50 border-slate-200 hover:border-purple-400 text-slate-800'
                        }`}>
                          <span className={`inline-block w-6 font-black ${isSpaceMode ? 'text-cyan-400' : 'text-purple-600'}`}>{String.fromCharCode(65 + idx)}.</span>{opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
                {quizFeedback && (
                  <div className={`p-4 rounded-2xl border-2 ${quizFeedback.ok ? (isSpaceMode ? 'bg-emerald-950 border-emerald-400 text-emerald-100' : 'bg-emerald-50 border-emerald-300 text-emerald-900') : (isSpaceMode ? 'bg-rose-950 border-rose-400 text-rose-100' : 'bg-rose-50 border-rose-300 text-rose-900')}`}>
                    <p className="font-bold text-sm">{quizFeedback.text}</p>
                    <button type="button" onClick={handleQuizNext} className={`mt-3 w-full py-3 rounded-xl font-black text-sm ${isSpaceMode ? 'bg-cyan-400 text-slate-950' : 'bg-slate-900 text-white'}`}>
                      {quizIdx + 1 >= activeMission.quiz.length ? 'Claim Reward! 🎉' : 'Next Question →'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* STEP 4: REWARD */}
            {mStep === 4 && earnedReward && (
              <div className={`border-4 rounded-3xl p-6 text-center shadow-xl space-y-4 ${isSpaceMode ? 'bg-slate-900 border-cyan-400 text-white' : 'bg-white border-amber-300 text-slate-900'}`}>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-black uppercase ${isSpaceMode ? 'bg-cyan-500/20 text-cyan-300' : 'bg-emerald-100 text-emerald-800'}`}>Mission Complete!</span>
                <div className="flex justify-center"><BoltSVG mood="dance" upgrades={unlockedUpgrades} size={142} /></div>
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3].map((s) => <Star key={s} className={`w-10 h-10 ${earnedReward.stars >= s ? 'text-amber-400 fill-amber-400 scale-110' : isSpaceMode ? 'text-slate-700' : 'text-slate-200'}`} />)}
                </div>
                <div className="flex flex-wrap items-center justify-center gap-2">
                  <span className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-black text-base">+{earnedReward.xpGain} XP</span>
                  <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 font-extrabold text-xs">🤖 Bolt Unlocked: {earnedReward.upgradeName}!</span>
                </div>
                {earnedReward.badge && (
                  <div className={`border-2 rounded-2xl p-3 flex items-center justify-center gap-2.5 ${isSpaceMode ? 'bg-indigo-950 border-fuchsia-400' : 'bg-purple-50 border-purple-200'}`}>
                    <span className="text-3xl">{earnedReward.badge.icon}</span>
                    <div className="text-left">
                      <div className={`text-xs font-black uppercase ${isSpaceMode ? 'text-fuchsia-300' : 'text-purple-700'}`}>New Badge Earned!</div>
                      <div className={`text-sm font-extrabold ${isSpaceMode ? 'text-white' : 'text-purple-950'}`}>{earnedReward.badge.name}</div>
                    </div>
                  </div>
                )}
                <div className={`border-2 rounded-2xl p-4 text-left ${isSpaceMode ? 'bg-slate-950 border-emerald-500/50' : 'bg-emerald-50 border-emerald-200'}`}>
                  <div className={`text-xs font-black uppercase mb-1 ${isSpaceMode ? 'text-emerald-400' : 'text-emerald-700'}`}>💡 What You Learned</div>
                  <p className={`text-sm font-bold ${isSpaceMode ? 'text-emerald-100' : 'text-emerald-950'}`}>{activeMission.takeaway}</p>
                </div>
                <div className="space-y-2.5 pt-1">
                  {activeMission.id === 'b6' && <button type="button" onClick={() => setCertLevel('beginner')} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-400 text-slate-950 font-black text-base shadow-md">🏆 Open Level 1 Certificate!</button>}
                  {activeMission.id === 'p6' && <button type="button" onClick={() => setCertLevel('pro')} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-500 text-white font-black text-base shadow-md">🚀 Open Level 2 Pro Certificate!</button>}
                  {activeMission.id === 'u7' && <button type="button" onClick={() => setCertLevel('ultra')} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 text-slate-950 font-black text-base shadow-lg">🌌 Open Level 3 Genius Galaxy Certificate!</button>}
                  {(() => {
                    const currentIdx = ALL_PLAYABLE_MISSIONS.findIndex((m) => m.id === activeMission.id);
                    const nextM = ALL_PLAYABLE_MISSIONS[currentIdx + 1];
                    return nextM ? (
                      <button type="button" onClick={() => startMission(nextM)} className={`w-full py-3.5 rounded-2xl font-black text-base shadow-md border-b-4 ${nextM.islandId === 'ultra' ? 'bg-cyan-400 hover:bg-cyan-300 text-slate-950 border-cyan-600' : nextM.islandId === 'pro' ? 'bg-purple-600 hover:bg-purple-700 text-white border-purple-800' : 'bg-sky-500 hover:bg-sky-600 text-white border-sky-700'}`}>
                        Next: {nextM.title} →
                      </button>
                    ) : null;
                  })()}
                  <button type="button" onClick={() => navigate('map')} className={`w-full py-3 rounded-2xl font-extrabold text-sm ${isSpaceMode ? 'bg-slate-800 text-slate-200' : 'bg-slate-100 text-slate-800'}`}>Back to World Map</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================= PROFILE PAGE ================= */}
        {page === 'profile' && (
          <div className="space-y-5">
            <section className="bg-white rounded-3xl p-5 border-2 border-sky-200 shadow-md text-center">
              <div className="flex justify-center"><BoltSVG mood="happy" upgrades={unlockedUpgrades} size={126} /></div>
              {!editingName ? (
                <div className="mt-2 flex items-center justify-center gap-2">
                  <h1 className="text-2xl font-black text-slate-900">{progress.playerName}</h1>
                  <button type="button" onClick={() => { setTempName(progress.playerName); setEditingName(true); }} aria-label="Edit player name" className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600"><Edit3 className="w-4 h-4" /></button>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setProgress((prev) => ({ ...prev, playerName: tempName.trim() || 'Trainee' })); setEditingName(false); }} className="mt-2 flex items-center justify-center gap-2">
                  <input type="text" maxLength={24} value={tempName} onChange={(e) => setTempName(e.target.value)} className="px-3 py-1.5 rounded-xl border-2 border-sky-400 text-sm font-bold text-center focus:outline-none w-44" placeholder="Your name" autoFocus />
                  <button type="submit" className="p-2 rounded-xl bg-sky-500 text-white font-bold" aria-label="Save name"><Check className="w-4 h-4" /></button>
                </form>
              )}
              <p className="text-xs font-bold text-sky-600 mt-1">Bolt Upgrades: {unlockedUpgrades.length} / {ALL_PLAYABLE_MISSIONS.length}</p>

              <div className="grid grid-cols-3 gap-2.5 mt-4">
                <div className="bg-amber-50 rounded-2xl p-3 border border-amber-200"><div className="text-xl font-black text-amber-900">{progress.xp}</div><div className="text-[11px] font-bold text-amber-700">Total XP</div></div>
                <div className="bg-sky-50 rounded-2xl p-3 border border-sky-200"><div className="text-xl font-black text-sky-900">{totalStars}</div><div className="text-[11px] font-bold text-sky-700">Stars</div></div>
                <div className="bg-orange-50 rounded-2xl p-3 border border-orange-200"><div className="text-xl font-black text-orange-900">{progress.streak?.count || 1}d</div><div className="text-[11px] font-bold text-orange-700">Streak 🔥</div></div>
              </div>

              <div className="mt-4 space-y-2.5 text-left">
                <div>
                  <div className="flex justify-between text-xs font-extrabold text-slate-700 mb-1"><span>🏝️ Baby Bot Island</span><span>{Math.round((beginnerCompletedCount / BEGINNER_MISSIONS.length) * 100)}%</span></div>
                  <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full" style={{ width: `${(beginnerCompletedCount / BEGINNER_MISSIONS.length) * 100}%` }} /></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-extrabold text-purple-800 mb-1"><span>🧠 Brain Builder Island</span><span>{Math.round((proCompletedCount / PRO_MISSIONS.length) * 100)}%</span></div>
                  <div className="h-2.5 bg-purple-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 rounded-full" style={{ width: `${(proCompletedCount / PRO_MISSIONS.length) * 100}%` }} /></div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-extrabold text-indigo-900 mb-1"><span>🌌 Genius Galaxy (Ultra)</span><span>{Math.round((ultraCompletedCount / ULTRA_MISSIONS.length) * 100)}%</span></div>
                  <div className="h-2.5 bg-indigo-100 rounded-full overflow-hidden"><div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-600 rounded-full" style={{ width: `${(ultraCompletedCount / ULTRA_MISSIONS.length) * 100}%` }} /></div>
                </div>
              </div>
            </section>

            {/* All 3 Certificates */}
            <section className="space-y-2.5">
              {[
                { key: 'beginner', title: '🏆 Level 1 Certificate', unlocked: hasBeginnerBoss, sub: 'Baby Bot Island Hero', btn: 'bg-amber-400 text-slate-950', wrap: 'from-amber-50 to-orange-50 border-amber-200' },
                { key: 'pro', title: '🚀 Level 2 Pro Certificate', unlocked: hasProBoss, sub: 'Brain Builder Champion', btn: 'bg-purple-600 text-white', wrap: 'from-purple-50 to-fuchsia-50 border-purple-200' },
                { key: 'ultra', title: '🌌 Level 3 Ultra Certificate', unlocked: hasUltraBoss, sub: 'Genius Galaxy Grandmaster', btn: 'bg-cyan-400 text-slate-950', wrap: 'from-slate-900 to-indigo-950 border-indigo-700 text-white' },
              ].map((c) => (
                <div key={c.key} className={`bg-gradient-to-r ${c.wrap} rounded-3xl p-4 border-2 flex items-center justify-between gap-3`}>
                  <div>
                    <h2 className="font-black text-sm">{c.title}</h2>
                    <p className={`text-xs mt-0.5 ${c.key === 'ultra' ? 'text-indigo-200' : 'text-slate-600'}`}>{c.unlocked ? `Unlocked! ${c.sub}` : `Beat ${c.sub} Boss to unlock!`}</p>
                  </div>
                  <button type="button" disabled={!c.unlocked} onClick={() => setCertLevel(c.key)} className={`shrink-0 px-4 py-2.5 rounded-2xl font-extrabold text-xs ${c.unlocked ? c.btn : 'bg-slate-200 text-slate-500 cursor-not-allowed'}`}>
                    {c.unlocked ? 'Open' : 'Locked'}
                  </button>
                </div>
              ))}
            </section>

            {/* Badges Shelf */}
            <section className="space-y-2.5">
              <h2 className="text-lg font-black text-slate-900">🏅 Badges ({progress.badges.length}/{BADGES.length})</h2>
              <div className="grid grid-cols-2 gap-2.5">
                {BADGES.map((b) => {
                  const earned = progress.badges.includes(b.id);
                  return (
                    <div key={b.id} className={`p-3.5 rounded-2xl border-2 transition ${earned ? 'bg-white border-amber-300 shadow-sm' : 'bg-slate-100/80 border-slate-200 opacity-65'}`}>
                      <div className="text-3xl mb-1">{earned ? b.icon : '🔒'}</div>
                      <div className="text-sm font-extrabold text-slate-900">{b.name}</div>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-snug">{b.desc}</p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Export / Import Save Code (Move Progress Between Phones) */}
            <section className="bg-white rounded-3xl p-4 border-2 border-sky-200 shadow-sm space-y-3">
              <div>
                <h2 className="font-black text-slate-900 text-sm">🔄 Transfer Progress (Save Code)</h2>
                <p className="text-xs text-slate-600 mt-0.5">
                  Switching phones or browsers? Copy your Save Code and paste it on your new device—no login needed!
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  const code = encodeSaveCode(progress);
                  try {
                    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(code);
                    else {
                      const ta = document.createElement('textarea');
                      ta.value = code;
                      document.body.appendChild(ta);
                      ta.select();
                      document.execCommand('copy');
                      document.body.removeChild(ta);
                    }
                    soundEngine.correct(progress.muted);
                    setCopiedSaveCode(true);
                    setTransferMsg({ ok: true, text: 'Save Code copied! Keep it in WhatsApp/Notes to restore on another phone.' });
                    setTimeout(() => setCopiedSaveCode(false), 2500);
                  } catch {
                    setTransferMsg({ ok: true, text: `Your Save Code: ${code}` });
                  }
                }}
                className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-xs shadow-sm transition"
              >
                {copiedSaveCode ? '✅ Save Code Copied!' : '📋 Copy My Save Code'}
              </button>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={importInput}
                  onChange={(e) => { setImportInput(e.target.value); setTransferMsg(null); }}
                  placeholder="Paste AIQ1-... code here"
                  className="flex-1 min-w-0 px-3 py-2.5 rounded-xl border-2 border-slate-200 focus:border-sky-400 focus:outline-none text-xs font-semibold"
                />
                <button
                  type="button"
                  onClick={() => {
                    try {
                      const restored = decodeSaveCode(importInput);
                      setProgress((prev) => ({ ...prev, ...restored }));
                      setTempName(restored.playerName);
                      setImportInput('');
                      soundEngine.win(progress.muted);
                      setTransferMsg({ ok: true, text: `🎉 Welcome back, ${restored.playerName}! Loaded ${restored.xp} XP & ${Object.keys(restored.completedMissions).length} missions.` });
                    } catch (err) {
                      soundEngine.wrong(progress.muted);
                      setTransferMsg({ ok: false, text: err.message || 'That Save Code looks invalid. Make sure you copied the full AIQ1-... code!' });
                    }
                  }}
                  className="shrink-0 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs"
                >
                  Load
                </button>
              </div>

              {transferMsg && (
                <p className={`text-xs font-bold p-2.5 rounded-xl ${transferMsg.ok ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-rose-50 text-rose-800 border border-rose-200'}`}>
                  {transferMsg.text}
                </p>
              )}
            </section>

            <section className="pt-2">
              <button type="button" onClick={() => setShowResetModal(true)} className="w-full py-3 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold text-xs flex items-center justify-center gap-1.5">
                <RotateCcw className="w-4 h-4" /> Reset All Progress
              </button>
            </section>
          </div>
        )}

        {/* ================= AI DICTIONARY PAGE ================= */}
        {page === 'dictionary' && (
          <div className="space-y-4">
            <div><h1 className="text-2xl font-black text-slate-900">📖 AI Dictionary</h1><p className="text-xs text-slate-600">All 21 AI terms explained in one funny line + a real-life example!</p></div>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input type="text" value={dictSearch} onChange={(e) => setDictSearch(e.target.value)} placeholder="Search AI words (e.g. RAG, tokens, embeddings)..." className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border-2 border-slate-200 focus:border-sky-400 focus:outline-none text-sm font-semibold" />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {[{ id: 'all', label: 'All (21)' }, { id: 'beginner', label: '🏝️ Beginner' }, { id: 'pro', label: '🧠 Pro' }, { id: 'ultra', label: '🌌 Ultra' }].map((tab) => (
                <button key={tab.id} type="button" onClick={() => setDictFilter(tab.id)} className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold shrink-0 transition ${dictFilter === tab.id ? 'bg-sky-500 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'}`}>
                  {tab.label}
                </button>
              ))}
            </div>
            <div className="space-y-3">
              {filteredDict.length === 0 ? (
                <div className="bg-white rounded-3xl p-6 text-center border border-slate-200 text-sm text-slate-500 font-semibold">No AI words match “{dictSearch}”. Try “RAG” or “tokens”!</div>
              ) : (
                filteredDict.map((item) => (
                  <article key={item.term} className="bg-white rounded-3xl p-4 border-2 border-slate-100 shadow-sm space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="font-black text-slate-900 text-base flex items-center gap-2"><span className="text-xl">{item.emoji}</span>{item.term}</h2>
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase ${item.island === 'beginner' ? 'bg-emerald-100 text-emerald-800' : item.island === 'pro' ? 'bg-purple-100 text-purple-800' : 'bg-indigo-900 text-cyan-200'}`}>{item.island}</span>
                    </div>
                    <p className="text-sm font-semibold text-slate-800">{item.funnyLine}</p>
                    <p className="text-xs text-slate-600 bg-sky-50 px-3 py-2 rounded-xl"><span className="font-extrabold text-sky-800">Real life:</span> {item.example}</p>
                  </article>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* ================= MODALS ================= */}
      {outOfHearts && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border-4 border-rose-300 space-y-4">
            <div className="flex justify-center"><BoltSVG mood="dizzy" upgrades={unlockedUpgrades} size={110} /></div>
            <h2 className="text-xl font-black">Bolt Needs a Quick Recharge! 🔋</h2>
            <p className="text-sm text-slate-600">You ran out of hearts—no worries! Retries are always 100% free!</p>
            <button type="button" onClick={handleFreeRetry} className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-black text-base shadow-md flex items-center justify-center gap-2"><RefreshCw className="w-5 h-5" /> Refill 3 Hearts (Free!)</button>
          </div>
        </div>
      )}

      {infoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-sm w-full p-5 text-center shadow-2xl border-2 border-slate-200 space-y-3">
            <h2 className="text-lg font-black">{infoModal.title}</h2>
            <p className="text-sm text-slate-600">{infoModal.body}</p>
            <div className="space-y-2 pt-1">
              {infoModal.actionLabel && infoModal.onAction && (
                <button type="button" onClick={infoModal.onAction} className="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm">{infoModal.actionLabel}</button>
              )}
              <button type="button" onClick={() => setInfoModal(null)} className="w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm">Got it!</button>
            </div>
          </div>
        </div>
      )}

      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-sm w-full p-5 text-center shadow-2xl border-2 border-rose-200 space-y-3">
            <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center"><AlertTriangle className="w-6 h-6" /></div>
            <h2 className="text-lg font-black">Reset All Progress?</h2>
            <p className="text-sm text-slate-600">This will clear your XP, stars, badges, and Bolt’s upgrades back to the start.</p>
            <div className="flex gap-2 pt-1">
              <button type="button" onClick={() => setShowResetModal(false)} className="flex-1 py-3 rounded-2xl bg-slate-100 text-slate-800 font-bold text-sm">Cancel</button>
              <button type="button" onClick={handleResetProgress} className="flex-1 py-3 rounded-2xl bg-rose-500 text-white font-extrabold text-sm">Yes, Reset</button>
            </div>
          </div>
        </div>
      )}

      {certLevel && (
        <CertificateModal
          level={certLevel}
          playerName={progress.playerName}
          stars={certLevel === 'ultra' ? totalUltraStars : certLevel === 'pro' ? totalProStars : totalBeginnerStars}
          maxStars={certLevel === 'ultra' ? 21 : 18}
          onClose={() => setCertLevel(null)}
        />
      )}

      {/* ================= BOTTOM MOBILE-FIRST NAV BAR ================= */}
      <nav aria-label="Main navigation" className={`fixed bottom-0 inset-x-0 z-30 backdrop-blur-md border-t px-2 py-2 ${isSpaceMode ? 'bg-slate-950/95 border-indigo-900' : 'bg-white/95 border-slate-200'}`}>
        <div className="max-w-lg mx-auto grid grid-cols-4 gap-1">
          {[
            { id: 'home', label: 'Home', Icon: Home },
            { id: 'map', label: 'Map', Icon: MapIcon },
            { id: 'dictionary', label: 'Words', Icon: BookOpen },
            { id: 'profile', label: 'Profile', Icon: User },
          ].map(({ id, label, Icon }) => {
            const active = page === id || (page === 'mission' && id === 'map');
            return (
              <button key={id} type="button" onClick={() => navigate(id)} className={`flex flex-col items-center justify-center py-1.5 rounded-2xl transition ${active ? (isSpaceMode ? 'bg-indigo-900 text-cyan-300 font-black' : 'bg-sky-100 text-sky-700 font-black') : (isSpaceMode ? 'text-slate-400 hover:bg-slate-900 font-bold' : 'text-slate-500 hover:bg-slate-100 font-bold')}`}>
                <Icon className="w-5 h-5" />
                <span className="text-[11px] mt-0.5">{label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
