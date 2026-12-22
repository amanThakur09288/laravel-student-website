// import { useCallback, useEffect, useRef, useState } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import toast from "react-hot-toast";

// import {
//   getAssessmentAttempt,
//   saveAssessmentAnswer,
//   submitAssessment,
// } from "../api/assessmentApi";

// import ConfirmModal from "../components/common/ConfirmModal";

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

//   // Load assessment attempt
//   const loadAttempt = useCallback(async () => {
//     try {
//       setLoading(true);

//       const response = await getAssessmentAttempt(id);
//       const data = response?.data;

//       if (!data) {
//         throw new Error("Attempt data was not returned.");
//       }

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

//   // Assessment timer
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

//   // Submit assessment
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

//   // Automatically submit when time expires
//   useEffect(() => {
//     if (remaining === 0 && attempt?.status === "in_progress") {
//       handleSubmit(true);
//     }
//   }, [remaining, attempt?.status, handleSubmit]);

//   // Save selected answer
//   const handleAnswer = async (question, optionId) => {
//     if (submitting || saving[question.attempt_question_id]) return;

//     const current = question.selected_option_ids || [];
//     let selected;

//     if (question.type === "single_select") {
//       selected = current.includes(optionId) ? [] : [optionId];
//     } else {
//       selected = current.includes(optionId)
//         ? current.filter((item) => item !== optionId)
//         : [...current, optionId];
//     }

//     // Update UI immediately
//     setAttempt((previous) => ({
//       ...previous,
//       questions: previous.questions.map((item) =>
//         item.attempt_question_id === question.attempt_question_id
//           ? { ...item, selected_option_ids: selected }
//           : item,
//       ),
//     }));

//     setSaving((previous) => ({
//       ...previous,
//       [question.attempt_question_id]: true,
//     }));

//     try {
//       await saveAssessmentAnswer(id, {
//         attempt_question_id: question.attempt_question_id,
//         selected_option_ids: selected,
//       });
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Unable to save answer.");

//       await loadAttempt();
//     } finally {
//       setSaving((previous) => ({
//         ...previous,
//         [question.attempt_question_id]: false,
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
//         {/* Assessment Header */}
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

//           {/* Progress */}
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

//         {/* Assessment Questions */}
//         <div className="space-y-5">
//           {questions.map((question, index) => {
//             const selected = question.selected_option_ids || [];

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

//                 <p className="mt-2 text-xs text-slate-500">
//                   {question.type === "multi_select"
//                     ? "Select all correct answers"
//                     : "Select one answer"}
//                 </p>

//                 {/* Options */}
//                 <div className="mt-5 space-y-3">
//                   {(question.options || []).map((option, optionIndex) => {
//                     const isSelected = selected.includes(option.id);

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

//                         <span className="text-sm text-slate-800">
//                           {option.option_text}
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

//         {/* Submit Section */}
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

//       {/* Common Confirmation Modal */}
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

import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getAssessmentAttempt,
  saveAssessmentAnswer,
  submitAssessment,
} from "../api/assessmentApi";

import ConfirmModal from "../components/common/ConfirmModal";
import api from "../api/axios";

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

export default function AssessmentAttempt() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [attempt, setAttempt] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [remaining, setRemaining] = useState(null);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const submitLock = useRef(false);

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
    async (automatic = false) => {
      if (submitLock.current) return;

      submitLock.current = true;
      setSubmitting(true);

      try {
        await submitAssessment(id);

        setShowSubmitModal(false);

        toast.success(
          automatic
            ? "Time is up. Assessment submitted."
            : "Assessment submitted successfully.",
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

                {(question.difficulty_level || question.difficulty_score) && (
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
                )}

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
                  <p className="mt-3 text-xs text-blue-600">Saving answer...</p>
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
