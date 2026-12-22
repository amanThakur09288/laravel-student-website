// import { useCallback, useEffect, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";

// import {
//   getAssessmentAttempt,
//   saveAssessmentAnswer,
//   submitAssessment,
// } from "../api/assessmentApi";

// import ConfirmModal from "../components/common/ConfirmModal";
// import api from "../api/axios";

// const getImageUrl = (image) => {
//   if (!image) return null;

//   const value =
//     typeof image === "string"
//       ? image
//       : image.url || image.image_url || image.path;

//   if (!value) return null;
//   if (/^https?:\/\//i.test(value)) return value;

//   const baseURL = api.defaults.baseURL?.replace(/\/$/, "") || "";
//   return `${baseURL}/${String(value).replace(/^\/+/, "")}`;
// };

// export default function AssessmentAttempt() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [attempt, setAttempt] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [remaining, setRemaining] = useState(null);
//   const [showSubmitModal, setShowSubmitModal] = useState(false);

//   const submitLock = useRef(false);

//   const loadAttempt = useCallback(async () => {
//     try {
//       setLoading(true);

//       const response = await getAssessmentAttempt(id);
//       const data = response?.data;

//       if (!data) throw new Error("Attempt data was not returned.");

//       if (data.status !== "in_progress") {
//         navigate(`/assessment-results/${id}`, { replace: true });
//         return;
//       }

//       setAttempt(data);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Unable to load assessment attempt.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [id, navigate]);

//   useEffect(() => {
//     loadAttempt();
//   }, [loadAttempt]);

//   useEffect(() => {
//     if (!attempt?.expires_at) {
//       setRemaining(null);
//       return;
//     }

//     const update = () => {
//       const seconds = Math.max(
//         0,
//         Math.floor(
//           (new Date(attempt.expires_at).getTime() - Date.now()) / 1000,
//         ),
//       );

//       setRemaining(seconds);
//     };

//     update();
//     const timer = setInterval(update, 1000);

//     return () => clearInterval(timer);
//   }, [attempt?.expires_at]);

//   const handleSubmit = useCallback(
//     async (automatic = false) => {
//       if (submitLock.current) return;

//       submitLock.current = true;
//       setSubmitting(true);

//       try {
//         await submitAssessment(id);

//         setShowSubmitModal(false);

//         toast.success(
//           automatic
//             ? "Time is up. Assessment submitted."
//             : "Assessment submitted successfully.",
//         );

//         navigate(`/assessment-results/${id}`, { replace: true });
//       } catch (error) {
//         toast.error(
//           error.response?.data?.message || "Unable to submit assessment.",
//         );

//         submitLock.current = false;
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [id, navigate],
//   );

//   useEffect(() => {
//     if (remaining === 0 && attempt?.status === "in_progress") {
//       handleSubmit(true);
//     }
//   }, [remaining, attempt?.status, handleSubmit]);

//   const handleAnswer = async (question, optionId) => {
//     const questionId = question.attempt_question_id;

//     if (submitting || saving[questionId]) return;

//     const current = question.selected_option_ids || [];

//     const isSingleChoice = [
//       "single_select",
//       "true_false",
//       "image_select",
//     ].includes(question.type);

//     const selected = isSingleChoice
//       ? current.includes(optionId)
//         ? []
//         : [optionId]
//       : current.includes(optionId)
//         ? current.filter((item) => item !== optionId)
//         : [...current, optionId];

//     setAttempt((previous) => ({
//       ...previous,
//       questions: previous.questions.map((item) =>
//         item.attempt_question_id === questionId
//           ? { ...item, selected_option_ids: selected }
//           : item,
//       ),
//     }));

//     setSaving((previous) => ({
//       ...previous,
//       [questionId]: true,
//     }));

//     try {
//       await saveAssessmentAnswer(id, {
//         attempt_question_id: questionId,
//         selected_option_ids: selected,
//       });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Unable to save answer.");
//       await loadAttempt();
//     } finally {
//       setSaving((previous) => ({
//         ...previous,
//         [questionId]: false,
//       }));
//     }
//   };

//   if (loading) {
//     return <div className="py-20 text-center">Loading your assessment...</div>;
//   }

//   if (!attempt) {
//     return (
//       <div className="py-20 text-center">
//         Assessment attempt could not be loaded.
//       </div>
//     );
//   }

//   const questions = attempt.questions || [];

//   const answered = questions.filter(
//     (question) => question.selected_option_ids?.length > 0,
//   ).length;

//   return (
//     <section className="min-h-screen bg-slate-50 px-4 py-8">
//       <div className="mx-auto max-w-4xl">
//         <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//             <div>
//               <p className="text-sm font-semibold text-blue-600">
//                 Assessment in progress
//               </p>
//               <h1 className="mt-1 text-xl font-bold text-slate-900">
//                 {attempt.assessment?.title}
//               </h1>
//             </div>

//             {remaining !== null && (
//               <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
//                 <p className="text-xs text-slate-500">Time Remaining</p>
//                 <p
//                   className={`text-2xl font-bold ${
//                     remaining <= 60 ? "text-red-600" : "text-blue-700"
//                   }`}
//                 >
//                   {String(Math.floor(remaining / 60)).padStart(2, "0")}:
//                   {String(remaining % 60).padStart(2, "0")}
//                 </p>
//               </div>
//             )}
//           </div>

//           <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
//             <span>
//               Answered: {answered} / {questions.length}
//             </span>
//             <span>{questions.length - answered} remaining</span>
//           </div>

//           <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full bg-blue-600 transition-all"
//               style={{
//                 width: questions.length
//                   ? `${(answered / questions.length) * 100}%`
//                   : "0%",
//               }}
//             />
//           </div>
//         </div>

//         <div className="space-y-5">
//           {questions.map((question, index) => {
//             const selected = question.selected_option_ids || [];

//             const questionImage = getImageUrl(
//               question.image_url || question.image || question.image_path,
//             );

//             const isMultiSelect = question.type === "multi_select";

//             return (
//               <article
//                 key={question.attempt_question_id}
//                 className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
//               >
//                 <div className="flex items-start justify-between gap-3">
//                   <h2 className="font-semibold leading-7 text-slate-900">
//                     <span className="mr-2 text-blue-600">Q{index + 1}.</span>
//                     {question.question_text}
//                   </h2>

//                   <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                     {question.marks} marks
//                   </span>
//                 </div>

//                 {(question.difficulty_level || question.difficulty_score) && (
//                   <div className="mt-3 flex flex-wrap gap-2">
//                     {question.difficulty_level && (
//                       <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
//                         {question.difficulty_level}
//                       </span>
//                     )}
//                     {question.difficulty_score && (
//                       <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
//                         Difficulty: {question.difficulty_score}/10
//                       </span>
//                     )}
//                   </div>
//                 )}

//                 {questionImage && (
//                   <img
//                     src={questionImage}
//                     alt={`Question ${index + 1}`}
//                     className="mt-5 max-h-96 w-full rounded-xl border border-slate-200 object-contain"
//                   />
//                 )}

//                 <p className="mt-3 text-xs text-slate-500">
//                   {isMultiSelect
//                     ? "Select all correct answers"
//                     : "Select one answer"}
//                 </p>

//                 <div className="mt-5 space-y-3">
//                   {(question.options || []).map((option, optionIndex) => {
//                     const isSelected = selected.includes(option.id);
//                     const optionImage = getImageUrl(
//                       option.image_url || option.image || option.image_path,
//                     );

//                     return (
//                       <button
//                         key={option.id}
//                         type="button"
//                         disabled={submitting}
//                         onClick={() => handleAnswer(question, option.id)}
//                         className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
//                           isSelected
//                             ? "border-blue-600 bg-blue-50"
//                             : "border-slate-200 hover:border-blue-300"
//                         }`}
//                       >
//                         <span
//                           className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
//                             isSelected
//                               ? "border-blue-600 bg-blue-600 text-white"
//                               : "border-slate-300 text-slate-600"
//                           }`}
//                         >
//                           {String.fromCharCode(65 + optionIndex)}
//                         </span>

//                         <span className="min-w-0 flex-1 text-sm text-slate-800">
//                           {option.option_text}
//                           {optionImage && (
//                             <img
//                               src={optionImage}
//                               alt={`Option ${optionIndex + 1}`}
//                               className="mt-3 max-h-48 rounded-lg object-contain"
//                             />
//                           )}
//                         </span>
//                       </button>
//                     );
//                   })}
//                 </div>

//                 {saving[question.attempt_question_id] && (
//                   <p className="mt-3 text-xs text-blue-600">Saving answer...</p>
//                 )}
//               </article>
//             );
//           })}
//         </div>

//         <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
//           <p className="text-sm text-slate-600">
//             Please review your answers before submitting. You cannot continue
//             this attempt after it has been submitted.
//           </p>

//           <button
//             type="button"
//             onClick={() => setShowSubmitModal(true)}
//             disabled={submitting}
//             className="mt-5 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             Submit Assessment
//           </button>
//         </div>
//       </div>

//       <ConfirmModal
//         isOpen={showSubmitModal}
//         title="Submit Assessment?"
//         message="Are you sure you want to submit your assessment? You cannot change your answers after submission."
//         confirmText="Yes, Submit"
//         cancelText="Cancel"
//         loading={submitting}
//         onCancel={() => setShowSubmitModal(false)}
//         onConfirm={() => handleSubmit(false)}
//       />
//     </section>
//   );
// }

// import { useCallback, useEffect, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";

// import {
//   getAssessmentAttempt,
//   saveAssessmentAnswer,
//   submitAssessment,
// } from "../api/assessmentApi";

// import ConfirmModal from "../components/common/ConfirmModal";
// import api from "../api/axios";

// // Seconds the student gets to return to fullscreen before auto-submit
// const FULLSCREEN_GRACE_SECONDS = 10;

// const canFullscreen =
//   typeof document !== "undefined" &&
//   !!document.documentElement.requestFullscreen;

// const getImageUrl = (image) => {
//   if (!image) return null;

//   const value =
//     typeof image === "string"
//       ? image
//       : image.url || image.image_url || image.path;

//   if (!value) return null;
//   if (/^https?:\/\//i.test(value)) return value;

//   const baseURL = api.defaults.baseURL?.replace(/\/$/, "") || "";
//   return `${baseURL}/${String(value).replace(/^\/+/, "")}`;
// };

// const Dialog = ({ icon, title, children, actions }) => (
//   <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
//     <div
//       role="dialog"
//       aria-modal="true"
//       className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
//     >
//       <div className="text-center text-4xl">{icon}</div>
//       <h3 className="mt-3 text-center text-xl font-bold text-slate-900">
//         {title}
//       </h3>
//       <div className="mt-3 text-sm leading-6 text-slate-600">{children}</div>
//       <div className="mt-6 flex flex-col gap-3">{actions}</div>
//     </div>
//   </div>
// );

// export default function AssessmentAttempt() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [attempt, setAttempt] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState({});
//   const [submitting, setSubmitting] = useState(false);
//   const [remaining, setRemaining] = useState(null);
//   const [showSubmitModal, setShowSubmitModal] = useState(false);

//   const [started, setStarted] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [showExitModal, setShowExitModal] = useState(false);
//   const [fsCountdown, setFsCountdown] = useState(null);

//   const submitLock = useRef(false);
//   const indexReady = useRef(false);
//   const examRef = useRef(null);

//   const loadAttempt = useCallback(async () => {
//     try {
//       setLoading(true);

//       const response = await getAssessmentAttempt(id);
//       const data = response?.data;

//       if (!data) throw new Error("Attempt data was not returned.");

//       if (data.status !== "in_progress") {
//         navigate(`/assessment-results/${id}`, { replace: true });
//         return;
//       }

//       // First load only: continue from the first unanswered question
//       if (!indexReady.current) {
//         indexReady.current = true;

//         const list = data.questions || [];
//         const firstOpen = list.findIndex(
//           (question) => !question.selected_option_ids?.length,
//         );

//         setCurrentIndex(
//           firstOpen === -1 ? Math.max(0, list.length - 1) : firstOpen,
//         );
//       }

//       setAttempt(data);
//     } catch (error) {
//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Unable to load assessment attempt.",
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [id, navigate]);

//   useEffect(() => {
//     loadAttempt();
//   }, [loadAttempt]);

//   useEffect(() => {
//     if (!attempt?.expires_at) {
//       setRemaining(null);
//       return;
//     }

//     const update = () => {
//       const seconds = Math.max(
//         0,
//         Math.floor(
//           (new Date(attempt.expires_at).getTime() - Date.now()) / 1000,
//         ),
//       );

//       setRemaining(seconds);
//     };

//     update();
//     const timer = setInterval(update, 1000);

//     return () => clearInterval(timer);
//   }, [attempt?.expires_at]);

//   const handleSubmit = useCallback(
//     async (automatic = false, reason) => {
//       if (submitLock.current) return;

//       submitLock.current = true;
//       setSubmitting(true);

//       try {
//         await submitAssessment(id);

//         setShowSubmitModal(false);
//         setShowExitModal(false);
//         setFsCountdown(null);

//         if (document.fullscreenElement) {
//           await document.exitFullscreen().catch(() => {});
//         }

//         toast.success(
//           reason ||
//             (automatic
//               ? "Time is up. Assessment submitted."
//               : "Assessment submitted successfully."),
//         );

//         navigate(`/assessment-results/${id}`, { replace: true });
//       } catch (error) {
//         toast.error(
//           error.response?.data?.message || "Unable to submit assessment.",
//         );

//         submitLock.current = false;
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [id, navigate],
//   );

//   useEffect(() => {
//     if (remaining === 0 && attempt?.status === "in_progress") {
//       handleSubmit(true);
//     }
//   }, [remaining, attempt?.status, handleSubmit]);

//   /*
//    * EXAM LOCK
//    * - leaving fullscreen starts a countdown, then the exam is auto-submitted
//    * - refresh / close asks for confirmation
//    * - tab switch shows a warning
//    */
//   useEffect(() => {
//     if (!started) return;

//     const onFullscreenChange = () => {
//       if (document.fullscreenElement) {
//         setFsCountdown(null);
//       } else if (!submitLock.current) {
//         setFsCountdown(FULLSCREEN_GRACE_SECONDS);
//       }
//     };

//     const onBeforeUnload = (event) => {
//       if (submitLock.current) return;
//       event.preventDefault();
//       event.returnValue = "";
//     };

//     const onVisibility = () => {
//       if (document.hidden && !submitLock.current) {
//         toast.error("Please stay on the exam tab.");
//       }
//     };

//     document.addEventListener("fullscreenchange", onFullscreenChange);
//     document.addEventListener("visibilitychange", onVisibility);
//     window.addEventListener("beforeunload", onBeforeUnload);

//     return () => {
//       document.removeEventListener("fullscreenchange", onFullscreenChange);
//       document.removeEventListener("visibilitychange", onVisibility);
//       window.removeEventListener("beforeunload", onBeforeUnload);
//     };
//   }, [started]);

//   useEffect(() => {
//     if (fsCountdown === null) return;

//     if (fsCountdown === 0) {
//       handleSubmit(true, "Exam submitted because you left fullscreen.");
//       return;
//     }

//     const timer = setTimeout(
//       () => setFsCountdown((value) => (value === null ? null : value - 1)),
//       1000,
//     );

//     return () => clearTimeout(timer);
//   }, [fsCountdown, handleSubmit]);

//   useEffect(() => {
//     examRef.current?.scrollTo(0, 0);
//   }, [currentIndex]);

//   const startExam = async () => {
//     try {
//       if (canFullscreen) await document.documentElement.requestFullscreen();
//     } catch {
//       toast.error("Please allow fullscreen to start the exam.");
//       return;
//     }

//     setStarted(true);
//   };

//   const returnToFullscreen = () =>
//     document.documentElement
//       .requestFullscreen()
//       .catch(() => toast.error("Unable to enter fullscreen."));

//   const handleAnswer = async (question, optionId) => {
//     const questionId = question.attempt_question_id;

//     if (submitting || saving[questionId]) return;

//     const current = question.selected_option_ids || [];

//     const isSingleChoice = [
//       "single_select",
//       "true_false",
//       "image_select",
//     ].includes(question.type);

//     const selected = isSingleChoice
//       ? current.includes(optionId)
//         ? []
//         : [optionId]
//       : current.includes(optionId)
//         ? current.filter((item) => item !== optionId)
//         : [...current, optionId];

//     setAttempt((previous) => ({
//       ...previous,
//       questions: previous.questions.map((item) =>
//         item.attempt_question_id === questionId
//           ? { ...item, selected_option_ids: selected }
//           : item,
//       ),
//     }));

//     setSaving((previous) => ({
//       ...previous,
//       [questionId]: true,
//     }));

//     try {
//       await saveAssessmentAnswer(id, {
//         attempt_question_id: questionId,
//         selected_option_ids: selected,
//       });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Unable to save answer.");
//       await loadAttempt();
//     } finally {
//       setSaving((previous) => ({
//         ...previous,
//         [questionId]: false,
//       }));
//     }
//   };

//   if (loading) {
//     return <div className="py-20 text-center">Loading your assessment...</div>;
//   }

//   if (!attempt) {
//     return (
//       <div className="py-20 text-center">
//         Assessment attempt could not be loaded.
//       </div>
//     );
//   }

//   const questions = attempt.questions || [];

//   const answered = questions.filter(
//     (question) => question.selected_option_ids?.length > 0,
//   ).length;

//   // Exam mode = anything that is not "practice" (same rule as the backend)
//   const mode = attempt.assessment?.mode ?? attempt.quiz?.mode ?? attempt.mode;
//   const isExam = Boolean(mode) && String(mode).toLowerCase() !== "practice";

//   // PRACTICE MODE: original layout, unchanged
//   if (!isExam) {
//     return (
//       <section className="min-h-screen bg-slate-50 px-4 py-8">
//         <div className="mx-auto max-w-4xl">
//           <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
//             <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//               <div>
//                 <p className="text-sm font-semibold text-blue-600">
//                   Assessment in progress
//                 </p>
//                 <h1 className="mt-1 text-xl font-bold text-slate-900">
//                   {attempt.assessment?.title}
//                 </h1>
//               </div>

//               {remaining !== null && (
//                 <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
//                   <p className="text-xs text-slate-500">Time Remaining</p>
//                   <p
//                     className={`text-2xl font-bold ${
//                       remaining <= 60 ? "text-red-600" : "text-blue-700"
//                     }`}
//                   >
//                     {String(Math.floor(remaining / 60)).padStart(2, "0")}:
//                     {String(remaining % 60).padStart(2, "0")}
//                   </p>
//                 </div>
//               )}
//             </div>

//             <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
//               <span>
//                 Answered: {answered} / {questions.length}
//               </span>
//               <span>{questions.length - answered} remaining</span>
//             </div>

//             <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
//               <div
//                 className="h-full rounded-full bg-blue-600 transition-all"
//                 style={{
//                   width: questions.length
//                     ? `${(answered / questions.length) * 100}%`
//                     : "0%",
//                 }}
//               />
//             </div>
//           </div>

//           <div className="space-y-5">
//             {questions.map((question, index) => {
//               const selected = question.selected_option_ids || [];

//               const questionImage = getImageUrl(
//                 question.image_url || question.image || question.image_path,
//               );

//               const isMultiSelect = question.type === "multi_select";

//               return (
//                 <article
//                   key={question.attempt_question_id}
//                   className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
//                 >
//                   <div className="flex items-start justify-between gap-3">
//                     <h2 className="font-semibold leading-7 text-slate-900">
//                       <span className="mr-2 text-blue-600">Q{index + 1}.</span>
//                       {question.question_text}
//                     </h2>

//                     <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                       {question.marks} marks
//                     </span>
//                   </div>

//                   {(question.difficulty_level || question.difficulty_score) && (
//                     <div className="mt-3 flex flex-wrap gap-2">
//                       {question.difficulty_level && (
//                         <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
//                           {question.difficulty_level}
//                         </span>
//                       )}
//                       {question.difficulty_score && (
//                         <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
//                           Difficulty: {question.difficulty_score}/10
//                         </span>
//                       )}
//                     </div>
//                   )}

//                   {questionImage && (
//                     <img
//                       src={questionImage}
//                       alt={`Question ${index + 1}`}
//                       className="mt-5 max-h-96 w-full rounded-xl border border-slate-200 object-contain"
//                     />
//                   )}

//                   <p className="mt-3 text-xs text-slate-500">
//                     {isMultiSelect
//                       ? "Select all correct answers"
//                       : "Select one answer"}
//                   </p>

//                   <div className="mt-5 space-y-3">
//                     {(question.options || []).map((option, optionIndex) => {
//                       const isSelected = selected.includes(option.id);
//                       const optionImage = getImageUrl(
//                         option.image_url || option.image || option.image_path,
//                       );

//                       return (
//                         <button
//                           key={option.id}
//                           type="button"
//                           disabled={submitting}
//                           onClick={() => handleAnswer(question, option.id)}
//                           className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
//                             isSelected
//                               ? "border-blue-600 bg-blue-50"
//                               : "border-slate-200 hover:border-blue-300"
//                           }`}
//                         >
//                           <span
//                             className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
//                               isSelected
//                                 ? "border-blue-600 bg-blue-600 text-white"
//                                 : "border-slate-300 text-slate-600"
//                             }`}
//                           >
//                             {String.fromCharCode(65 + optionIndex)}
//                           </span>

//                           <span className="min-w-0 flex-1 text-sm text-slate-800">
//                             {option.option_text}
//                             {optionImage && (
//                               <img
//                                 src={optionImage}
//                                 alt={`Option ${optionIndex + 1}`}
//                                 className="mt-3 max-h-48 rounded-lg object-contain"
//                               />
//                             )}
//                           </span>
//                         </button>
//                       );
//                     })}
//                   </div>

//                   {saving[question.attempt_question_id] && (
//                     <p className="mt-3 text-xs text-blue-600">
//                       Saving answer...
//                     </p>
//                   )}
//                 </article>
//               );
//             })}
//           </div>

//           <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
//             <p className="text-sm text-slate-600">
//               Please review your answers before submitting. You cannot continue
//               this attempt after it has been submitted.
//             </p>

//             <button
//               type="button"
//               onClick={() => setShowSubmitModal(true)}
//               disabled={submitting}
//               className="mt-5 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               Submit Assessment
//             </button>
//           </div>
//         </div>

//         <ConfirmModal
//           isOpen={showSubmitModal}
//           title="Submit Assessment?"
//           message="Are you sure you want to submit your assessment? You cannot change your answers after submission."
//           confirmText="Yes, Submit"
//           cancelText="Cancel"
//           loading={submitting}
//           onCancel={() => setShowSubmitModal(false)}
//           onConfirm={() => handleSubmit(false)}
//         />
//       </section>
//     );
//   }

//   /* EXAM MODE: start screen (fullscreen needs a click) */
//   if (!started) {
//     return (
//       <section className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-50 px-4">
//         <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
//           <div className="text-4xl">📝</div>

//           <h1 className="mt-3 text-2xl font-bold text-slate-900">
//             {attempt.assessment?.title}
//           </h1>

//           <p className="mt-2 text-sm text-slate-500">
//             {questions.length} questions
//             {remaining !== null &&
//               ` · ${Math.ceil(remaining / 60)} min remaining`}
//           </p>

//           <ul className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-left text-sm text-slate-600">
//             <li>• The exam runs in fullscreen.</li>
//             <li>• One question at a time. You cannot go back.</li>
//             <li>
//               • If you leave fullscreen, your exam is auto-submitted after{" "}
//               {FULLSCREEN_GRACE_SECONDS} seconds.
//             </li>
//             <li>• Do not switch tabs or refresh the page.</li>
//           </ul>

//           <button
//             type="button"
//             onClick={startExam}
//             className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
//           >
//             Start Exam
//           </button>
//         </div>
//       </section>
//     );
//   }

//   const question = questions[currentIndex];
//   const isLast = currentIndex === questions.length - 1;
//   const selected = question?.selected_option_ids || [];
//   const isMultiSelect = question?.type === "multi_select";

//   const questionImage = getImageUrl(
//     question?.image_url || question?.image || question?.image_path,
//   );

//   const seen = questions.slice(0, currentIndex + 1);
//   const unanswered = seen.filter(
//     (item) => !item.selected_option_ids?.length,
//   ).length;
//   const notSeen = questions.length - seen.length;

//   const block = (event) => event.preventDefault();

//   return (
//     <section
//       ref={examRef}
//       className="fixed inset-0 z-[90] select-none overflow-y-auto bg-slate-50 px-4 py-6"
//       onContextMenu={block}
//       onCopy={block}
//       onCut={block}
//       onPaste={block}
//     >
//       <div className="mx-auto max-w-4xl">
//         <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
//           <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
//             <div>
//               <p className="text-sm font-semibold text-blue-600">
//                 Assessment in progress
//               </p>
//               <h1 className="mt-1 text-xl font-bold text-slate-900">
//                 {attempt.assessment?.title}
//               </h1>
//             </div>

//             <div className="flex items-center gap-3">
//               {remaining !== null && (
//                 <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
//                   <p className="text-xs text-slate-500">Time Remaining</p>
//                   <p
//                     className={`text-2xl font-bold ${
//                       remaining <= 60 ? "text-red-600" : "text-blue-700"
//                     }`}
//                   >
//                     {String(Math.floor(remaining / 60)).padStart(2, "0")}:
//                     {String(remaining % 60).padStart(2, "0")}
//                   </p>
//                 </div>
//               )}

//               <button
//                 type="button"
//                 onClick={() => setShowExitModal(true)}
//                 disabled={submitting}
//                 className="rounded-lg border border-red-200 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
//               >
//                 Exit Exam
//               </button>
//             </div>
//           </div>

//           <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
//             <span>
//               Question {currentIndex + 1} of {questions.length}
//             </span>
//             <span>
//               Answered: {answered} / {questions.length}
//             </span>
//           </div>

//           <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
//             <div
//               className="h-full rounded-full bg-blue-600 transition-all"
//               style={{
//                 width: questions.length
//                   ? `${(answered / questions.length) * 100}%`
//                   : "0%",
//               }}
//             />
//           </div>
//         </div>

//         {question && (
//           <article
//             key={question.attempt_question_id}
//             className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
//           >
//             <div className="flex items-start justify-between gap-3">
//               <h2 className="font-semibold leading-7 text-slate-900">
//                 <span className="mr-2 text-blue-600">Q{currentIndex + 1}.</span>
//                 {question.question_text}
//               </h2>

//               <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                 {question.marks} marks
//               </span>
//             </div>

//             {(question.difficulty_level || question.difficulty_score) && (
//               <div className="mt-3 flex flex-wrap gap-2">
//                 {question.difficulty_level && (
//                   <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
//                     {question.difficulty_level}
//                   </span>
//                 )}
//                 {question.difficulty_score && (
//                   <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
//                     Difficulty: {question.difficulty_score}/10
//                   </span>
//                 )}
//               </div>
//             )}

//             {questionImage && (
//               <img
//                 src={questionImage}
//                 alt={`Question ${currentIndex + 1}`}
//                 className="mt-5 max-h-96 w-full rounded-xl border border-slate-200 object-contain"
//               />
//             )}

//             <p className="mt-3 text-xs text-slate-500">
//               {isMultiSelect
//                 ? "Select all correct answers"
//                 : "Select one answer"}
//             </p>

//             <div className="mt-5 space-y-3">
//               {(question.options || []).map((option, optionIndex) => {
//                 const isSelected = selected.includes(option.id);
//                 const optionImage = getImageUrl(
//                   option.image_url || option.image || option.image_path,
//                 );

//                 return (
//                   <button
//                     key={option.id}
//                     type="button"
//                     disabled={submitting}
//                     onClick={() => handleAnswer(question, option.id)}
//                     className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
//                       isSelected
//                         ? "border-blue-600 bg-blue-50"
//                         : "border-slate-200 hover:border-blue-300"
//                     }`}
//                   >
//                     <span
//                       className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
//                         isSelected
//                           ? "border-blue-600 bg-blue-600 text-white"
//                           : "border-slate-300 text-slate-600"
//                       }`}
//                     >
//                       {String.fromCharCode(65 + optionIndex)}
//                     </span>

//                     <span className="min-w-0 flex-1 text-sm text-slate-800">
//                       {option.option_text}
//                       {optionImage && (
//                         <img
//                           src={optionImage}
//                           alt={`Option ${optionIndex + 1}`}
//                           className="mt-3 max-h-48 rounded-lg object-contain"
//                         />
//                       )}
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>

//             {saving[question.attempt_question_id] && (
//               <p className="mt-3 text-xs text-blue-600">Saving answer...</p>
//             )}
//           </article>
//         )}

//         <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
//           {isLast ? (
//             <>
//               <p className="text-sm text-slate-600">
//                 This is the last question. Submit when you are ready. You cannot
//                 continue this attempt after it has been submitted.
//               </p>

//               <button
//                 type="button"
//                 onClick={() => setShowSubmitModal(true)}
//                 disabled={submitting}
//                 className="mt-4 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//               >
//                 Submit Assessment
//               </button>
//             </>
//           ) : (
//             <button
//               type="button"
//               onClick={() => setCurrentIndex((index) => index + 1)}
//               disabled={submitting}
//               className="w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               Next →
//             </button>
//           )}
//         </div>
//       </div>

//       <ConfirmModal
//         isOpen={showSubmitModal}
//         title="Submit Assessment?"
//         message="Are you sure you want to submit your assessment? You cannot change your answers after submission."
//         confirmText="Yes, Submit"
//         cancelText="Cancel"
//         loading={submitting}
//         onCancel={() => setShowSubmitModal(false)}
//         onConfirm={() => handleSubmit(false)}
//       />

//       {/* EXIT EXAM POPUP */}
//       {showExitModal && fsCountdown === null && (
//         <Dialog
//           icon="🚪"
//           title="Are you sure you want to exit this exam?"
//           actions={
//             <>
//               <button
//                 type="button"
//                 onClick={() => setShowExitModal(false)}
//                 className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
//               >
//                 Continue Exam
//               </button>
//               <button
//                 type="button"
//                 onClick={() =>
//                   handleSubmit(
//                     false,
//                     "You exited the exam. It has been submitted.",
//                   )
//                 }
//                 disabled={submitting}
//                 className="w-full rounded-lg border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
//               >
//                 {submitting ? "Submitting..." : "Yes, Exit & Submit"}
//               </button>
//             </>
//           }
//         >
//           <div className="grid grid-cols-2 gap-3 text-center">
//             {[
//               ["Total", questions.length, "text-slate-900"],
//               ["Attempted", answered, "text-emerald-600"],
//               ["Unanswered", unanswered, "text-red-600"],
//               ["Remaining", notSeen, "text-amber-600"],
//             ].map(([label, value, color]) => (
//               <div key={label} className="rounded-xl bg-slate-50 p-3">
//                 <p className={`text-2xl font-bold ${color}`}>{value}</p>
//                 <p className="text-xs text-slate-500">{label}</p>
//               </div>
//             ))}
//           </div>

//           <p className="mt-4 text-center text-xs text-slate-500">
//             Unanswered = skipped questions. Remaining = questions you have not
//             seen yet. Exiting submits your exam.
//           </p>
//         </Dialog>
//       )}

//       {/* LEFT FULLSCREEN POPUP */}
//       {fsCountdown !== null && (
//         <Dialog
//           icon="⚠️"
//           title="You left fullscreen"
//           actions={
//             <>
//               <button
//                 type="button"
//                 onClick={returnToFullscreen}
//                 className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
//               >
//                 Return to Fullscreen
//               </button>
//               <button
//                 type="button"
//                 onClick={() => handleSubmit(true, "Exam submitted.")}
//                 disabled={submitting}
//                 className="w-full rounded-lg border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
//               >
//                 Submit Exam Now
//               </button>
//             </>
//           }
//         >
//           <p className="text-center">
//             If you close fullscreen, your test is auto-submitted.
//           </p>
//           <p className="mt-2 text-center text-lg font-bold text-red-600">
//             Auto-submit in {fsCountdown}s
//           </p>
//         </Dialog>
//       )}
//     </section>
//   );
// }

import { useCallback, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getAssessmentAttempt,
  saveAssessmentAnswer,
  submitAssessment,
} from "../api/assessmentApi";

import ConfirmModal from "../components/common/ConfirmModal";
import api from "../api/axios";

// Seconds the student gets to return to fullscreen before auto-submit
const FULLSCREEN_GRACE_SECONDS = 10;

const canFullscreen =
  typeof document !== "undefined" &&
  !!document.documentElement.requestFullscreen;

const getImageUrl = (image) => {
  if (!image) return null;

  const value =
    typeof image === "string"
      ? image
      : image.url || image.image_url || image.path;

  if (!value) return null;
  if (/^https?:\/\//i.test(value)) return value;

  const baseURL = api.defaults.baseURL?.replace(/\/$/, "") || "";
  return `${baseURL}/${String(value).replace(/^\/+/, "")}`;
};

// Clean full-screen loader (covers the site header/footer) used while an exam opens
const ExamLoader = () => (
  <div className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-slate-50">
    <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-blue-400/30 blur-3xl" />
    <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-indigo-400/30 blur-3xl" />

    <div className="relative rounded-2xl border border-white/60 bg-white/70 px-10 py-8 text-center shadow-xl backdrop-blur-xl">
      <div className="mx-auto h-10 w-10 animate-spin rounded-full border-[3px] border-blue-200 border-t-blue-600" />
      <p className="mt-4 font-semibold text-slate-800">
        Preparing your exam...
      </p>
      <p className="mt-1 text-xs text-slate-500">
        Please do not close this tab
      </p>
    </div>
  </div>
);

const Dialog = ({ icon, title, children, actions }) => (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/70 px-4 backdrop-blur-sm">
    <div
      role="dialog"
      aria-modal="true"
      className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
    >
      <div className="text-center text-4xl">{icon}</div>
      <h3 className="mt-3 text-center text-xl font-bold text-slate-900">
        {title}
      </h3>
      <div className="mt-3 text-sm leading-6 text-slate-600">{children}</div>
      <div className="mt-6 flex flex-col gap-3">{actions}</div>
    </div>
  </div>
);

export default function AssessmentAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const openedAsExam =
    new URLSearchParams(useLocation().search).get("exam") === "1";

  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [remaining, setRemaining] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const [started, setStarted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showExitModal, setShowExitModal] = useState(false);
  const [fsCountdown, setFsCountdown] = useState(null);

  const submitLock = useRef(false);
  const indexReady = useRef(false);
  const examRef = useRef(null);

  const loadAttempt = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getAssessmentAttempt(id);
      const data = response?.data;

      if (!data) throw new Error("Attempt data was not returned.");

      if (data.status !== "in_progress") {
        navigate(`/assessment-results/${id}`, { replace: true });
        return;
      }

      // First load only: continue from the first unanswered question
      if (!indexReady.current) {
        indexReady.current = true;

        const list = data.questions || [];
        const firstOpen = list.findIndex(
          (question) => !question.selected_option_ids?.length,
        );

        setCurrentIndex(
          firstOpen === -1 ? Math.max(0, list.length - 1) : firstOpen,
        );
      }

      setAttempt(data);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          error.message ||
          "Unable to load assessment attempt.",
      );
    } finally {
      setLoading(false);
    }
  }, [id, navigate]);

  useEffect(() => {
    loadAttempt();
  }, [loadAttempt]);

  useEffect(() => {
    if (!attempt?.expires_at) {
      setRemaining(null);
      return;
    }

    const update = () => {
      const seconds = Math.max(
        0,
        Math.floor(
          (new Date(attempt.expires_at).getTime() - Date.now()) / 1000,
        ),
      );

      setRemaining(seconds);
    };

    update();
    const timer = setInterval(update, 1000);

    return () => clearInterval(timer);
  }, [attempt?.expires_at]);

  const handleSubmit = useCallback(
    async (automatic = false, reason) => {
      if (submitLock.current) return;

      submitLock.current = true;
      setSubmitting(true);

      try {
        await submitAssessment(id);

        setShowSubmitModal(false);
        setShowExitModal(false);
        setFsCountdown(null);

        if (document.fullscreenElement) {
          await document.exitFullscreen().catch(() => {});
        }

        toast.success(
          reason ||
            (automatic
              ? "Time is up. Assessment submitted."
              : "Assessment submitted successfully."),
        );

        navigate(`/assessment-results/${id}`, { replace: true });
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to submit assessment.",
        );

        submitLock.current = false;
      } finally {
        setSubmitting(false);
      }
    },
    [id, navigate],
  );

  useEffect(() => {
    if (remaining === 0 && attempt?.status === "in_progress") {
      handleSubmit(true);
    }
  }, [remaining, attempt?.status, handleSubmit]);

  /*
   * EXAM LOCK
   * - leaving fullscreen starts a countdown, then the exam is auto-submitted
   * - refresh / close asks for confirmation
   * - tab switch shows a warning
   */
  useEffect(() => {
    if (!started) return;

    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        setFsCountdown(null);
      } else if (!submitLock.current) {
        setFsCountdown(FULLSCREEN_GRACE_SECONDS);
      }
    };

    const onBeforeUnload = (event) => {
      if (submitLock.current) return;
      event.preventDefault();
      event.returnValue = "";
    };

    const onVisibility = () => {
      if (document.hidden && !submitLock.current) {
        toast.error("Please stay on the exam tab.");
      }
    };

    document.addEventListener("fullscreenchange", onFullscreenChange);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      document.removeEventListener("fullscreenchange", onFullscreenChange);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [started]);

  useEffect(() => {
    if (fsCountdown === null) return;

    if (fsCountdown === 0) {
      handleSubmit(true, "Exam submitted because you left fullscreen.");
      return;
    }

    const timer = setTimeout(
      () => setFsCountdown((value) => (value === null ? null : value - 1)),
      1000,
    );

    return () => clearTimeout(timer);
  }, [fsCountdown, handleSubmit]);

  useEffect(() => {
    examRef.current?.scrollTo(0, 0);
  }, [currentIndex]);

  const startExam = async () => {
    try {
      if (canFullscreen) await document.documentElement.requestFullscreen();
    } catch {
      toast.error("Please allow fullscreen to start the exam.");
      return;
    }

    setStarted(true);
  };

  const returnToFullscreen = () =>
    document.documentElement
      .requestFullscreen()
      .catch(() => toast.error("Unable to enter fullscreen."));

  const handleAnswer = async (question, optionId) => {
    const questionId = question.attempt_question_id;

    if (submitting || saving[questionId]) return;

    const current = question.selected_option_ids || [];

    const isSingleChoice = [
      "single_select",
      "true_false",
      "image_select",
    ].includes(question.type);

    const selected = isSingleChoice
      ? current.includes(optionId)
        ? []
        : [optionId]
      : current.includes(optionId)
        ? current.filter((item) => item !== optionId)
        : [...current, optionId];

    setAttempt((previous) => ({
      ...previous,
      questions: previous.questions.map((item) =>
        item.attempt_question_id === questionId
          ? { ...item, selected_option_ids: selected }
          : item,
      ),
    }));

    setSaving((previous) => ({
      ...previous,
      [questionId]: true,
    }));

    try {
      await saveAssessmentAnswer(id, {
        attempt_question_id: questionId,
        selected_option_ids: selected,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to save answer.");
      await loadAttempt();
    } finally {
      setSaving((previous) => ({
        ...previous,
        [questionId]: false,
      }));
    }
  };

  if (loading) {
    if (openedAsExam) return <ExamLoader />;

    return <div className="py-20 text-center">Loading your assessment...</div>;
  }

  if (!attempt) {
    return (
      <div className="py-20 text-center">
        Assessment attempt could not be loaded.
      </div>
    );
  }

  const questions = attempt.questions || [];

  const answered = questions.filter(
    (question) => question.selected_option_ids?.length > 0,
  ).length;

  // Exam mode = anything that is not "practice" (same rule as the backend)
  const mode = attempt.assessment?.mode ?? attempt.quiz?.mode ?? attempt.mode;
  const isExam = Boolean(mode) && String(mode).toLowerCase() !== "practice";

  // PRACTICE MODE: original layout, unchanged
  if (!isExam) {
    return (
      <section className="min-h-screen bg-slate-50 px-4 py-8">
        <div className="mx-auto max-w-4xl">
          <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-blue-600">
                  Assessment in progress
                </p>
                <h1 className="mt-1 text-xl font-bold text-slate-900">
                  {attempt.assessment?.title}
                </h1>
              </div>

              {remaining !== null && (
                <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
                  <p className="text-xs text-slate-500">Time Remaining</p>
                  <p
                    className={`text-2xl font-bold ${
                      remaining <= 60 ? "text-red-600" : "text-blue-700"
                    }`}
                  >
                    {String(Math.floor(remaining / 60)).padStart(2, "0")}:
                    {String(remaining % 60).padStart(2, "0")}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
              <span>
                Answered: {answered} / {questions.length}
              </span>
              <span>{questions.length - answered} remaining</span>
            </div>

            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{
                  width: questions.length
                    ? `${(answered / questions.length) * 100}%`
                    : "0%",
                }}
              />
            </div>
          </div>

          <div className="space-y-5">
            {questions.map((question, index) => {
              const selected = question.selected_option_ids || [];

              const questionImage = getImageUrl(
                question.image_url || question.image || question.image_path,
              );

              const isMultiSelect = question.type === "multi_select";

              return (
                <article
                  key={question.attempt_question_id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold leading-7 text-slate-900">
                      <span className="mr-2 text-blue-600">Q{index + 1}.</span>
                      {question.question_text}
                    </h2>

                    <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                      {question.marks} marks
                    </span>
                  </div>

                  {/* {(question.difficulty_level || question.difficulty_score) && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {question.difficulty_level && (
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                          {question.difficulty_level}
                        </span>
                      )}
                      {question.difficulty_score && (
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                          Difficulty: {question.difficulty_score}/10
                        </span>
                      )}
                    </div>
                  )} */}

                  {questionImage && (
                    <img
                      src={questionImage}
                      alt={`Question ${index + 1}`}
                      className="mt-5 max-h-96 w-full rounded-xl border border-slate-200 object-contain"
                    />
                  )}

                  <p className="mt-3 text-xs text-slate-500">
                    {isMultiSelect
                      ? "Select all correct answers"
                      : "Select one answer"}
                  </p>

                  <div className="mt-5 space-y-3">
                    {(question.options || []).map((option, optionIndex) => {
                      const isSelected = selected.includes(option.id);
                      const optionImage = getImageUrl(
                        option.image_url || option.image || option.image_path,
                      );

                      return (
                        <button
                          key={option.id}
                          type="button"
                          disabled={submitting}
                          onClick={() => handleAnswer(question, option.id)}
                          className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                            isSelected
                              ? "border-blue-600 bg-blue-50"
                              : "border-slate-200 hover:border-blue-300"
                          }`}
                        >
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                              isSelected
                                ? "border-blue-600 bg-blue-600 text-white"
                                : "border-slate-300 text-slate-600"
                            }`}
                          >
                            {String.fromCharCode(65 + optionIndex)}
                          </span>

                          <span className="min-w-0 flex-1 text-sm text-slate-800">
                            {option.option_text}
                            {optionImage && (
                              <img
                                src={optionImage}
                                alt={`Option ${optionIndex + 1}`}
                                className="mt-3 max-h-48 rounded-lg object-contain"
                              />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {saving[question.attempt_question_id] && (
                    <p className="mt-3 text-xs text-blue-600">
                      Saving answer...
                    </p>
                  )}
                </article>
              );
            })}
          </div>

          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-sm text-slate-600">
              Please review your answers before submitting. You cannot continue
              this attempt after it has been submitted.
            </p>

            <button
              type="button"
              onClick={() => setShowSubmitModal(true)}
              disabled={submitting}
              className="mt-5 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Submit Assessment
            </button>
          </div>
        </div>

        <ConfirmModal
          isOpen={showSubmitModal}
          title="Submit Assessment?"
          message="Are you sure you want to submit your assessment? You cannot change your answers after submission."
          confirmText="Yes, Submit"
          cancelText="Cancel"
          loading={submitting}
          onCancel={() => setShowSubmitModal(false)}
          onConfirm={() => handleSubmit(false)}
        />
      </section>
    );
  }

  /* EXAM MODE: start screen (fullscreen needs a click) */
  if (!started) {
    return (
      <section className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-slate-50 px-4">
        <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <div className="text-4xl">📝</div>

          <h1 className="mt-3 text-2xl font-bold text-slate-900">
            {attempt.assessment?.title}
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {questions.length} questions
            {remaining !== null &&
              ` · ${Math.ceil(remaining / 60)} min remaining`}
          </p>

          <ul className="mt-5 space-y-2 rounded-xl bg-slate-50 p-4 text-left text-sm text-slate-600">
            <li>• The exam runs in fullscreen.</li>
            <li>• One question at a time. You cannot go back.</li>
            <li>
              • If you leave fullscreen, your exam is auto-submitted after{" "}
              {FULLSCREEN_GRACE_SECONDS} seconds.
            </li>
            <li>• Do not switch tabs or refresh the page.</li>
          </ul>

          <button
            type="button"
            onClick={startExam}
            className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3.5 font-bold text-white transition hover:bg-blue-700"
          >
            Start Exam
          </button>
        </div>
      </section>
    );
  }

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;
  const selected = question?.selected_option_ids || [];
  const isMultiSelect = question?.type === "multi_select";

  const questionImage = getImageUrl(
    question?.image_url || question?.image || question?.image_path,
  );

  const seen = questions.slice(0, currentIndex + 1);
  const unanswered = seen.filter(
    (item) => !item.selected_option_ids?.length,
  ).length;
  const notSeen = questions.length - seen.length;

  const block = (event) => event.preventDefault();

  return (
    <section
      ref={examRef}
      className="fixed inset-0 z-[90] select-none overflow-y-auto bg-slate-50 px-4 py-6"
      onContextMenu={block}
      onCopy={block}
      onCut={block}
      onPaste={block}
    >
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-blue-600">
                Assessment in progress
              </p>
              <h1 className="mt-1 text-xl font-bold text-slate-900">
                {attempt.assessment?.title}
              </h1>
            </div>

            <div className="flex items-center gap-3">
              {remaining !== null && (
                <div className="rounded-xl bg-blue-50 px-5 py-3 text-center">
                  <p className="text-xs text-slate-500">Time Remaining</p>
                  <p
                    className={`text-2xl font-bold ${
                      remaining <= 60 ? "text-red-600" : "text-blue-700"
                    }`}
                  >
                    {String(Math.floor(remaining / 60)).padStart(2, "0")}:
                    {String(remaining % 60).padStart(2, "0")}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={() => setShowExitModal(true)}
                disabled={submitting}
                className="rounded-lg border border-red-200 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
              >
                Exit Exam
              </button>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between text-sm text-slate-600">
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span>
              Answered: {answered} / {questions.length}
            </span>
          </div>

          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{
                width: questions.length
                  ? `${(answered / questions.length) * 100}%`
                  : "0%",
              }}
            />
          </div>
        </div>

        {question && (
          <article
            key={question.attempt_question_id}
            className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-semibold leading-7 text-slate-900">
                <span className="mr-2 text-blue-600">Q{currentIndex + 1}.</span>
                {question.question_text}
              </h2>

              <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {question.marks} marks
              </span>
            </div>

            {/* {(question.difficulty_level || question.difficulty_score) && (
              <div className="mt-3 flex flex-wrap gap-2">
                {question.difficulty_level && (
                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                    {question.difficulty_level}
                  </span>
                )}
                {question.difficulty_score && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
                    Difficulty: {question.difficulty_score}/10
                  </span>
                )}
              </div>
            )} */}

            {questionImage && (
              <img
                src={questionImage}
                alt={`Question ${currentIndex + 1}`}
                className="mt-5 max-h-96 w-full rounded-xl border border-slate-200 object-contain"
              />
            )}

            <p className="mt-3 text-xs text-slate-500">
              {isMultiSelect
                ? "Select all correct answers"
                : "Select one answer"}
            </p>

            <div className="mt-5 space-y-3">
              {(question.options || []).map((option, optionIndex) => {
                const isSelected = selected.includes(option.id);
                const optionImage = getImageUrl(
                  option.image_url || option.image || option.image_path,
                );

                return (
                  <button
                    key={option.id}
                    type="button"
                    disabled={submitting}
                    onClick={() => handleAnswer(question, option.id)}
                    className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left transition ${
                      isSelected
                        ? "border-blue-600 bg-blue-50"
                        : "border-slate-200 hover:border-blue-300"
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold ${
                        isSelected
                          ? "border-blue-600 bg-blue-600 text-white"
                          : "border-slate-300 text-slate-600"
                      }`}
                    >
                      {String.fromCharCode(65 + optionIndex)}
                    </span>

                    <span className="min-w-0 flex-1 text-sm text-slate-800">
                      {option.option_text}
                      {optionImage && (
                        <img
                          src={optionImage}
                          alt={`Option ${optionIndex + 1}`}
                          className="mt-3 max-h-48 rounded-lg object-contain"
                        />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            {saving[question.attempt_question_id] && (
              <p className="mt-3 text-xs text-blue-600">Saving answer...</p>
            )}
          </article>
        )}

        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          {isLast ? (
            <>
              <p className="text-sm text-slate-600">
                This is the last question. Submit when you are ready. You cannot
                continue this attempt after it has been submitted.
              </p>

              <button
                type="button"
                onClick={() => setShowSubmitModal(true)}
                disabled={submitting}
                className="mt-4 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Submit Assessment
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setCurrentIndex((index) => index + 1)}
              disabled={submitting}
              className="w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              Next →
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        isOpen={showSubmitModal}
        title="Submit Assessment?"
        message="Are you sure you want to submit your assessment? You cannot change your answers after submission."
        confirmText="Yes, Submit"
        cancelText="Cancel"
        loading={submitting}
        onCancel={() => setShowSubmitModal(false)}
        onConfirm={() => handleSubmit(false)}
      />

      {/* EXIT EXAM POPUP */}
      {showExitModal && fsCountdown === null && (
        <Dialog
          icon="🚪"
          title="Are you sure you want to exit this exam?"
          actions={
            <>
              <button
                type="button"
                onClick={() => setShowExitModal(false)}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Continue Exam
              </button>
              <button
                type="button"
                onClick={() =>
                  handleSubmit(
                    false,
                    "You exited the exam. It has been submitted.",
                  )
                }
                disabled={submitting}
                className="w-full rounded-lg border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Yes, Exit & Submit"}
              </button>
            </>
          }
        >
          <div className="grid grid-cols-2 gap-3 text-center">
            {[
              ["Total", questions.length, "text-slate-900"],
              ["Attempted", answered, "text-emerald-600"],
              ["Unanswered", unanswered, "text-red-600"],
              ["Remaining", notSeen, "text-amber-600"],
            ].map(([label, value, color]) => (
              <div key={label} className="rounded-xl bg-slate-50 p-3">
                <p className={`text-2xl font-bold ${color}`}>{value}</p>
                <p className="text-xs text-slate-500">{label}</p>
              </div>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            Unanswered = skipped questions. Remaining = questions you have not
            seen yet. Exiting submits your exam.
          </p>
        </Dialog>
      )}

      {/* LEFT FULLSCREEN POPUP */}
      {fsCountdown !== null && (
        <Dialog
          icon="⚠️"
          title="You left fullscreen"
          actions={
            <>
              <button
                type="button"
                onClick={returnToFullscreen}
                className="w-full rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Return to Fullscreen
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(true, "Exam submitted.")}
                disabled={submitting}
                className="w-full rounded-lg border border-red-200 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
              >
                Submit Exam Now
              </button>
            </>
          }
        >
          <p className="text-center">
            If you close fullscreen, your test is auto-submitted.
          </p>
          <p className="mt-2 text-center text-lg font-bold text-red-600">
            Auto-submit in {fsCountdown}s
          </p>
        </Dialog>
      )}
    </section>
  );
}
