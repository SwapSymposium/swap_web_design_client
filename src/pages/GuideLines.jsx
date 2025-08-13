import React from "react";
import { FaClock, FaTimesCircle, FaTrophy, FaLaptopCode, FaCheckCircle } from "react-icons/fa";

function GuideLines() {
    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center py-10 px-10">
            <div className="w-full  bg-white shadow-lg rounded-xl p-8 md:p-12">
                {/* Header */}
                <h1 className="text-3xl font-bold text-green-700 mb-6 text-center">
                    Competition Guidelines
                </h1>
                <p className="text-gray-600 text-center mb-10">
                    Please read the rules carefully before participating.
                </p>

                {/* Section: Round 1 */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold text-green-600 mb-4 flex items-center gap-2">
                        <FaClock className="text-green-500" /> Round 1 – Quiz
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Contains MCQs, visual-based, and interactive questions from:
                            <ul className="list-disc pl-6">
                                <li>HTML, CSS, JavaScript basics</li>
                                <li>Web Design principles & UI/UX</li>
                                <li>Current web trends</li>
                            </ul>
                        </li>
                        <li>Time limit: 20 minutes</li>
                        <li>Negative marking: -0.5 for each wrong answer</li>
                        <li>Top scorers qualify for Round 2</li>
                    </ul>
                </div>

                {/* Section: Round 2 */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold text-green-600 mb-4 flex items-center gap-2">
                        <FaLaptopCode className="text-green-500" /> Round 2 – Reverse Engineering Challenge
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Recreate a reference design using HTML, CSS, and optional JavaScript</li>
                        <li>Time limit: 50 minutes (40 mins base design + 10 mins modification)</li>
                        <li>Mystery modification will be revealed halfway through</li>
                        <li>No pre-built templates allowed</li>
                        <li>Frameworks allowed only if specified beforehand</li>
                        <li>Internet access limited to documentation sites (MDN, W3Schools)</li>
                        <li>Final submission must include:
                            <ul className="list-disc pl-6">
                                <li>HTML, CSS, JS files</li>
                                <li>Linked assets (images, fonts)</li>
                            </ul>
                        </li>
                    </ul>
                </div>

                {/* Section: Scoring */}
                <div className="mb-10">
                    <h2 className="text-2xl font-semibold text-green-600 mb-4 flex items-center gap-2">
                        <FaTrophy className="text-green-500" /> Scoring & Tie-Breakers
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Round 1: Based on quiz score</li>
                        <li>Round 2: Based on:
                            <ul className="list-disc pl-6">
                                <li>Accuracy to reference design (15 pts)</li>
                                <li>Responsiveness (5 pts)</li>
                                <li>Code cleanliness (5 pts)</li>
                                <li>Execution of modification (5 pts)</li>
                            </ul>
                        </li>
                        <li>In case of a tie:
                            <ul className="list-disc pl-6">
                                <li>First preference: Higher Round 2 score</li>
                                <li>Second preference: Bonus coding challenge</li>
                            </ul>
                        </li>
                    </ul>
                </div>

                {/* Section: Disqualification */}
                <div>
                    <h2 className="text-2xl font-semibold text-red-600 mb-4 flex items-center gap-2">
                        <FaTimesCircle className="text-red-500" /> Disqualification Conditions
                    </h2>
                    <ul className="list-disc pl-6 text-gray-700 space-y-2">
                        <li>Plagiarism detected in code</li>
                        <li>Disrespectful behavior towards participants or organizers</li>
                        <li>Failure to submit work within the given time</li>
                    </ul>
                </div>

                {/* Footer */}
                <div className="mt-10 text-center">
                    <p className="text-gray-500 text-sm flex justify-center items-center gap-2">
                        <FaCheckCircle className="text-green-500" /> Good luck to all participants!
                    </p>
                </div>
            </div>
        </div>
    );
}

export default GuideLines;
