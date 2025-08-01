import { useState } from 'react';
import { ChevronRight, RotateCcw, Users } from 'lucide-react';

interface Answer {
  text: string;
  group: 'Matthieu' | 'Rebeca' | 'Saoul' | 'Other';
}

interface Question {
  id: number;
  text: string;
  answers: Answer[];
}

interface GroupScores {
  Matthieu: number;
  Rebeca: number;
  Saoul: number;
  Other: number;
}

const questions: Question[] = [
  {
    id: 1,
    text: "Which is your favorite flower ?",
    answers: [
      { text: "Peony", group: "Rebeca" },
      { text: "Tulip", group: "Saoul" },
      { text: "Roses", group: "Matthieu" },
      { text: "Sunflower", group: "Other" }
    ]
  },
  {
    id: 2,
    text: "What's your approach to solving problems?",
    answers: [
      { text: "Analyze all data before making a decision", group: "Matthieu" },
      { text: "Try to understand alone and ask after an opinion", group: "Rebeca" },
      { text: "Trust your instincts and act quickly", group: "Saoul" },
      { text: "Sleep on it and see how you feel tomorrow", group: "Other" }
    ]
  },
  {
    id: 3,
    text: "In a group project, you typically:",
    answers: [
      { text: "Take charge of research and planning", group: "Saoul" },
      { text: "Coordinate between team members", group: "Matthieu" },
      { text: "Generate creative ideas and solutions", group: "Rebeca" },
      { text: "Support others and help where needed", group: "Other" }
    ]
  },
  {
    id: 4,
    text: "Your ideal vacation would be:",
    answers: [
      { text: "Parties on the beach", group: "Matthieu" },
      { text: "Sport in the nature", group: "Rebeca" },
      { text: "Hiking in mountains", group: "Saoul" },
      { text: "Laying under the sun on the beach", group: "Other" }
    ]
  },
  {
    id: 5,
    text: "When learning something new, you prefer to:",
    answers: [
      { text: "Read extensively and take detailed notes", group: "Matthieu" },
      { text: "Join a class or study group", group: "Other" },
      { text: "Dive in and learn by doing", group: "Saoul" },
      { text: "Watch tutorials at your own pace", group: "Rebeca" }
    ]
  },
  {
    id: 6,
    text: "Your friends would describe you as:",
    answers: [
      { text: "Thoughtful and wise", group: "Matthieu" },
      { text: "Warm and friendly", group: "Other" },
      { text: "Energetic, crazy and spontaneous", group: "Rebeca" },
      { text: "Encouraging and adaptable", group: "Saoul" }
    ]
  },
  {
    id: 7,
    text: "In stressful situations, you tend to:",
    answers: [
      { text: "Step back and analyze the situation", group: "Matthieu" },
      { text: "Stay alone and try to figure-out", group: "Rebeca" },
      { text: "Face the challenge head-on", group: "Saoul" },
      { text: "Find ways to stay calm and centered", group: "Other" }
    ]
  },
  {
    id: 8,
    text: "Which is your favorite food ?",
    answers: [
      { text: "Charcuterie board", group: "Matthieu" },
      { text: "Sushi", group: "Rebeca" },
      { text: "Rice and salmon", group: "Saoul" },
      { text: "Pizza", group: "Other" }
    ]
  },
  {
    id: 9,
    text: "If you would be an animal, you will be:",
    answers: [
      { text: "Wolf", group: "Matthieu" },
      { text: "Tiger", group: "Rebeca" },
      { text: "Horse", group: "Saoul" },
      { text: "Cat", group: "Other" }
    ]
  },
  {
    id: 10,
    text: "Your communication style is:",
    answers: [
      { text: "Passionate and technical", group: "Matthieu" },
      { text: "Professional and creative", group: "Rebeca" },
      { text: "Direct and calm", group: "Saoul" },
      { text: "Gentle and shy", group: "Other" }
    ]
  }
];

const groupDescriptions = {
  Matthieu: {
    title: "Analyst and Perfectionist - Matthieu's Type",
    description: "You are thoughtful, analytical, and value knowledge above all. Like Matthieu, you approach life with careful consideration, preferring to understand the 'why' behind everything. You're the person others turn to for well-researched advice and deep insights. Your methodical nature and love for learning make you a natural problem-solver who brings clarity to complex situations.",
    traits: ["Analytical", "Thoughtful", "Knowledge-seeking", "Methodical", "Wise"]
  },
  Rebeca: {
    title: "Creative and Challenger - Rebeca's Type",
    description: "You are creative, social, and loyal on human connections. Like Rebeca, you have a natural ability to bring people together and create harmony in groups. You're empathetic, supportive, and find joy during the sport and spend time in the nature with animals. Your collaborative spirit and emotional intelligence make you a natural leader who inspires through encouragement and understanding.",
    traits: ["Social", "Empathetic", "Confrontational", "Supportive", "Inspiring"]
  },
  Saoul: {
    title: "The Adventurer - Saoul's Type",
    description: "You are energetic, spontaneous, and always ready for the next adventure. Like Saul, you trust your instincts and aren't afraid to take risks. You bring excitement and creativity to everything you do, inspiring others to step out of their comfort zones. Your bold spirit and innovative thinking make you a natural catalyst for change and growth.",
    traits: ["Energetic", "Spontaneous", "Romantic", "Bold", "Innovative"]
  },
  Other: {
    title: "Investigator - Balanced Type",
    description: "You are grounded, consistent, and deeply reliable. Like Daniel, you value routine and find comfort in the familiar. Your thoughtful approach and calm presence bring a sense of stability to those around you. While others chase novelty, you find meaning in the everyday and beauty in simplicity. Your quiet strength and dependable nature make you someone people can truly count on.You are grounded, consistent, and deeply reliable. Like Daniel, you value routine and find comfort in the familiar. Your thoughtful approach and calm presence bring a sense of stability to those around you. While others chase novelty, you find meaning in the everyday and beauty in simplicity. Your quiet strength and dependable nature make you someone people can truly count on.",
    traits: ["Analytical", "Private", "Balanced", "Independent", "Reserved"]
  }
};

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<GroupScores>({
    Matthieu: 0,
    Rebeca: 0,
    Saoul: 0,
    Other: 0
  });
  const [showResults, setShowResults] = useState(false);
  const [showTiebreaker, setShowTiebreaker] = useState(false);
  const [tiedGroups, setTiedGroups] = useState<string[]>([]);
  const [tiebreakerQuestion, setTiebreakerQuestion] = useState<Question | null>(null);
  const [finalResult, setFinalResult] = useState<string>('');
  const [isStarted, setIsStarted] = useState(false);

  const handleAnswer = (selectedAnswer: Answer) => {
    const newScores = {
      ...scores,
      [selectedAnswer.group]: scores[selectedAnswer.group] + 1
    };
    setScores(newScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      checkForTies(newScores);
    }
  };

  const checkForTies = (finalScores: GroupScores) => {
    const maxScore = Math.max(...Object.values(finalScores));
    const winners = Object.entries(finalScores)
      .filter(([score]) => score === maxScore)
      .map(([group]) => group);

    if (winners.length > 1) {
      setTiedGroups(winners);
      createTiebreakerQuestion(winners);
      setShowTiebreaker(true);
    } else {
      setFinalResult(winners[0]);
      setShowResults(true);
    }
  };

  const createTiebreakerQuestion = (tiedGroups: string[]) => {
    const tiebreakerAnswers: Answer[] = tiedGroups.map(group => ({
      text: getTiebreakerText(group),
      group: group as 'Matthieu' | 'Rebeca' | 'Saoul' | 'Other'
    }));

    const tiebreaker: Question = {
      id: 999,
      text: "Which statement resonates most with you?",
      answers: tiebreakerAnswers
    };

    setTiebreakerQuestion(tiebreaker);
  };

  const getTiebreakerText = (group: string): string => {
    const texts = {
      Matthieu: "I prefer to think things through completely before acting",
      Rebeca: "I find my greatest joy in connecting with and helping others",
      Saoul: "I believe in following my passion and taking bold actions",
      Other: "I value balance and harmony in all aspects of life"
    };
    return texts[group as keyof typeof texts] || "";
  };

  const handleTiebreakerAnswer = (selectedAnswer: Answer) => {
    setFinalResult(selectedAnswer.group);
    setShowTiebreaker(false);
    setShowResults(true);
  };

  const resetTest = () => {
    setCurrentQuestion(0);
    setScores({ Matthieu: 0, Rebeca: 0, Saoul: 0, Other: 0 });
    setShowResults(false);
    setShowTiebreaker(false);
    setTiedGroups([]);
    setTiebreakerQuestion(null);
    setFinalResult('');
    setIsStarted(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  if (!isStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <Users className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">MORS Personality Test</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Discover your unique personality type through 10 carefully crafted questions. 
            This test will help you understand your natural tendencies and communication style compared with your best classmates.
          </p>
          <button
            onClick={() => setIsStarted(true)}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Start Test
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  if (showResults) {
    const result = groupDescriptions[finalResult as keyof typeof groupDescriptions];
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8 max-w-2xl w-full">
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{result.title}</h1>
            <p className="text-gray-600 leading-relaxed mb-6">{result.description}</p>
            
            <div className="bg-gray-50 rounded-2xl p-6 mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Your Key Traits:</h3>
              <div className="flex flex-wrap gap-2 justify-center">
                {result.traits.map((trait, index) => (
                  <span 
                    key={index}
                    className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>
          </div>
          
          <button
            onClick={resetTest}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 text-white py-4 px-8 rounded-2xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-5 h-5" />
            Take Test Again
          </button>
        </div>
      </div>
    );
  }

  const currentQ = showTiebreaker ? tiebreakerQuestion : questions[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4">
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-6 sm:p-8 max-w-2xl w-full">
        {!showTiebreaker && (
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">Progress</span>
              <span className="text-sm font-medium text-gray-600">
                {currentQuestion + 1} of {questions.length}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        )}

        {showTiebreaker && (
          <div className="mb-6 text-center">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-4">
              Tiebreaker Question
            </div>
          </div>
        )}

        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-6 leading-tight">
            {currentQ?.text}
          </h2>
          
          <div className="space-y-3">
            {currentQ?.answers.map((answer, index) => (
              <button
                key={index}
                onClick={() => showTiebreaker ? handleTiebreakerAnswer(answer) : handleAnswer(answer)}
                className="w-full text-left p-4 sm:p-6 bg-white border-2 border-gray-100 rounded-2xl hover:border-indigo-300 hover:shadow-lg transform hover:scale-102 transition-all duration-300 group"
              >
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center mr-4 group-hover:scale-110 transition-transform duration-300">
                    <span className="text-white font-semibold text-sm">
                      {String.fromCharCode(65 + index)}
                    </span>
                  </div>
                  <span className="text-gray-700 font-medium text-base sm:text-lg">
                    {answer.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;