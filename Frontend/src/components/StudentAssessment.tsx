/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { ArrowLeft, Timer, Bolt, Lightbulb, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { QuizQuestion } from '../types';
import { ASSESSMENT_QUESTIONS } from '../data';

interface StudentAssessmentProps {
  onBackToDashboard: () => void;
}

export default function StudentAssessment({ onBackToDashboard }: StudentAssessmentProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>(ASSESSMENT_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<'A' | 'B' | 'C' | 'D' | null>('C'); // Pre-selected 'C' from mockup image
  const [showHint, setShowHint] = useState(false);
  const [masteryPercent, setMasteryPercent] = useState(65); // Initial 65% from layout
  const [answeredState, setAnsweredState] = useState<'unanswered' | 'correct' | 'incorrect'>('unanswered');
  const [secondsSpent, setSecondsSpent] = useState(128); // clock timer ticking representation

  // Simple Timer ticking emulator
  useEffect(() => {
    const timerVal = setInterval(() => {
      setSecondsSpent((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timerVal);
  }, []);

  const currentQuestion = questions[currentIndex];

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  const handleSubmitAnswer = () => {
    if (!selectedOption) return;

    if (selectedOption === currentQuestion.correctAnswer) {
      setAnsweredState('correct');
      // Reward correct option by boosting mastery
      setMasteryPercent((prev) => Math.min(prev + 8, 100));
    } else {
      setAnsweredState('incorrect');
      // Reduce mastery slightly or keep same
      setMasteryPercent((prev) => Math.max(prev - 4, 0));
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setAnsweredState('unanswered');
      setShowHint(false);
    } else {
      // Completed last question
      alert('Congratulations! You have completed the Trigonometry Adaptive Assessment section.');
      onBackToDashboard();
    }
  };

  const handleSkipQuestion = () => {
    handleNextQuestion();
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between select-none">
      {/* Top Focused Section Header */}
      <header className="w-full h-16 bg-white border-b border-gray-100 px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4 text-left">
          <button
            onClick={onBackToDashboard}
            className="flex items-center justify-center w-10 h-10 rounded-full hover:bg-slate-50 border border-transparent hover:border-gray-100 transition-colors text-slate-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="hidden md:block">
            <h1 className="font-bold text-sm text-slate-800">Unit 4: Advanced Trigonometry</h1>
            <p className="text-[10px] text-gray-400 font-medium">Assessment — Section 2 of 5</p>
          </div>
        </div>

        {/* Dynamic Mastery Stat Header */}
        <div className="flex flex-col items-end gap-1 flex-1 max-w-sm ml-8 text-left">
          <div className="flex justify-between w-full mb-0.5">
            <span className="text-[10px] text-blue-600 font-bold">Current Mastery: {masteryPercent}%</span>
            <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider">
              Question {currentIndex + 8} of 12
            </span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden border border-gray-50">
            <div
              className="h-full bg-blue-600 transition-all duration-700 ease-out"
              style={{ width: `${masteryPercent}%` }}
            ></div>
          </div>
        </div>

        {/* Timer stats */}
        <div className="flex items-center gap-2 ml-6">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-gray-100 rounded-lg">
            <Timer className="w-4 h-4 text-gray-400 animate-pulse" />
            <span className="text-xs font-mono font-bold text-slate-600">{formatTimer(secondsSpent)}</span>
          </div>
        </div>
      </header>

      {/* Main Focus Content Pane */}
      <main className="flex-grow flex items-center justify-center p-6 pb-20">
        <div className="w-full max-w-2xl space-y-4">
          {/* Main Question details card */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg shadow-gray-100 text-left">
            {/* Question Card Header */}
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-[#fafbfc]">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                {currentQuestion.number}
              </span>
              <div className="flex items-center gap-1 px-2.5 py-0.5 bg-blue-50 border border-blue-100 rounded-full">
                <Bolt className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
                <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wider">
                  Level: {currentQuestion.level}
                </span>
              </div>
            </div>

            {/* Question Body */}
            <div className="p-6 md:p-8">
              <h2 className="text-base text-slate-800 font-bold leading-relaxed mb-6 font-sans">
                {currentQuestion.questionText}
              </h2>

              {/* Multiple choice selections matrix */}
              <div className="space-y-3">
                {currentQuestion.options.map((opt) => {
                  const isChecked = selectedOption === opt.key;
                  return (
                    <label
                      key={opt.key}
                      onClick={() => {
                        if (answeredState === 'unanswered') {
                          setSelectedOption(opt.key);
                        }
                      }}
                      className="group block cursor-pointer"
                    >
                      <div
                        className={`flex items-center gap-4 p-4 border rounded-xl transition-all ${
                          isChecked
                            ? 'border-blue-600 bg-blue-50/50'
                            : 'border-slate-100 hover:border-blue-600'
                        }`}
                      >
                        <div
                          className={`w-8 h-8 flex items-center justify-center rounded-lg border font-bold text-xs transition-colors ${
                            isChecked
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-slate-50 border-gray-200 group-hover:border-blue-600 group-hover:bg-white text-gray-500'
                          }`}
                        >
                          {opt.key}
                        </div>
                        <span className="text-xs text-slate-800 font-semibold">{opt.text}</span>

                        {isChecked && (
                          <div className="ml-auto text-blue-600">
                            <span className="text-xs font-bold mr-1">{answeredState === 'correct' ? 'Correct!' : answeredState === 'incorrect' ? 'Incorrect' : ''}</span>
                          </div>
                        )}
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Assessment evaluation states feedback */}
              {answeredState !== 'unanswered' && (
                <div
                  className={`mt-6 p-4 rounded-xl flex items-start gap-3 border ${
                    answeredState === 'correct'
                      ? 'bg-green-50 border-green-200 text-green-800'
                      : 'bg-red-50 border-red-200 text-red-800'
                  }`}
                >
                  {answeredState === 'correct' ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <h4 className="text-xs font-bold leading-none">
                      {answeredState === 'correct' ? 'Excellent Work!' : 'Incorrect Answer'}
                    </h4>
                    <p className="text-xs mt-1">
                      {answeredState === 'correct'
                        ? 'Your mastery has increased. Keep taking challenges to boost your overall class health index!'
                        : `The correct output is Option ${currentQuestion.correctAnswer}. Re-study materials or review the hint below.`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Collapsible / Expandable AI hint tray with soft blue glow wash */}
          {showHint && (
            <div className="bg-[#eff6ff] border border-blue-200 rounded-2xl p-5 shadow-sm text-left animate-in slide-in-from-top-4 duration-200">
              <div className="flex gap-4">
                <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-blue-700 flex items-center gap-1.5 uppercase tracking-wider">
                    AI Adaptive Hint
                  </h4>
                  <p className="text-xs text-blue-900 mt-1.5 leading-relaxed font-sans">{currentQuestion.hint}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Persistent Assessment Actions Bottom Bar */}
      <footer className="fixed bottom-0 left-0 right-0 h-20 bg-white border-t border-gray-100 px-6 flex items-center justify-between z-40">
        <div className="flex items-center gap-4 text-left">
          {/* AI Hint toggler */}
          <button
            onClick={() => {
              setShowHint(!showHint);
              // Hint triggers standard note warning
            }}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold transition-all hover:bg-blue-50 select-none ${
              showHint
                ? 'border-blue-300 bg-blue-50 text-blue-700 shadow-inner'
                : 'border-blue-100 bg-[#eff6ff] text-blue-600'
            }`}
          >
            <Lightbulb className="w-4 h-4" />
            <span>{showHint ? 'Hide Hint' : 'Show AI Hint'}</span>
          </button>
          <span className="hidden md:inline text-xs text-gray-400 italic">
            Using a hint slightly reduces mastery score index gains.
          </span>
        </div>

        <div className="flex items-center gap-3">
          {answeredState === 'unanswered' ? (
            <>
              <button
                onClick={handleSkipQuestion}
                className="px-5 py-2.5 text-xs font-semibold text-gray-500 hover:bg-slate-50 rounded-lg select-none"
              >
                Skip for now
              </button>
              <button
                onClick={handleSubmitAnswer}
                disabled={!selectedOption}
                className="px-6 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 disabled:opacity-50 shadow-md select-none transition-transform active:scale-95"
              >
                Submit Answer
              </button>
            </>
          ) : (
            <button
              onClick={handleNextQuestion}
              className="px-6 py-2.5 bg-green-600 text-white text-xs font-bold rounded-lg hover:bg-green-700 shadow-md select-none transition-transform active:scale-95"
            >
              {currentIndex < questions.length - 1 ? 'Next Question' : 'Complete Assessment'}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
