// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import { getAttempt, saveAnswer, submitQuiz } from "../api/quizApi";
// import QuizTimer from "../components/quiz/QuizTimer";
// import QuizProgress from "../components/quiz/QuizProgress";
// import QuizQuestion from "../components/quiz/QuizQuestion";

// export default function QuizAttempt() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const [attempt, setAttempt] = useState(null);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [savingQuestion, setSavingQuestion] = useState(null);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   /*
//   |--------------------------------------------------------------------------
//   | Load Attempt
//   |--------------------------------------------------------------------------
//   */

//   const loadAttempt = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await getAttempt(id);

//       const data = response.data;

//       /*
//       |--------------------------------------------------------------------------
//       | Attempt already finished
//       |--------------------------------------------------------------------------
//       */

//       if (data.status === "submitted" || data.status === "expired") {
//         navigate(`/quiz-results/${data.id}`, {
//           replace: true,
//         });

//         return;
//       }

//       setAttempt(data);

//       /*
//       |--------------------------------------------------------------------------
//       | Restore previously saved answers
//       |--------------------------------------------------------------------------
//       */

//       const restoredAnswers = {};

//       (data.questions || []).forEach((question) => {
//         restoredAnswers[question.id] = question.selected_option_ids || [];
//       });

//       setAnswers(restoredAnswers);
//     } catch (err) {
//       const message =
//         err.response?.data?.message || "Unable to load quiz attempt.";

//       setError(message);
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   }, [id, navigate]);

//   useEffect(() => {
//     loadAttempt();
//   }, [loadAttempt]);

//   /*
//   |--------------------------------------------------------------------------
//   | Answer Count
//   |--------------------------------------------------------------------------
//   */

//   const answeredQuestions = useMemo(() => {
//     return Object.values(answers).filter(
//       (selectedIds) => selectedIds && selectedIds.length > 0,
//     ).length;
//   }, [answers]);

//   /*
//   |--------------------------------------------------------------------------
//   | Save Answer
//   |--------------------------------------------------------------------------
//   */

//   const handleAnswer = async (questionId, selectedOptionIds) => {
//     if (submitting || savingQuestion === questionId) {
//       return;
//     }

//     /*
//     |--------------------------------------------------------------------------
//     | Update UI immediately
//     |--------------------------------------------------------------------------
//     */

//     setAnswers((current) => ({
//       ...current,
//       [questionId]: selectedOptionIds,
//     }));

//     try {
//       setSavingQuestion(questionId);

//       await saveAnswer(id, {
//         quiz_question_id: questionId,
//         selected_option_ids: selectedOptionIds,
//       });
//     } catch (err) {
//       const message = err.response?.data?.message || "Unable to save answer.";

//       toast.error(message);

//       /*
//       |--------------------------------------------------------------------------
//       | Reload server state if saving failed
//       |--------------------------------------------------------------------------
//       */

//       await loadAttempt();
//     } finally {
//       setSavingQuestion(null);
//     }
//   };

//   /*
//   |--------------------------------------------------------------------------
//   | Submit Quiz
//   |--------------------------------------------------------------------------
//   */

//   const handleSubmit = useCallback(
//     async (automatic = false) => {
//       if (submitting) {
//         return;
//       }

//       try {
//         setSubmitting(true);

//         const response = await submitQuiz(id);

//         toast.success(
//           automatic
//             ? "Time is up. Quiz submitted automatically."
//             : "Quiz submitted successfully.",
//         );

//         navigate(`/quiz-results/${response.data.id}`, {
//           replace: true,
//         });
//       } catch (err) {
//         const status = err.response?.status;

//         /*
//         |--------------------------------------------------------------------------
//         | Time expired on server
//         |--------------------------------------------------------------------------
//         */

//         if (status === 409) {
//           toast.error(err.response?.data?.message || "Quiz time has expired.");

//           navigate(`/quiz-results/${id}`, {
//             replace: true,
//           });

//           return;
//         }

//         toast.error(err.response?.data?.message || "Unable to submit quiz.");
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [id, navigate, submitting],
//   );

//   /*
//   |--------------------------------------------------------------------------
//   | Timer Expired
//   |--------------------------------------------------------------------------
//   */

//   const handleTimeUp = useCallback(() => {
//     if (!submitting) {
//       handleSubmit(true);
//     }
//   }, [handleSubmit, submitting]);

//   /*
//   |--------------------------------------------------------------------------
//   | Loading
//   |--------------------------------------------------------------------------
//   */

//   if (loading) {
//     return (
//       <div className="py-[80px] text-center">
//         <div className="mx-auto h-[35px] w-[35px] animate-spin rounded-full border-[3px] border-[#ddd] border-t-[#727CB6]" />

//         <p className="mt-[15px] text-[14px] text-[#888]">
//           Loading quiz attempt...
//         </p>
//       </div>
//     );
//   }

//   /*
//   |--------------------------------------------------------------------------
//   | Error
//   |--------------------------------------------------------------------------
//   */

//   if (error || !attempt) {
//     return (
//       <div className="mx-auto max-w-3xl px-5 py-16 text-center">
//         <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
//           <h2 className="text-xl font-bold text-red-600">
//             Unable to load quiz
//           </h2>

//           <p className="mt-2 text-sm text-red-500">
//             {error || "Quiz attempt could not be loaded."}
//           </p>

//           <button
//             type="button"
//             onClick={() => navigate("/quizzes")}
//             className="mt-6 rounded-lg bg-[#727CB6] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95]"
//           >
//             Back to Quizzes
//           </button>
//         </div>
//       </div>
//     );
//   }

//   const questions = attempt.questions || [];

//   return (
//     <div className="bg-[#f8f8fa]">
//       <div className="mx-auto max-w-7xl px-5 py-8">
//         {/* Header */}

//         <div className="mb-8">
//           <p className="text-sm font-medium text-[#727CB6]">Quiz Attempt</p>

//           <h1 className="mt-1 text-2xl font-bold text-[#333] md:text-3xl">
//             {attempt.quiz?.title}
//           </h1>

//           <p className="mt-2 text-sm text-[#888]">
//             Answer all questions and submit before the timer expires.
//           </p>
//         </div>

//         {/* Top information */}

//         <div className="grid gap-5 md:grid-cols-2">
//           <QuizTimer
//             remainingSeconds={attempt.remaining_seconds}
//             onTimeUp={handleTimeUp}
//           />

//           <QuizProgress
//             totalQuestions={questions.length}
//             answeredQuestions={answeredQuestions}
//           />
//         </div>

//         {/* Questions */}

//         <div className="mt-8 space-y-6">
//           {questions.map((question, index) => (
//             <QuizQuestion
//               key={question.id}
//               question={question}
//               questionNumber={index + 1}
//               selectedOptionIds={answers[question.id] || []}
//               onAnswer={handleAnswer}
//               disabled={submitting || savingQuestion === question.id}
//             />
//           ))}
//         </div>

//         {/* Bottom submit */}

//         <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#e5e5e5] bg-white p-5 shadow-sm sm:flex-row">
//           <div>
//             <p className="text-sm font-semibold text-[#333]">
//               {answeredQuestions} of {questions.length} questions answered
//             </p>

//             <p className="mt-1 text-xs text-[#999]">
//               You can submit even if some questions are unanswered.
//             </p>
//           </div>

//           <button
//             type="button"
//             disabled={submitting || savingQuestion !== null}
//             onClick={() => handleSubmit(false)}
//             className="w-full rounded-lg bg-[#727CB6] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#505B95] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
//           >
//             {submitting ? "Submitting..." : "Submit Quiz"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// import { useCallback, useEffect, useMemo, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import { getAttempt, saveAnswer, submitQuiz } from "../api/quizApi";
// import QuizTimer from "../components/quiz/QuizTimer";
// import QuizProgress from "../components/quiz/QuizProgress";
// import QuizQuestion from "../components/quiz/QuizQuestion";

// export default function QuizAttempt({
//   attemptId: embeddedAttemptId,
//   embedded = false,
//   onResult,
//   onExit,
// }) {
//   const { id: routeAttemptId } = useParams();
//   const id = embedded ? embeddedAttemptId : routeAttemptId;
//   const navigate = useNavigate();

//   const [attempt, setAttempt] = useState(null);
//   const [answers, setAnswers] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [savingQuestion, setSavingQuestion] = useState(null);
//   const [submitting, setSubmitting] = useState(false);
//   const [error, setError] = useState("");

//   const loadAttempt = useCallback(async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const response = await getAttempt(id);
//       const data = response.data;

//       if (data.status === "submitted" || data.status === "expired") {
//         if (embedded && onResult) {
//           onResult(data.id);
//         } else {
//           navigate(`/quiz-results/${data.id}`, { replace: true });
//         }
//         return;
//       }

//       setAttempt(data);

//       const restoredAnswers = {};

//       (data.questions || []).forEach((question) => {
//         restoredAnswers[question.id] = question.selected_option_ids || [];
//       });

//       setAnswers(restoredAnswers);
//     } catch (err) {
//       const message =
//         err.response?.data?.message || "Unable to load quiz attempt.";

//       setError(message);
//       toast.error(message);
//     } finally {
//       setLoading(false);
//     }
//   }, [id, navigate, embedded, onResult]);

//   useEffect(() => {
//     loadAttempt();
//   }, [loadAttempt]);

//   const answeredQuestions = useMemo(() => {
//     return Object.values(answers).filter(
//       (selectedIds) => selectedIds && selectedIds.length > 0,
//     ).length;
//   }, [answers]);

//   const handleAnswer = async (questionId, selectedOptionIds) => {
//     if (submitting || savingQuestion === questionId) {
//       return;
//     }

//     setAnswers((current) => ({
//       ...current,
//       [questionId]: selectedOptionIds,
//     }));

//     try {
//       setSavingQuestion(questionId);

//       await saveAnswer(id, {
//         quiz_question_id: questionId,
//         selected_option_ids: selectedOptionIds,
//       });
//     } catch (err) {
//       const message = err.response?.data?.message || "Unable to save answer.";

//       toast.error(message);
//       await loadAttempt();
//     } finally {
//       setSavingQuestion(null);
//     }
//   };

//   const handleSubmit = useCallback(
//     async (automatic = false) => {
//       if (submitting) {
//         return;
//       }

//       try {
//         setSubmitting(true);

//         const response = await submitQuiz(id);

//         toast.success(
//           automatic
//             ? "Time is up. Quiz submitted automatically."
//             : "Quiz submitted successfully.",
//         );

//         const resultAttemptId = response?.data?.id || id;

//         if (embedded && onResult) {
//           onResult(resultAttemptId);
//         } else {
//           navigate(`/quiz-results/${resultAttemptId}`, {
//             replace: true,
//           });
//         }
//       } catch (err) {
//         const status = err.response?.status;

//         if (status === 409) {
//           toast.error(err.response?.data?.message || "Quiz time has expired.");

//           if (embedded && onResult) {
//             onResult(id);
//           } else {
//             navigate(`/quiz-results/${id}`, { replace: true });
//           }

//           return;
//         }

//         toast.error(err.response?.data?.message || "Unable to submit quiz.");
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [id, navigate, submitting, embedded, onResult],
//   );

//   const handleTimeUp = useCallback(() => {
//     if (!submitting) {
//       handleSubmit(true);
//     }
//   }, [handleSubmit, submitting]);

//   if (loading) {
//     return (
//       <div className="py-[80px] text-center">
//         <div className="mx-auto h-[35px] w-[35px] animate-spin rounded-full border-[3px] border-[#ddd] border-t-[#727CB6]" />
//         <p className="mt-[15px] text-[14px] text-[#888]">
//           Loading quiz attempt...
//         </p>
//       </div>
//     );
//   }

//   if (error || !attempt) {
//     return (
//       <div className="mx-auto max-w-3xl px-5 py-16 text-center">
//         <div className="rounded-2xl border border-red-100 bg-red-50 p-8">
//           <h2 className="text-xl font-bold text-red-600">
//             Unable to load quiz
//           </h2>

//           <p className="mt-2 text-sm text-red-500">
//             {error || "Quiz attempt could not be loaded."}
//           </p>

//           {embedded ? (
//             <button
//               type="button"
//               onClick={onExit}
//               className="mt-6 rounded-lg bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white"
//             >
//               Back to Lesson
//             </button>
//           ) : (
//             <button
//               type="button"
//               onClick={() => navigate("/quizzes")}
//               className="mt-6 rounded-lg bg-[#2563eb] px-5 py-3 text-sm font-semibold text-white"
//             >
//               Back to Quizzes
//             </button>
//           )}
//         </div>
//       </div>
//     );
//   }

//   const questions = attempt.questions || [];

//   return (
//     <div className="bg-[#f8faff]">
//       <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8">
//         {embedded && (
//           <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 pb-4">
//             <div>
//               <p className="text-xs font-semibold uppercase tracking-wide text-[#2563eb]">
//                 Course Assessment
//               </p>
//               <p className="mt-1 text-sm text-gray-500">
//                 Complete your quiz and submit your answers.
//               </p>
//             </div>

//             <button
//               type="button"
//               onClick={onExit}
//               disabled={submitting}
//               className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
//             >
//               ← Back to Lesson
//             </button>
//           </div>
//         )}

//         <div className="mb-8">
//           <p className="text-sm font-medium text-[#2563eb]">Quiz Attempt</p>
//           <h1 className="mt-1 text-2xl font-bold text-gray-800 md:text-3xl">
//             {attempt.quiz?.title || "Quiz"}
//           </h1>
//           <p className="mt-2 text-sm text-gray-500">
//             Answer all questions and submit before the timer expires.
//           </p>
//         </div>

//         <div className="grid gap-5 md:grid-cols-2">
//           <QuizTimer
//             remainingSeconds={attempt.remaining_seconds}
//             onTimeUp={handleTimeUp}
//           />

//           <QuizProgress
//             totalQuestions={questions.length}
//             answeredQuestions={answeredQuestions}
//           />
//         </div>

//         <div className="mt-8 space-y-6">
//           {questions.map((question, index) => (
//             <QuizQuestion
//               key={question.id}
//               question={question}
//               questionNumber={index + 1}
//               selectedOptionIds={answers[question.id] || []}
//               onAnswer={handleAnswer}
//               disabled={submitting || savingQuestion === question.id}
//             />
//           ))}
//         </div>

//         <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row">
//           <div>
//             <p className="text-sm font-semibold text-gray-800">
//               {answeredQuestions} of {questions.length} questions answered
//             </p>
//             <p className="mt-1 text-xs text-gray-500">
//               You can submit even if some questions are unanswered.
//             </p>
//           </div>

//           <button
//             type="button"
//             disabled={submitting || savingQuestion !== null}
//             onClick={() => handleSubmit(false)}
//             className="w-full rounded-lg bg-[#2563eb] px-7 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
//           >
//             {submitting ? "Submitting..." : "Submit Quiz"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getAttempt, saveAnswer, submitQuiz } from "../api/quizApi";
import QuizTimer from "../components/quiz/QuizTimer";
import QuizProgress from "../components/quiz/QuizProgress";
import QuizQuestion from "../components/quiz/QuizQuestion";

export default function QuizAttempt({
  attemptId: embeddedAttemptId,
  embedded = false,
  onResult,
  onExit,
}) {
  const { id: routeAttemptId } = useParams();
  const id = embedded ? embeddedAttemptId : routeAttemptId;
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState(null);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingQuestion, setSavingQuestion] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadAttempt = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError("");
      const response = await getAttempt(id);
      const data = response.data;

      if (data.status === "submitted" || data.status === "expired") {
        if (embedded && onResult) onResult(data.id);
        else navigate(`/quiz-results/${data.id}`, { replace: true });
        return;
      }

      setAttempt(data);
      const restoredAnswers = {};
      (data.questions || []).forEach((question) => {
        restoredAnswers[question.id] = question.selected_option_ids || [];
      });
      setAnswers(restoredAnswers);
      setCurrentIndex(0);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load quiz attempt.");
    } finally {
      setLoading(false);
    }
  }, [id, navigate, embedded, onResult]);

  useEffect(() => {
    loadAttempt();
  }, [loadAttempt]);

  const questions = attempt?.questions || [];
  const currentQuestion = questions[currentIndex];
  const answeredQuestions = useMemo(
    () => Object.values(answers).filter((selected) => selected?.length > 0).length,
    [answers],
  );

  const handleAnswer = async (questionId, selectedOptionIds) => {
    if (submitting || savingQuestion === questionId) return;
    setAnswers((current) => ({ ...current, [questionId]: selectedOptionIds }));
    setError("");
    try {
      setSavingQuestion(questionId);
      await saveAnswer(id, {
        quiz_question_id: questionId,
        selected_option_ids: selectedOptionIds,
      });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to save your answer. Please try again.");
      await loadAttempt();
    } finally {
      setSavingQuestion(null);
    }
  };

  const handleSubmit = useCallback(async (automatic = false) => {
    if (submitting) return;
    try {
      setSubmitting(true);
      setError("");
      const response = await submitQuiz(id);
      const resultAttemptId = response?.data?.id || id;
      if (embedded && onResult) onResult(resultAttemptId);
      else navigate(`/quiz-results/${resultAttemptId}`, { replace: true });
    } catch (err) {
      if (err.response?.status === 409) {
        if (embedded && onResult) onResult(id);
        else navigate(`/quiz-results/${id}`, { replace: true });
        return;
      }
      setError(err.response?.data?.message || (automatic ? "Time is up. We could not submit the quiz." : "Unable to submit quiz. Please try again."));
    } finally {
      setSubmitting(false);
    }
  }, [id, navigate, submitting, embedded, onResult]);

  const handleTimeUp = useCallback(() => {
    if (!submitting) handleSubmit(true);
  }, [handleSubmit, submitting]);

  if (loading) {
    return <div className="bg-white py-16 text-center"><div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" /><p className="mt-4 text-sm text-slate-500">Loading quiz attempt...</p></div>;
  }

  if (error && !attempt) {
    return <div className="mx-auto max-w-3xl px-5 py-16 text-center"><div className="rounded-2xl border border-red-200 bg-red-50 p-8"><h2 className="text-xl font-bold text-red-700">Unable to load quiz</h2><p className="mt-2 text-sm text-red-600">{error}</p>{embedded ? <button type="button" onClick={onExit} className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Back to Lesson</button> : <button type="button" onClick={() => navigate("/quizzes")} className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white">Back to Quizzes</button>}</div></div>;
  }

  if (!attempt || !currentQuestion) return null;

  return (
    <div className="bg-[#f8faff]">
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-7">
        {embedded && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-blue-600">Course Quiz</p><p className="mt-1 text-sm text-slate-500">Answer each question and submit when you are ready.</p></div><button type="button" onClick={onExit} disabled={submitting} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50">← Back to Lesson</button></div>}

        <div className="mb-5"><p className="text-sm font-medium text-blue-600">Quiz Attempt</p><h1 className="mt-1 text-2xl font-bold text-slate-800 md:text-3xl">{attempt.quiz?.title || "Quiz"}</h1></div>
        {error && <div role="alert" className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

        <div className={`grid gap-5 ${embedded ? "lg:grid-cols-[minmax(0,1fr)_280px]" : "grid-cols-1"}`}>
          <main className="min-w-0">
            <div className="mb-5 grid gap-4 sm:grid-cols-2"><QuizTimer remainingSeconds={attempt.remaining_seconds} onTimeUp={handleTimeUp} /><QuizProgress totalQuestions={questions.length} answeredQuestions={answeredQuestions} /></div>
            {embedded ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3"><span className="text-sm font-semibold text-blue-600">Question {currentIndex + 1} of {questions.length}</span><span className="text-xs text-slate-500">{answers[currentQuestion.id]?.length ? "Answered" : "Not answered"}</span></div>
                <QuizQuestion key={currentQuestion.id} question={currentQuestion} questionNumber={currentIndex + 1} selectedOptionIds={answers[currentQuestion.id] || []} onAnswer={handleAnswer} disabled={submitting || savingQuestion === currentQuestion.id} />
                {savingQuestion === currentQuestion.id && <p className="mt-3 text-xs text-blue-600">Saving answer...</p>}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  <button type="button" onClick={() => setCurrentIndex((index) => Math.max(0, index - 1))} disabled={currentIndex === 0 || submitting} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40">← Previous</button>
                  {currentIndex < questions.length - 1 ? <button type="button" onClick={() => setCurrentIndex((index) => Math.min(questions.length - 1, index + 1))} disabled={submitting} className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50">Next →</button> : <button type="button" onClick={() => handleSubmit(false)} disabled={submitting || savingQuestion !== null} className="rounded-lg bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">{submitting ? "Submitting..." : "Submit Quiz"}</button>}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {questions.map((question, index) => (
                  <QuizQuestion key={question.id} question={question} questionNumber={index + 1} selectedOptionIds={answers[question.id] || []} onAnswer={handleAnswer} disabled={submitting || savingQuestion === question.id} />
                ))}
                <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row">
                  <p className="text-sm font-semibold text-slate-700">{answeredQuestions} of {questions.length} questions answered</p>
                  <button type="button" onClick={() => handleSubmit(false)} disabled={submitting || savingQuestion !== null} className="w-full rounded-lg bg-blue-600 px-7 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50 sm:w-auto">{submitting ? "Submitting..." : "Submit Quiz"}</button>
                </div>
              </div>
            )}
          </main>

          {embedded && <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-bold text-slate-800">Question Navigation</h2><span className="text-xs text-slate-500">{answeredQuestions}/{questions.length}</span></div>
            <div className="grid grid-cols-5 gap-2 sm:grid-cols-8 lg:grid-cols-4">
              {questions.map((question, index) => {
                const answered = Boolean(answers[question.id]?.length);
                const active = index === currentIndex;
                return <button key={question.id} type="button" onClick={() => setCurrentIndex(index)} aria-label={`Go to question ${index + 1}${answered ? ", answered" : ", not answered"}`} aria-current={active ? "step" : undefined} className={`relative flex h-10 items-center justify-center rounded-lg border text-sm font-bold transition ${active ? "border-blue-600 bg-blue-600 text-white" : answered ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-slate-200 bg-slate-50 text-slate-600 hover:border-blue-300"}`}>{index + 1}</button>;
              })}
            </div>
            <div className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-500"><p><span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-blue-600" />Current question</p><p><span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-emerald-500" />Answered</p><p><span className="mr-2 inline-block h-2.5 w-2.5 rounded-sm bg-slate-300" />Not answered</p></div>
            <p className="mt-4 text-xs text-slate-500">You can move between questions before submitting. Unanswered questions are allowed.</p>
          </aside>}
        </div>
      </div>
    </div>
  );
}
