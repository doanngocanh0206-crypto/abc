/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ArrowRight, 
  RotateCcw, 
  Trophy, 
  BookOpen, 
  Layout, 
  Code2, 
  Globe,
  ChevronRight,
  Timer
} from 'lucide-react';
import { questions, Question } from './data/questions';

type QuizState = 'landing' | 'quiz' | 'result';

export default function App() {
  const [state, setState] = useState<QuizState>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (state === 'quiz' && !isAnswered && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && !isAnswered) {
      handleAnswer(null);
    }
    return () => clearInterval(timer);
  }, [state, timeLeft, isAnswered]);

  const startQuiz = () => {
    setState('quiz');
    setCurrentQuestionIndex(0);
    setScore(0);
    setUserAnswers([]);
    setTimeLeft(30);
    setSelectedOption(null);
    setIsAnswered(false);
  };

  const handleAnswer = (optionIndex: number | null) => {
    if (isAnswered) return;
    
    setSelectedOption(optionIndex);
    setIsAnswered(true);
    
    const isCorrect = optionIndex === currentQuestion.answer;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
    
    setUserAnswers((prev) => [...prev, optionIndex]);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setTimeLeft(30);
    } else {
      setState('result');
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'HTML': return <Layout className="w-5 h-5" />;
      case 'PHP': return <Code2 className="w-5 h-5" />;
      case 'JavaScript': return <Code2 className="w-5 h-5" />;
      case 'Quản trị Website': return <Globe className="w-5 h-5" />;
      default: return <BookOpen className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-indigo-100">
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
        
        <AnimatePresence mode="wait">
          {state === 'landing' && (
            <motion.div
              key="landing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-xl shadow-indigo-200 mb-4">
                <Trophy className="w-10 h-10 text-white" />
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-900">
                  Quiz Master
                </h1>
                <p className="text-lg text-slate-600 max-w-md mx-auto">
                  Kiểm tra kiến thức của bạn về Công nghệ Web: HTML, PHP, JavaScript và Quản trị hệ thống.
                </p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto pt-8">
                {['HTML', 'PHP', 'JS', 'Admin'].map((topic) => (
                  <div key={topic} className="p-4 bg-white rounded-2xl border border-slate-200 shadow-sm">
                    <div className="text-sm font-semibold text-indigo-600">{topic}</div>
                  </div>
                ))}
              </div>

              <button
                onClick={startQuiz}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-indigo-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-600 hover:bg-indigo-700 shadow-lg shadow-indigo-200"
              >
                Bắt đầu ngay
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          )}

          {state === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                    {getCategoryIcon(currentQuestion.category)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                      {currentQuestion.category}
                    </div>
                    <div className="text-sm text-slate-500">
                      Câu hỏi {currentQuestionIndex + 1} / {questions.length}
                    </div>
                  </div>
                </div>
                
                <div className={`flex items-center space-x-2 px-4 py-2 rounded-full border ${timeLeft < 10 ? 'bg-red-50 border-red-100 text-red-600' : 'bg-white border-slate-200 text-slate-600'}`}>
                  <Timer className="w-4 h-4" />
                  <span className="font-mono font-bold">{timeLeft}s</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-indigo-600"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                />
              </div>

              {/* Question */}
              <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm space-y-8">
                <h2 className="text-2xl font-bold text-slate-900 leading-tight">
                  {currentQuestion.question}
                </h2>

                <div className="grid gap-4">
                  {currentQuestion.options.map((option, index) => {
                    let buttonClass = "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group ";
                    
                    if (!isAnswered) {
                      buttonClass += "border-slate-100 hover:border-indigo-600 hover:bg-indigo-50/50";
                    } else {
                      if (index === currentQuestion.answer) {
                        buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-900";
                      } else if (index === selectedOption) {
                        buttonClass += "border-red-500 bg-red-50 text-red-900";
                      } else {
                        buttonClass += "border-slate-100 opacity-50";
                      }
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswer(index)}
                        disabled={isAnswered}
                        className={buttonClass}
                      >
                        <span className="font-medium">{option}</span>
                        {isAnswered && index === currentQuestion.answer && (
                          <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                        )}
                        {isAnswered && index === selectedOption && index !== currentQuestion.answer && (
                          <XCircle className="w-6 h-6 text-red-500" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-end"
                >
                  <button
                    onClick={nextQuestion}
                    className="flex items-center space-x-2 px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-colors shadow-lg"
                  >
                    <span>{currentQuestionIndex === questions.length - 1 ? 'Xem kết quả' : 'Câu tiếp theo'}</span>
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {state === 'result' && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-12"
            >
              <div className="space-y-4">
                <div className="inline-flex items-center justify-center w-24 h-24 bg-yellow-100 text-yellow-600 rounded-full mb-4">
                  <Trophy className="w-12 h-12" />
                </div>
                <h2 className="text-4xl font-bold text-slate-900">Hoàn thành!</h2>
                <p className="text-slate-600">Bạn đã hoàn thành tất cả các câu hỏi.</p>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-md mx-auto">
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="text-3xl font-bold text-indigo-600">{score}</div>
                  <div className="text-sm text-slate-500 font-medium">Điểm số</div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                  <div className="text-3xl font-bold text-indigo-600">
                    {Math.round((score / questions.length) * 100)}%
                  </div>
                  <div className="text-sm text-slate-500 font-medium">Tỷ lệ đúng</div>
                </div>
              </div>

              <div className="space-y-4">
                <button
                  onClick={startQuiz}
                  className="flex items-center justify-center space-x-2 w-full max-w-xs mx-auto px-8 py-4 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Làm lại Quiz</span>
                </button>
                <button
                  onClick={() => setState('landing')}
                  className="text-slate-500 font-medium hover:text-slate-700 transition-colors"
                >
                  Quay lại trang chủ
                </button>
              </div>

              <div className="pt-12 text-left space-y-6">
                <h3 className="text-xl font-bold text-slate-900">Chi tiết bài làm</h3>
                <div className="space-y-4">
                  {questions.map((q, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-start space-x-4">
                      <div className={`mt-1 p-1 rounded-full ${userAnswers[idx] === q.answer ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        {userAnswers[idx] === q.answer ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 space-y-2">
                        <p className="font-medium text-slate-800">{q.question}</p>
                        <div className="text-sm">
                          <span className="text-slate-500">Đáp án của bạn: </span>
                          <span className={userAnswers[idx] === q.answer ? 'text-emerald-600 font-bold' : 'text-red-600 font-bold'}>
                            {userAnswers[idx] !== null ? q.options[userAnswers[idx]!] : 'Không trả lời'}
                          </span>
                        </div>
                        {userAnswers[idx] !== q.answer && (
                          <div className="text-sm">
                            <span className="text-slate-500">Đáp án đúng: </span>
                            <span className="text-emerald-600 font-bold">{q.options[q.answer]}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
