import React, { useState } from "react";

const McqQuizAll = () => {
    const questions = [
        { q: "What is the capital of France?", options: ["Berlin", "Madrid", "Paris", "Rome"], answer: "Paris" },
        { q: "Which planet is known as the Red Planet?", options: ["Earth", "Mars", "Venus", "Jupiter"], answer: "Mars" },
        { q: "Who wrote 'Hamlet'?", options: ["Charles Dickens", "William Shakespeare", "Leo Tolstoy", "Mark Twain"], answer: "William Shakespeare" },
        { q: "What is the chemical symbol for water?", options: ["H2O", "O2", "CO2", "NaCl"], answer: "H2O" },
        { q: "Which is the largest mammal?", options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"], answer: "Blue Whale" },
        { q: "Who painted the Mona Lisa?", options: ["Pablo Picasso", "Leonardo da Vinci", "Vincent van Gogh", "Michelangelo"], answer: "Leonardo da Vinci" },
        { q: "What is the square root of 64?", options: ["6", "8", "10", "12"], answer: "8" },
        { q: "Which gas do plants absorb?", options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"], answer: "Carbon Dioxide" },
        { q: "Which is the fastest land animal?", options: ["Cheetah", "Tiger", "Horse", "Leopard"], answer: "Cheetah" },
        { q: "What is the capital of Japan?", options: ["Seoul", "Beijing", "Tokyo", "Bangkok"], answer: "Tokyo" },
        { q: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Pacific", "Arctic"], answer: "Pacific" },
        { q: "What is the hardest natural substance?", options: ["Gold", "Diamond", "Iron", "Platinum"], answer: "Diamond" },
        { q: "How many continents are there?", options: ["5", "6", "7", "8"], answer: "7" },
        { q: "Which is the tallest mountain?", options: ["Mount Everest", "K2", "Kangchenjunga", "Makalu"], answer: "Mount Everest" },
        { q: "Who discovered gravity?", options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei", "Nikola Tesla"], answer: "Isaac Newton" }
    ];

    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const handleSelect = (qIndex, option) => {
        setAnswers({ ...answers, [qIndex]: option });
    };

    const handleSubmit = () => {
        setSubmitted(true);
    };

    const score = Object.keys(answers).reduce(
        (total, key) => total + (answers[key] === questions[key].answer ? 1 : 0),
        0
    );

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
            <div className="bg-white shadow-2xl rounded-xl p-8 w-full">
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
                    General Knowledge Quiz
                </h1>

                {submitted ? (
                    <div className="text-center">
                        <h2 className="text-xl font-semibold mb-4">Quiz Completed!</h2>
                        <p className="text-lg">
                            Your Score: <span className="font-bold text-blue-600">{score}</span> / {questions.length}
                        </p>
                    </div>
                ) : (
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleSubmit();
                        }}
                        className="space-y-8"
                    >
                        {questions.map((q, qIndex) => (
                            <div
                                key={qIndex}
                                className="p-5 border rounded-lg shadow-sm hover:shadow-md transition-all"
                            >
                                <h2 className="font-semibold text-gray-800 mb-4">
                                    {qIndex + 1}. {q.q}
                                </h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {q.options.map((option, oIndex) => (
                                        <label
                                            key={oIndex}
                                            className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-all
                        ${answers[qIndex] === option
                                                    ? "border-blue-500 bg-blue-50"
                                                    : "border-gray-300 hover:border-blue-400"
                                                }`}
                                        >
                                            <input
                                                type="radio"
                                                name={`q${qIndex}`}
                                                value={option}
                                                checked={answers[qIndex] === option}
                                                onChange={() => handleSelect(qIndex, option)}
                                                className="w-4 h-4 text-blue-500"
                                            />
                                            <span className="text-gray-700">{option}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div className="text-right">
                            <button
                                type="submit"
                                className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600"
                            >
                                Submit Quiz
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    )
}

export default McqQuizAll;