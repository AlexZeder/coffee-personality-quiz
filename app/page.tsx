"use client";

import { useState } from "react";

type Personality = "Bold Adventurer" | "Sweet Enthusiast" | "Social Butterfly" | "Indulgent Treat";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "It's Saturday morning. What are you doing?",
    answers: [
      { emoji: "🏔️", text: "Already on a hike - sunrise waits for no one", personality: "Bold Adventurer" },
      { emoji: "🥂", text: "Brunch with friends - the more the merrier", personality: "Social Butterfly" },
      { emoji: "🍫", text: "Still in bed with snacks and Netflix", personality: "Indulgent Treat" },
      { emoji: "🍰", text: "Trying that new bakery everyone's talking about", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "You're planning a vacation. What's the vibe?",
    answers: [
      { emoji: "🌋", text: "Somewhere intense - volcano hike, deep sea diving", personality: "Bold Adventurer" },
      { emoji: "🎉", text: "Wherever my friends are going", personality: "Social Butterfly" },
      { emoji: "🏖️", text: "All-inclusive resort with unlimited dessert buffet", personality: "Indulgent Treat" },
      { emoji: "🗼", text: "A charming city with the best pastry shops", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "Pick your ideal Friday night:",
    answers: [
      { emoji: "🎤", text: "Spontaneous karaoke with strangers", personality: "Bold Adventurer" },
      { emoji: "🍕", text: "Dinner party at a friend's place", personality: "Social Butterfly" },
      { emoji: "🛁", text: "Bubble bath, candles, fancy chocolate", personality: "Indulgent Treat" },
      { emoji: "🧁", text: "Baking something sweet while watching a rom-com", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "What's your go-to comfort food?",
    answers: [
      { emoji: "🌶️", text: "The spiciest thing on the menu", personality: "Bold Adventurer" },
      { emoji: "🫕", text: "Anything shared - tapas, fondue, family style", personality: "Social Butterfly" },
      { emoji: "🍰", text: "A giant slice of cake, no regrets", personality: "Indulgent Treat" },
      { emoji: "🍦", text: "Ice cream with ALL the toppings", personality: "Sweet Enthusiast" },
    ],
  },
  {
    question: "How do people describe you?",
    answers: [
      { emoji: "🔥", text: '"Always up for anything"', personality: "Bold Adventurer" },
      { emoji: "💬", text: '"The one who brings everyone together"', personality: "Social Butterfly" },
      { emoji: "✨", text: '"Knows how to treat themselves"', personality: "Indulgent Treat" },
      { emoji: "🌸", text: '"Has the biggest sweet tooth I\'ve ever seen"', personality: "Sweet Enthusiast" },
    ],
  },
];

const personalityDetails: Record<Personality, { tagline: string; coffee: string; color: string }> = {
  "Bold Adventurer": {
    tagline: "You live for intensity",
    coffee: "Double Espresso",
    color: "#e74c3c",
  },
  "Sweet Enthusiast": {
    tagline: "Life's too short for bitter",
    coffee: "Caramel Latte",
    color: "#f39c12",
  },
  "Social Butterfly": {
    tagline: "Coffee is better with company",
    coffee: "Cappuccino",
    color: "#3498db",
  },
  "Indulgent Treat": {
    tagline: "Coffee is dessert",
    coffee: "Mocha with Whip",
    color: "#9b59b6",
  },
};

function calculateResults(selections: Personality[]) {
  const counts: Record<Personality, number> = {
    "Bold Adventurer": 0,
    "Sweet Enthusiast": 0,
    "Social Butterfly": 0,
    "Indulgent Treat": 0,
  };

  for (const s of selections) {
    counts[s]++;
  }

  const total = selections.length;
  const results = (Object.entries(counts) as [Personality, number][])
    .map(([personality, count]) => ({
      personality,
      percentage: Math.round((count / total) * 100),
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return results;
}

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "results">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selections, setSelections] = useState<Personality[]>([]);

  function handleAnswer(personality: Personality) {
    const newSelections = [...selections, personality];
    setSelections(newSelections);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("results");
    }
  }

  function handleRetake() {
    setScreen("welcome");
    setCurrentQuestion(0);
    setSelections([]);
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-3xl bg-white p-10 text-center shadow-2xl">
          <div className="mb-6 text-6xl">☕</div>
          <h1 className="mb-4 text-4xl font-extrabold text-gray-800">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="mb-8 text-lg text-gray-500">
            Answer 5 fun questions and discover your perfect Basecamp Coffee match!
          </p>
          <button
            onClick={() => setScreen("quiz")}
            className="rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-teal-400 px-10 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];
    const progress = ((currentQuestion) / questions.length) * 100;

    return (
      <div className="flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-lg rounded-3xl bg-white p-10 shadow-2xl">
          {/* Progress Bar */}
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-gray-400">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>
          <div className="mb-8 h-3 w-full overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-teal-400 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Question */}
          <h2 className="mb-6 text-2xl font-extrabold text-gray-800">
            {q.question}
          </h2>

          {/* Answer Options */}
          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality)}
                className="flex items-center gap-3 rounded-2xl border-2 border-gray-100 bg-gray-50 px-5 py-4 text-left text-base font-semibold text-gray-700 shadow-sm transition-all hover:-translate-y-1 hover:border-pink-300 hover:bg-pink-50 hover:shadow-md cursor-pointer"
              >
                <span className="text-2xl">{answer.emoji}</span>
                <span>{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Results Screen
  const results = calculateResults(selections);
  const topResult = results[0];
  const topDetails = personalityDetails[topResult.personality];

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-lg rounded-3xl bg-white p-10 shadow-2xl">
        <div className="mb-2 text-center text-5xl">☕</div>
        <h2 className="mb-1 text-center text-2xl font-extrabold text-gray-800">
          You&apos;re a...
        </h2>

        {/* Top Result */}
        <div
          className="mb-6 rounded-2xl p-6 text-center text-white"
          style={{ backgroundColor: topDetails.color }}
        >
          <h3 className="mb-1 text-3xl font-extrabold">{topResult.personality}</h3>
          <p className="mb-2 text-lg italic opacity-90">&ldquo;{topDetails.tagline}&rdquo;</p>
          <p className="text-base font-bold">
            Your drink: {topDetails.coffee}
          </p>
          <p className="mt-1 text-4xl font-extrabold">{topResult.percentage}%</p>
        </div>

        {/* All Results */}
        <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-400">
          Full Breakdown
        </h4>
        <div className="mb-8 flex flex-col gap-3">
          {results.map((result) => {
            const details = personalityDetails[result.personality];
            return (
              <div key={result.personality} className="flex items-center gap-3">
                <div className="w-full">
                  <div className="mb-1 flex items-center justify-between text-sm font-semibold text-gray-700">
                    <span>{result.personality}</span>
                    <span className="text-gray-400">{result.percentage}% &middot; {details.coffee}</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${result.percentage}%`,
                        backgroundColor: details.color,
                      }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Retake Button */}
        <div className="text-center">
          <button
            onClick={handleRetake}
            className="rounded-full bg-gradient-to-r from-pink-500 via-yellow-400 to-teal-400 px-10 py-4 text-lg font-bold text-white shadow-lg transition-transform hover:scale-105 cursor-pointer"
          >
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
