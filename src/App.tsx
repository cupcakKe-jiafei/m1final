import React, { useState, useEffect } from "react";
import {
  BookOpen,
  CheckCircle,
  XCircle,
  ArrowRight,
  ArrowLeft,
  Star,
  Clock,
  Calendar,
  MessageCircle,
  RotateCcw,
  Home,
  Award,
  Briefcase,
  Smile,
  Plane,
  Sun,
  MapPin,
  Coffee,
  Layers,
} from "lucide-react";

// --- Data & Content ---

const GRAMMAR_TOPICS = [
  {
    id: "past-verbs",
    category: "grammar",
    title: "Past Simple: Verbs",
    description: "Regular (-ed) and Irregular verbs.",
    icon: <Clock className="w-6 h-6" />,
    color: "bg-emerald-100 text-emerald-700 border-emerald-300",
    lesson: {
      intro: "Use the Past Simple for finished actions in the past.",
      sections: [
        {
          title: "Regular Verbs",
          content: "Most verbs are regular. You normally add -ed to the verb.",
          examples: [
            "She started school at nine o'clock.",
            "I played football yesterday.",
          ],
        },
        {
          title: "Irregular Verbs",
          content:
            "Some verbs are irregular. They have different forms and spellings. You need to memorize them!",
          examples: [
            "come → came",
            "do → did",
            "give → gave",
            "go → went",
            "have → had",
            "see → saw",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "She ___ (start) school at 9:00.",
        answer: "started",
        type: "text",
      },
      {
        question: "He ___ (have) lunch at 12:30.",
        answer: "had",
        type: "text",
      },
      {
        question: "They ___ (go) to the park yesterday.",
        answer: "went",
        type: "text",
      },
      {
        question: "I ___ (see) my friend at the mall.",
        answer: "saw",
        type: "text",
      },
      {
        question: "We ___ (play) tennis last week.",
        answer: "played",
        type: "text",
      },
    ],
  },
  {
    id: "past-forms",
    category: "grammar",
    title: "Past Simple: Negatives & Questions",
    description: "Using 'did' and 'didn't'.",
    icon: <MessageCircle className="w-6 h-6" />,
    color: "bg-emerald-100 text-emerald-700 border-emerald-300",
    lesson: {
      intro:
        "When making negatives or questions in the Past Simple, we use the helping verb 'did'.",
      sections: [
        {
          title: "Negative Form",
          content:
            "Use didn't (did not) + infinitive (base verb). Do NOT change the main verb to past tense.",
          examples: [
            <span>
              They didn't{" "}
              <strong className="text-emerald-600 bg-emerald-100 px-1 rounded border border-emerald-200">
                do
              </strong>{" "}
              their homework.
            </span>,
            <span>
              I didn't{" "}
              <strong className="text-emerald-600 bg-emerald-100 px-1 rounded border border-emerald-200">
                go
              </strong>{" "}
              to the party.
            </span>,
          ],
        },
        {
          title: "Questions",
          content: "Use Did + subject + infinitive?",
          examples: [
            "Did you understand the exercise? (Yes, I did.)",
            "Did she have dinner? (No, she didn't.)",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "They ___ (not / do) their homework.",
        answer: "didn't do",
        type: "text",
      },
      {
        question: "___ you ___ (have) dinner?",
        answer: "Did / have",
        options: ["Did / had", "Did / have", "Do / have"],
        type: "choice",
      },
      {
        question: "I ___ (not / see) him yesterday.",
        answer: "didn't see",
        type: "text",
      },
      {
        question: "___ she ___ (go) to school?",
        answer: "Did / go",
        options: ["Did / went", "Does / go", "Did / go"],
        type: "choice",
      },
    ],
  },
  {
    id: "past-time",
    category: "grammar",
    title: "Past Time Expressions",
    description: "Words used to talk about the past.",
    icon: <Calendar className="w-6 h-6" />,
    color: "bg-emerald-100 text-emerald-700 border-emerald-300",
    lesson: {
      intro: "Specific phrases tell us when something happened in the past.",
      sections: [
        {
          title: "Common Expressions",
          content: "We use these at the end or beginning of sentences.",
          examples: [
            "five years ago",
            "in 2010",
            "when I was eight",
            "at the age of nine",
            "last night / last week",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "I started school five years ___.",
        answer: "ago",
        type: "text",
      },
      { question: "I met him ___ 2010.", answer: "in", type: "text" },
      {
        question: "___ the age of nine, I learned to swim.",
        answer: "At",
        type: "text",
      },
      {
        question: "___ I was eight, we moved house.",
        answer: "When",
        type: "text",
      },
    ],
  },
  {
    id: "future-will",
    category: "grammar",
    title: "Future: Will for Predictions",
    description: "Predicting what you think will happen.",
    icon: <Star className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-700 border-blue-300",
    lesson: {
      intro: "Use 'will' or 'won't' to make predictions about the future.",
      sections: [
        {
          title: "Form",
          content: "will / won't + infinitive (without to)",
          examples: [
            "Aeroplanes will be bigger.",
            "People won't travel by car.",
          ],
        },
        {
          title: "Questions",
          content: "(Question word) + will + subject + infinitive",
          examples: [
            "Will people go on holiday in 2050?",
            "What will it cost?",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "Cars ___ (be) faster in the future.",
        answer: "will be",
        type: "text",
      },
      {
        question: "People ___ (not / travel) by train.",
        answer: "won't travel",
        type: "text",
      },
      {
        question: "___ it ___ (rain) tomorrow?",
        answer: "Will / rain",
        options: ["Will / rains", "Will / rain", "Is / rain"],
        type: "choice",
      },
      {
        question: "Robots ___ (do) our housework.",
        answer: "will do",
        type: "text",
      },
    ],
  },
  {
    id: "future-going-to",
    category: "grammar",
    title: "Future: Going to",
    description: "Talking about plans and intentions.",
    icon: <ArrowRight className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-700 border-blue-300",
    lesson: {
      intro: "Use 'going to' when you have already decided to do something.",
      sections: [
        {
          title: "Form",
          content: "subject + be (am/is/are) + going to + infinitive",
          examples: [
            "They're going to meet and play games.",
            "Nina isn't going to go to the concert.",
          ],
        },
        {
          title: "Questions",
          content: "What are you going to do this summer?",
          examples: ["Are you going to go on holiday? (Yes, I am.)"],
        },
      ],
    },
    quiz: [
      {
        question: "I ___ (buy) a new bike next week.",
        answer: "am going to buy",
        type: "text",
      },
      {
        question: "Nina ___ (not / go) to the concert.",
        answer: "isn't going to go",
        type: "text",
      },
      {
        question: "What ___ you ___ (do) this summer?",
        answer: "are / going to do",
        options: ["are / going to do", "will / do", "do / going to do"],
        type: "choice",
      },
      {
        question: "They ___ (play) football later.",
        answer: "are going to play",
        type: "text",
      },
    ],
  },
  {
    id: "future-present-cont",
    category: "grammar",
    title: "Future: Present Continuous",
    description: "Fixed arrangements and appointments.",
    icon: <CheckCircle className="w-6 h-6" />,
    color: "bg-blue-100 text-blue-700 border-blue-300",
    lesson: {
      intro:
        "Use the present continuous for fixed arrangements (date and time is set).",
      sections: [
        {
          title: "Examples",
          content: "It looks like 'now', but we use a future time word.",
          examples: [
            "We're meeting at the bus station at 8:00.",
            "We aren't going on holiday this year.",
            "What are you doing on Saturday?",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "We ___ (meet) at 8:00 tomorrow.",
        answer: "are meeting",
        type: "text",
      },
      {
        question: "I ___ (not / go) on holiday this year.",
        answer: "am not going",
        type: "text",
      },
      {
        question: "What ___ you ___ (do) on Saturday?",
        answer: "are / doing",
        options: ["are / do", "are / doing", "will / doing"],
        type: "choice",
      },
    ],
  },
];

const VOCAB_TOPICS = [
  {
    id: "vocab-jobs",
    category: "vocab",
    title: "Jobs & Professions",
    description: "Words for different types of work.",
    icon: <Briefcase className="w-6 h-6" />,
    color: "bg-violet-100 text-violet-700 border-violet-300",
    lesson: {
      intro: "Learn the names of different jobs people do.",
      sections: [
        {
          title: "Word List",
          content: "Study these spelling and meanings.",
          type: "list",
          examples: [
            "accountant, actor, artist",
            "businessman, businesswoman",
            "chef, dentist, doctor",
            "engineer, journalist, lawyer",
            "manager, mechanic, nurse",
            "photographer, pilot, police officer",
            "receptionist, sales assistant",
            "scientist, singer, taxi driver",
            "teacher, waiter, web designer",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "Someone who cooks food in a restaurant is a ___.",
        answer: "chef",
        type: "text",
      },
      {
        question: "Someone who fixes cars is a ___.",
        answer: "mechanic",
        type: "text",
      },
      {
        question: "Someone who flies a plane is a ___.",
        answer: "pilot",
        type: "text",
      },
      {
        question:
          "Someone who works in a hospital and helps sick people is a ___.",
        answer: "nurse",
        options: ["nurse", "actor", "teacher"],
        type: "choice",
      },
      {
        question: "A person who designs websites is a ___.",
        answer: "web designer",
        type: "text",
      },
    ],
  },
  {
    id: "vocab-adjectives",
    category: "vocab",
    title: "Describing People",
    description: "Adjectives for personality and character.",
    icon: <Smile className="w-6 h-6" />,
    color: "bg-violet-100 text-violet-700 border-violet-300",
    lesson: {
      intro: "Use these adjectives to describe what people are like.",
      sections: [
        {
          title: "Adjectives List",
          content: "Positive and negative descriptions.",
          type: "list",
          examples: [
            "careful ↔ careless",
            "friendly ↔ unfriendly",
            "kind ↔ unkind",
            "polite ↔ rude",
            "generous (gives things freely)",
            "lazy (doesn't like working)",
            "normal, special, talented",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "Someone who gives presents and helps people is ___.",
        answer: "generous",
        type: "text",
      },
      {
        question: "The opposite of 'polite' is ___.",
        answer: "rude",
        type: "text",
      },
      {
        question: "Someone who is good at painting or music is ___.",
        answer: "talented",
        type: "text",
      },
      {
        question: "Someone who drops things and makes mistakes is ___.",
        answer: "careless",
        options: ["careful", "careless", "special"],
        type: "choice",
      },
    ],
  },
  {
    id: "vocab-holidays",
    category: "vocab",
    title: "Holidays & Places",
    description: "Types of holidays and where to stay.",
    icon: <Plane className="w-6 h-6" />,
    color: "bg-amber-100 text-amber-700 border-amber-300",
    lesson: {
      intro: "Vocabulary for planning a trip.",
      sections: [
        {
          title: "Types of Holiday",
          content: "Phrases starting with 'go'...",
          examples: [
            "go camping, go skiing",
            "go on a city break",
            "go on a walking/water sports holiday",
            "go to a theme park resort",
            "go to the beach",
          ],
        },
        {
          title: "Places to Stay",
          content: "Accommodation types.",
          examples: [
            "apartment, B & B (Bed & Breakfast)",
            "campsite, country cottage",
            "hotel, youth hostel",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "If you sleep in a tent, you go ___.",
        answer: "camping",
        type: "text",
      },
      {
        question:
          "A holiday where you visit a big city for a few days is a ___.",
        answer: "city break",
        options: ["city break", "beach holiday", "skiing"],
        type: "choice",
      },
      {
        question: "A cheap place to stay for young people is a ___.",
        answer: "youth hostel",
        type: "text",
      },
      { question: "You need snow to go ___.", answer: "skiing", type: "text" },
    ],
  },
  {
    id: "vocab-activities",
    category: "vocab",
    title: "Holiday Activities",
    description: "Facilities and fun things to do.",
    icon: <Sun className="w-6 h-6" />,
    color: "bg-amber-100 text-amber-700 border-amber-300",
    lesson: {
      intro: "What you can find and do on holiday.",
      sections: [
        {
          title: "Facilities",
          content: "Things a hotel or town might have.",
          examples: [
            "bike hire, car park",
            "games room, gym, swimming pool",
            "garden, picnic area",
          ],
        },
        {
          title: "Activities",
          content: "Things to do.",
          examples: [
            "go for a: bike ride, pizza, walk",
            "go on a: bus tour, day trip",
            "go sightseeing, go to a concert",
            "hang out with friends, have a barbecue",
            "sunbathe, visit a museum/family",
          ],
        },
      ],
    },
    quiz: [
      {
        question: "Looking at famous buildings in a city is called ___.",
        answer: "sightseeing",
        type: "text",
      },
      {
        question: "Lying in the sun to get a tan is called ___.",
        answer: "sunbathing",
        options: ["sunbathing", "swimming", "camping"],
        type: "choice",
      },
      {
        question: "A place where you can rent a bicycle is called ___.",
        answer: "bike hire",
        type: "text",
      },
      {
        question: "Cooking food outside on a fire is having a ___.",
        answer: "barbecue",
        type: "text",
      },
    ],
  },
];

// --- Components ---

const Header = () => (
  <header className="bg-white shadow-sm p-4 sticky top-0 z-10">
    <div className="max-w-4xl mx-auto flex items-center justify-between">
      <div className="flex items-center space-x-2">
        <BookOpen className="text-emerald-500 w-8 h-8" />
        <h1 className="text-2xl font-bold text-gray-800 tracking-tight">
          English<span className="text-emerald-500">Master</span>{" "}
          <span className="text-sm font-normal text-gray-500 ml-2">
            Grade 7
          </span>
        </h1>
      </div>
    </div>
  </header>
);

const TabSwitcher = ({ activeTab, onSwitch }) => (
  <div className="flex justify-center mb-8 px-4">
    <div className="bg-white p-1 rounded-2xl shadow-md border border-gray-100 inline-flex">
      <button
        onClick={() => onSwitch("grammar")}
        className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 flex items-center ${
          activeTab === "grammar"
            ? "bg-emerald-500 text-white shadow-md"
            : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
        }`}
      >
        <Layers className="w-5 h-5 mr-2" /> Grammar
      </button>
      <button
        onClick={() => onSwitch("vocab")}
        className={`px-8 py-3 rounded-xl font-bold transition-all duration-300 flex items-center ${
          activeTab === "vocab"
            ? "bg-violet-500 text-white shadow-md"
            : "text-gray-500 hover:text-gray-800 hover:bg-gray-50"
        }`}
      >
        <BookOpen className="w-5 h-5 mr-2" /> Vocabulary
      </button>
    </div>
  </div>
);

const Menu = ({ activeTab, onSelectTopic }) => {
  const topics = activeTab === "grammar" ? GRAMMAR_TOPICS : VOCAB_TOPICS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 animate-fade-in max-w-6xl mx-auto">
      {topics.map((topic) => (
        <button
          key={topic.id}
          onClick={() => onSelectTopic(topic)}
          className={`relative overflow-hidden group p-6 rounded-2xl border-2 text-left transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg ${topic.color} bg-opacity-30 border-opacity-50 hover:bg-opacity-50 bg-white`}
        >
          <div className="flex justify-between items-start mb-4">
            <div
              className={`p-3 rounded-full bg-white bg-opacity-80 shadow-sm`}
            >
              {topic.icon}
            </div>
          </div>
          <h3 className="text-xl font-bold mb-2 text-gray-800">
            {topic.title}
          </h3>
          <p className="text-sm text-gray-600 font-medium opacity-90">
            {topic.description}
          </p>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-50 transition-opacity" />
        </button>
      ))}
    </div>
  );
};

const Lesson = ({ topic, onStartQuiz, onBack }) => (
  <div className="max-w-3xl mx-auto p-6 animate-slide-up">
    <button
      onClick={onBack}
      className="mb-6 flex items-center text-gray-500 hover:text-gray-800 transition-colors"
    >
      <ArrowLeft className="w-5 h-5 mr-1" /> Back to Menu
    </button>

    <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
      <div
        className={`p-8 ${
          topic.color.replace("text-", "bg-").split(" ")[0]
        } bg-opacity-20`}
      >
        <div className="flex items-center space-x-4 mb-4">
          <div className="p-3 bg-white rounded-full shadow-md text-gray-700">
            {topic.icon}
          </div>
          <h2 className="text-3xl font-bold text-gray-800">{topic.title}</h2>
        </div>
        <p className="text-lg text-gray-700 font-medium italic">
          {topic.lesson.intro}
        </p>
      </div>

      <div className="p-8 space-y-8">
        {topic.lesson.sections.map((section, idx) => (
          <div
            key={idx}
            className="bg-slate-50 rounded-xl p-6 border border-slate-100"
          >
            <h3
              className={`text-xl font-bold mb-3 ${
                topic.category === "vocab"
                  ? "text-violet-600"
                  : "text-emerald-600"
              }`}
            >
              {section.title}
            </h3>
            <p className="text-gray-700 mb-4 leading-relaxed">
              {section.content}
            </p>
            {section.examples && (
              <div
                className={`bg-white rounded-lg p-4 border-l-4 shadow-sm ${
                  topic.category === "vocab"
                    ? "border-amber-400"
                    : "border-blue-400"
                }`}
              >
                <h4
                  className={`text-xs font-bold uppercase tracking-wide mb-2 ${
                    topic.category === "vocab"
                      ? "text-amber-500"
                      : "text-blue-400"
                  }`}
                >
                  {section.type === "list" ? "Word Bank" : "Examples"}
                </h4>
                <div
                  className={`${
                    section.type === "list"
                      ? "grid grid-cols-1 sm:grid-cols-2 gap-2"
                      : "space-y-2"
                  }`}
                >
                  {section.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="text-gray-800 font-medium flex items-start"
                    >
                      <span
                        className={`mr-2 ${
                          topic.category === "vocab"
                            ? "text-amber-500"
                            : "text-blue-500"
                        }`}
                      >
                        •
                      </span>
                      {ex}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-8 bg-gray-50 border-t border-gray-100 flex justify-center">
        <button
          onClick={onStartQuiz}
          className={`${
            topic.category === "vocab"
              ? "bg-violet-500 hover:bg-violet-600"
              : "bg-emerald-500 hover:bg-emerald-600"
          } text-white font-bold py-4 px-12 rounded-full shadow-lg transform transition hover:scale-105 flex items-center text-lg`}
        >
          Practice Now <ArrowRight className="ml-2 w-6 h-6" />
        </button>
      </div>
    </div>
  </div>
);

const Quiz = ({ topic, onFinish, onBack }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);

  const question = topic.quiz[currentQuestion];

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (showFeedback) return;

    let correct = false;
    // For Vocab, we can be a bit more lenient with case, but generally same logic
    if (question.type === "text") {
      correct = userInput
        .trim()
        .toLowerCase()
        .includes(question.answer.toLowerCase());
    } else {
      correct = selectedOption === question.answer;
    }

    setIsCorrect(correct);
    if (correct) setScore(score + 1);
    setShowFeedback(true);
  };

  const handleNext = () => {
    setShowFeedback(false);
    setUserInput("");
    setSelectedOption(null);
    if (currentQuestion < topic.quiz.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      onFinish(score + (isCorrect ? 0 : 0));
    }
  };

  const progress = (currentQuestion / topic.quiz.length) * 100;
  const themeColor = topic.category === "vocab" ? "violet" : "emerald";
  const progressColor =
    topic.category === "vocab" ? "bg-violet-500" : "bg-emerald-500";

  return (
    <div className="max-w-2xl mx-auto p-6 animate-fade-in">
      <button
        onClick={onBack}
        className="mb-4 flex items-center text-gray-500 hover:text-gray-800 text-sm"
      >
        <ArrowLeft className="w-4 h-4 mr-1" /> Quit Quiz
      </button>

      <div className="mb-6">
        <div className="flex justify-between text-sm font-bold text-gray-500 mb-2">
          <span>
            Question {currentQuestion + 1} of {topic.quiz.length}
          </span>
          <span>Score: {score}</span>
        </div>
        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${progressColor} transition-all duration-500 ease-out`}
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 min-h-[400px] flex flex-col justify-between">
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-8 leading-snug">
            {question.question.includes("___")
              ? question.question.split("___").map((part, i, arr) => (
                  <React.Fragment key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span className="inline-block w-24 border-b-4 border-gray-300 mx-2 relative top-1">
                        {showFeedback && (
                          <span
                            className={`absolute -top-8 left-0 w-full text-center text-sm font-bold ${
                              isCorrect
                                ? `text-${themeColor}-500`
                                : "text-red-500"
                            }`}
                          >
                            {question.answer}
                          </span>
                        )}
                      </span>
                    )}
                  </React.Fragment>
                ))
              : question.question}
          </h3>

          {!showFeedback && (
            <div className="space-y-4">
              {question.type === "text" ? (
                <form onSubmit={handleSubmit}>
                  <input
                    type="text"
                    value={userInput}
                    onChange={(e) => setUserInput(e.target.value)}
                    placeholder="Type answer here..."
                    className={`w-full p-4 text-xl border-2 border-gray-200 rounded-xl focus:border-${themeColor}-500 focus:outline-none transition-colors`}
                    autoFocus
                  />
                </form>
              ) : (
                <div className="grid gap-3">
                  {question.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedOption(opt)}
                      className={`p-4 text-left rounded-xl border-2 font-medium transition-all ${
                        selectedOption === opt
                          ? `border-${themeColor}-500 bg-${themeColor}-50 text-${themeColor}-800`
                          : "border-gray-100 hover:border-gray-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {showFeedback && (
            <div
              className={`p-4 rounded-xl flex items-center ${
                isCorrect
                  ? `bg-${themeColor}-50 text-${themeColor}-800`
                  : "bg-red-50 text-red-800"
              } animate-bounce-short`}
            >
              {isCorrect ? (
                <CheckCircle className="w-8 h-8 mr-3" />
              ) : (
                <XCircle className="w-8 h-8 mr-3" />
              )}
              <div>
                <p className="font-bold text-lg">
                  {isCorrect ? "Correct!" : "Oops!"}
                </p>
                {!isCorrect && (
                  <p className="text-sm opacity-90">
                    The correct answer is: <strong>{question.answer}</strong>
                  </p>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex justify-end">
          {!showFeedback ? (
            <button
              onClick={handleSubmit}
              disabled={question.type === "text" ? !userInput : !selectedOption}
              className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              Check Answer
            </button>
          ) : (
            <button
              onClick={handleNext}
              className={`bg-${themeColor}-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-${themeColor}-600 transition-all flex items-center`}
            >
              {currentQuestion < topic.quiz.length - 1
                ? "Next Question"
                : "See Results"}{" "}
              <ArrowRight className="ml-2 w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

const Results = ({ score, total, onRetry, onHome }) => {
  const percentage = Math.round((score / total) * 100);
  let message = "";
  if (percentage === 100) message = "Perfect! Amazing skills!";
  else if (percentage >= 75) message = "Great job! You know your stuff.";
  else if (percentage >= 50) message = "Good effort! Keep practicing.";
  else message = "Don't give up! Review the lesson and try again.";

  return (
    <div className="max-w-md mx-auto p-6 text-center animate-slide-up">
      <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
        <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Award className="w-12 h-12 text-yellow-500" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Quiz Complete!
        </h2>
        <p className="text-gray-500 mb-8">{message}</p>

        <div className="text-6xl font-black text-gray-800 mb-2">
          {score}/{total}
        </div>
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">
          Score
        </p>

        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full py-4 rounded-xl bg-gray-800 text-white font-bold hover:bg-gray-900 transition flex justify-center items-center"
          >
            <RotateCcw className="w-5 h-5 mr-2" /> Try Again
          </button>
          <button
            onClick={onHome}
            className="w-full py-4 rounded-xl bg-gray-100 text-gray-700 font-bold hover:bg-gray-200 transition flex justify-center items-center"
          >
            <Home className="w-5 h-5 mr-2" /> Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [view, setView] = useState("menu"); // menu, lesson, quiz, results
  const [activeTab, setActiveTab] = useState("grammar"); // grammar, vocab
  const [activeTopic, setActiveTopic] = useState(null);
  const [finalScore, setFinalScore] = useState(0);

  const handleSelectTopic = (topic) => {
    setActiveTopic(topic);
    setView("lesson");
  };

  const handleStartQuiz = () => {
    setView("quiz");
  };

  const handleFinishQuiz = (score) => {
    setFinalScore(score);
    setView("results");
  };

  const handleHome = () => {
    setView("menu");
    setActiveTopic(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes bounceShort { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
        .animate-fade-in { animation: fadeIn 0.5s ease-out; }
        .animate-slide-up { animation: slideUp 0.5s ease-out; }
        .animate-bounce-short { animation: bounceShort 0.5s ease-in-out; }
      `}</style>

      <Header />

      <main className="container mx-auto py-8">
        {view === "menu" && (
          <>
            <TabSwitcher activeTab={activeTab} onSwitch={setActiveTab} />
            <Menu activeTab={activeTab} onSelectTopic={handleSelectTopic} />
          </>
        )}

        {view === "lesson" && activeTopic && (
          <Lesson
            topic={activeTopic}
            onStartQuiz={handleStartQuiz}
            onBack={handleHome}
          />
        )}

        {view === "quiz" && activeTopic && (
          <Quiz
            topic={activeTopic}
            onFinish={handleFinishQuiz}
            onBack={handleHome}
          />
        )}

        {view === "results" && activeTopic && (
          <Results
            score={finalScore}
            total={activeTopic.quiz.length}
            onRetry={handleStartQuiz}
            onHome={handleHome}
          />
        )}
      </main>
    </div>
  );
}
