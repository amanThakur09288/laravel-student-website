// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";

// import PageHeader from "../components/common/PageHeader";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getAssessment, startAssessment } from "../api/assessmentApi";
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

// export default function AssessmentDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const student = useSelector((state) => state.studentAuth.user);

//   const [assessment, setAssessment] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [starting, setStarting] = useState(false);
//   const [showLoginModal, setShowLoginModal] = useState(false);

//   useEffect(() => {
//     const loadAssessment = async () => {
//       try {
//         setLoading(true);
//         const response = await getAssessment(id);
//         setAssessment(response?.data || null);
//       } catch (error) {
//         toast.error(
//           error.response?.data?.message || "Unable to load assessment.",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadAssessment();
//   }, [id]);

//   const handleStart = async () => {
//     const isStudent =
//       student &&
//       student.role === "user" &&
//       student.is_active !== false &&
//       student.is_active !== 0;

//     if (!isStudent) {
//       setShowLoginModal(true);
//       return;
//     }

//     if (starting) return;

//     const isExam = assessment?.mode === "exam";

//     // Open exam tab immediately to avoid popup blocking.
//     const examTab = isExam ? window.open("about:blank", "_blank") : null;

//     if (isExam && !examTab) {
//       toast.error("Please allow popups to open the exam in a new tab.");
//       return;
//     }

//     try {
//       setStarting(true);

//       const response = await startAssessment(id);
//       const attemptId = response?.data?.id;

//       if (!attemptId) {
//         throw new Error("Assessment attempt ID was not returned.");
//       }

//       const attemptPath = `/assessment-attempts/${attemptId}`;

//       if (isExam && examTab) {
//         examTab.location.href = `${window.location.origin}${attemptPath}`;
//         toast.success("Exam started successfully.");
//       } else {
//         toast.success("Assessment started successfully.");
//         navigate(attemptPath);
//       }
//     } catch (error) {
//       if (examTab && !examTab.closed) {
//         examTab.close();
//       }

//       if ([401, 403, 419].includes(error.response?.status)) {
//         setShowLoginModal(true);
//         return;
//       }

//       toast.error(
//         error.response?.data?.message || "Unable to start assessment.",
//       );
//     } finally {
//       setStarting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="py-20 text-center text-slate-500">
//         Loading assessment...
//       </div>
//     );
//   }

//   if (!assessment) {
//     return (
//       <div className="mx-auto max-w-3xl px-5 py-20 text-center">
//         <h2 className="text-2xl font-bold">Assessment Not Found</h2>
//         <Link to="/assessments" className="mt-6 inline-block text-blue-600">
//           Back to Assessment Portal
//         </Link>
//       </div>
//     );
//   }

//   const questions = assessment.questions || [];

//   return (
//     <>
//       <div className="min-h-screen bg-slate-50">
//         <PageHeader title="Assessment Details" />

//         <section className="mx-auto max-w-4xl px-5 py-12">
//           <Link
//             to="/assessments"
//             className="text-sm font-semibold text-blue-600"
//           >
//             ← Back to Assessment Portal
//           </Link>

//           <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
//             <div className="flex flex-wrap gap-2">
//               <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                 {assessment.mode === "exam" ? "Exam Mode" : "Practice Mode"}
//               </span>

//               {assessment.status && (
//                 <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
//                   {assessment.status}
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-5 text-3xl font-bold text-slate-900">
//               {assessment.title}
//             </h1>

//             <p className="mt-4 leading-7 text-slate-600">
//               {assessment.description || "No description available."}
//             </p>

//             <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
//               <Info label="Questions" value={assessment.questions_count} />
//               <Info label="Total Marks" value={assessment.total_marks} />
//               <Info label="Passing Marks" value={assessment.passing_marks} />
//               <Info
//                 label="Duration"
//                 value={
//                   assessment.duration_minutes
//                     ? `${assessment.duration_minutes} min`
//                     : "No limit"
//                 }
//               />
//             </div>

//             {questions.length > 0 && (
//               <div className="mt-9">
//                 <h2 className="text-xl font-bold text-slate-900">
//                   Assessment Overview
//                 </h2>

//                 <div className="mt-4 space-y-3">
//                   {questions.map((question, index) => {
//                     const image = getImageUrl(
//                       question.image_url ||
//                         question.image ||
//                         question.image_path,
//                     );

//                     return (
//                       <div
//                         key={question.id || index}
//                         className="rounded-xl border border-slate-200 p-4"
//                       >
//                         <div className="flex flex-wrap items-start justify-between gap-3">
//                           <p className="font-semibold text-slate-800">
//                             Q{index + 1}. {question.question_text}
//                           </p>

//                           <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                             {question.marks} marks
//                           </span>
//                         </div>

//                         {(question.difficulty_level ||
//                           question.difficulty_score) && (
//                           <div className="mt-2 flex flex-wrap gap-2">
//                             {question.difficulty_level && (
//                               <span className="text-xs font-medium text-amber-700">
//                                 {question.difficulty_level}
//                               </span>
//                             )}
//                             {question.difficulty_score && (
//                               <span className="text-xs text-slate-500">
//                                 Score: {question.difficulty_score}/10
//                               </span>
//                             )}
//                           </div>
//                         )}

//                         {image && (
//                           <img
//                             src={image}
//                             alt={`Question ${index + 1}`}
//                             className="mt-3 max-h-56 rounded-lg object-contain"
//                           />
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             <div className="mt-8 rounded-xl bg-blue-50 p-5">
//               <h3 className="font-bold text-blue-900">Before you begin</h3>

//               <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-blue-900">
//                 <li>Make sure you have a stable internet connection.</li>
//                 <li>Your answers are saved as you select them.</li>
//                 <li>Submit your assessment when you finish.</li>
//                 {assessment.duration_minutes ? (
//                   <li>
//                     The assessment has a time limit of{" "}
//                     {assessment.duration_minutes} minutes.
//                   </li>
//                 ) : null}
//                 {assessment.mode === "exam" && (
//                   <>
//                     <li>Your exam will open in a separate browser tab.</li>
//                     <li>Fullscreen mode is required.</li>
//                     <li>
//                       Three exam violations will automatically submit your exam.
//                     </li>
//                   </>
//                 )}
//               </ul>
//             </div>

//             <button
//               type="button"
//               onClick={handleStart}
//               disabled={starting}
//               className="mt-8 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {starting ? "Starting..." : "Attempt Assessment"}
//             </button>
//           </div>
//         </section>
//       </div>

//       <LoginRequiredModal
//         open={showLoginModal}
//         onClose={() => setShowLoginModal(false)}
//         text="Please log in to your student account to attempt this assessment. Your learning journey is just one step away!"
//       />
//     </>
//   );
// }

// function Info({ label, value }) {
//   return (
//     <div className="rounded-xl bg-slate-50 p-4">
//       <p className="text-xs text-slate-500">{label}</p>
//       <p className="mt-2 font-bold text-slate-900">{value ?? "—"}</p>
//     </div>
//   );
// }

// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";

// import PageHeader from "../components/common/PageHeader";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getAssessment, startAssessment } from "../api/assessmentApi";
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

// export default function AssessmentDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const student = useSelector((state) => state.studentAuth.user);

//   const [assessment, setAssessment] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [starting, setStarting] = useState(false);
//   const [showLoginModal, setShowLoginModal] = useState(false);

//   useEffect(() => {
//     const loadAssessment = async () => {
//       try {
//         setLoading(true);
//         const response = await getAssessment(id);
//         setAssessment(response?.data || null);
//       } catch (error) {
//         toast.error(
//           error.response?.data?.message || "Unable to load assessment.",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadAssessment();
//   }, [id]);

//   const handleStart = async () => {
//     const isStudent =
//       student &&
//       student.role === "user" &&
//       student.is_active !== false &&
//       student.is_active !== 0;

//     if (!isStudent) {
//       setShowLoginModal(true);
//       return;
//     }

//     if (starting) return;

//     // Exam opens in a new tab. The tab must be opened right now (on click),
//     // otherwise the browser blocks it as a popup.
//     const examTab =
//       assessment?.mode === "exam" ? window.open("", "_blank") : null;

//     try {
//       setStarting(true);

//       // Start assessment using the existing authenticated session.
//       const response = await startAssessment(id);
//       const attemptId = response?.data?.id;

//       if (!attemptId) {
//         throw new Error("Assessment attempt ID was not returned.");
//       }

//       toast.success(
//         assessment?.mode === "exam"
//           ? "Exam started successfully."
//           : "Assessment started successfully.",
//       );

//       // Exam Mode opens in a new tab. Practice Mode stays in this tab.
//       if (examTab) {
//         examTab.location.href = `${window.location.origin}/assessment-attempts/${attemptId}`;
//       } else {
//         navigate(`/assessment-attempts/${attemptId}`);
//       }
//     } catch (error) {
//       examTab?.close();

//       if ([401, 403, 419].includes(error.response?.status)) {
//         setShowLoginModal(true);
//         return;
//       }

//       toast.error(
//         error.response?.data?.message || "Unable to start assessment.",
//       );
//     } finally {
//       setStarting(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="py-20 text-center text-slate-500">
//         Loading assessment...
//       </div>
//     );
//   }

//   if (!assessment) {
//     return (
//       <div className="mx-auto max-w-3xl px-5 py-20 text-center">
//         <h2 className="text-2xl font-bold">Assessment Not Found</h2>
//         <Link to="/assessments" className="mt-6 inline-block text-blue-600">
//           Back to Assessment Portal
//         </Link>
//       </div>
//     );
//   }

//   const questions = assessment.questions || [];
//   const isExam = assessment.mode === "exam";

//   return (
//     <>
//       <div className="min-h-screen bg-slate-50">
//         <PageHeader title="Assessment Details" />

//         <section className="mx-auto max-w-4xl px-5 py-12">
//           <Link
//             to="/assessments"
//             className="text-sm font-semibold text-blue-600"
//           >
//             ← Back to Assessment Portal
//           </Link>

//           <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
//             <div className="flex flex-wrap gap-2">
//               <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                 {assessment.mode === "exam" ? "Exam Mode" : "Practice Mode"}
//               </span>

//               {assessment.status && (
//                 <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
//                   {assessment.status}
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-5 text-3xl font-bold text-slate-900">
//               {assessment.title}
//             </h1>

//             <p className="mt-4 leading-7 text-slate-600">
//               {assessment.description || "No description available."}
//             </p>

//             <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
//               <Info label="Questions" value={assessment.questions_count} />
//               <Info label="Total Marks" value={assessment.total_marks} />
//               <Info label="Passing Marks" value={assessment.passing_marks} />
//               <Info
//                 label="Duration"
//                 value={
//                   assessment.duration_minutes
//                     ? `${assessment.duration_minutes} min`
//                     : "No limit"
//                 }
//               />
//             </div>

//             {/* Questions are hidden before an exam so they are not revealed early */}
//             {!isExam && questions.length > 0 && (
//               <div className="mt-9">
//                 <h2 className="text-xl font-bold text-slate-900">
//                   Assessment Overview
//                 </h2>

//                 <div className="mt-4 space-y-3">
//                   {questions.map((question, index) => {
//                     const image = getImageUrl(
//                       question.image_url ||
//                         question.image ||
//                         question.image_path,
//                     );

//                     return (
//                       <div
//                         key={question.id || index}
//                         className="rounded-xl border border-slate-200 p-4"
//                       >
//                         <div className="flex flex-wrap items-start justify-between gap-3">
//                           <p className="font-semibold text-slate-800">
//                             Q{index + 1}. {question.question_text}
//                           </p>

//                           <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//                             {question.marks} marks
//                           </span>
//                         </div>

//                         {(question.difficulty_level ||
//                           question.difficulty_score) && (
//                           <div className="mt-2 flex flex-wrap gap-2">
//                             {question.difficulty_level && (
//                               <span className="text-xs font-medium text-amber-700">
//                                 {question.difficulty_level}
//                               </span>
//                             )}
//                             {question.difficulty_score && (
//                               <span className="text-xs text-slate-500">
//                                 Score: {question.difficulty_score}/10
//                               </span>
//                             )}
//                           </div>
//                         )}

//                         {image && (
//                           <img
//                             src={image}
//                             alt={`Question ${index + 1}`}
//                             className="mt-3 max-h-56 rounded-lg object-contain"
//                           />
//                         )}
//                       </div>
//                     );
//                   })}
//                 </div>
//               </div>
//             )}

//             <div className="mt-8 rounded-xl bg-blue-50 p-5">
//               <h3 className="font-bold text-blue-900">Before you begin</h3>

//               <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-blue-900">
//                 <li>Make sure you have a stable internet connection.</li>
//                 <li>Your answers are saved as you select them.</li>
//                 <li>Submit your assessment when you finish.</li>

//                 {assessment.duration_minutes ? (
//                   <li>
//                     The assessment has a time limit of{" "}
//                     {assessment.duration_minutes} minutes.
//                   </li>
//                 ) : null}

//                 {isExam && (
//                   <>
//                     <li>Your exam opens in a new browser tab in fullscreen.</li>
//                     <li>
//                       Questions appear one at a time. You cannot go back to a
//                       previous question.
//                     </li>
//                     <li>
//                       If you leave fullscreen, your exam is automatically
//                       submitted after 10 seconds.
//                     </li>
//                     <li>
//                       Do not switch tabs or refresh the page during the exam.
//                     </li>
//                     <li>
//                       Use Exit Exam to end the exam early. Your exam will be
//                       submitted.
//                     </li>
//                   </>
//                 )}
//               </ul>
//             </div>

//             <button
//               type="button"
//               onClick={handleStart}
//               disabled={starting}
//               className="mt-8 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
//             >
//               {starting
//                 ? "Starting..."
//                 : isExam
//                   ? "Enter Exam"
//                   : "Attempt Assessment"}
//             </button>
//           </div>
//         </section>
//       </div>

//       <LoginRequiredModal
//         open={showLoginModal}
//         onClose={() => setShowLoginModal(false)}
//         text="Please log in to your student account to attempt this assessment. Your learning journey is just one step away!"
//       />
//     </>
//   );
// }

// function Info({ label, value }) {
//   return (
//     <div className="rounded-xl bg-slate-50 p-4">
//       <p className="text-xs text-slate-500">{label}</p>
//       <p className="mt-2 font-bold text-slate-900">{value ?? "—"}</p>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import PageHeader from "../components/common/PageHeader";
import LoginRequiredModal from "../components/common/LoginRequiredModal";
import { getAssessment, startAssessment } from "../api/assessmentApi";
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

export default function AssessmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const student = useSelector((state) => state.studentAuth.user);

  const [assessment, setAssessment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [starting, setStarting] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const loadAssessment = async () => {
      try {
        setLoading(true);
        const response = await getAssessment(id);
        setAssessment(response?.data || null);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load assessment.",
        );
      } finally {
        setLoading(false);
      }
    };

    loadAssessment();
  }, [id]);

  const handleStart = async () => {
    const isStudent =
      student &&
      student.role === "user" &&
      student.is_active !== false &&
      student.is_active !== 0;

    if (!isStudent) {
      setShowLoginModal(true);
      return;
    }

    if (starting) return;

    // Exam opens in a new tab. The tab must be opened right now (on click),
    // otherwise the browser blocks it as a popup.
    const examTab =
      assessment?.mode === "exam" ? window.open("", "_blank") : null;

    // Show a clean loading screen in the new tab until the exam page opens
    if (examTab) {
      try {
        examTab.document.title = "Preparing your exam...";
        examTab.document.body.innerHTML =
          "<style>html,body{margin:0;height:100%;font-family:system-ui,sans-serif;background:#f8fafc;overflow:hidden}" +
          ".b{position:absolute;width:380px;height:380px;border-radius:50%;filter:blur(70px)}" +
          ".c{position:relative;background:rgba(255,255,255,.7);border:1px solid #fff;border-radius:16px;padding:32px 40px;text-align:center;box-shadow:0 20px 40px rgba(15,23,42,.1);backdrop-filter:blur(16px)}" +
          ".s{width:38px;height:38px;margin:0 auto;border:3px solid #bfdbfe;border-top-color:#2563eb;border-radius:50%;animation:r 1s linear infinite}" +
          "@keyframes r{to{transform:rotate(360deg)}}</style>" +
          '<div style="height:100%;display:flex;align-items:center;justify-content:center">' +
          '<div class="b" style="left:-90px;top:-90px;background:rgba(96,165,250,.35)"></div>' +
          '<div class="b" style="right:-90px;bottom:-90px;background:rgba(129,140,248,.35)"></div>' +
          '<div class="c"><div class="s"></div>' +
          '<p style="margin:16px 0 0;font-weight:600;color:#1e293b">Preparing your exam...</p>' +
          '<p style="margin:4px 0 0;font-size:12px;color:#64748b">Please do not close this tab</p></div></div>';
      } catch {
        // Loading screen is only cosmetic
      }
    }

    try {
      setStarting(true);

      // Start assessment using the existing authenticated session.
      const response = await startAssessment(id);
      const attemptId = response?.data?.id;

      if (!attemptId) {
        throw new Error("Assessment attempt ID was not returned.");
      }

      toast.success(
        assessment?.mode === "exam"
          ? "Exam started successfully."
          : "Assessment started successfully.",
      );

      // Exam Mode opens in a new tab. Practice Mode stays in this tab.
      if (examTab) {
        examTab.location.href = `${window.location.origin}/assessment-attempts/${attemptId}?exam=1`;
      } else {
        navigate(`/assessment-attempts/${attemptId}`);
      }
    } catch (error) {
      examTab?.close();

      if ([401, 403, 419].includes(error.response?.status)) {
        setShowLoginModal(true);
        return;
      }

      toast.error(
        error.response?.data?.message || "Unable to start assessment.",
      );
    } finally {
      setStarting(false);
    }
  };

  if (loading) {
    return (
      <div className="py-20 text-center text-slate-500">
        Loading assessment...
      </div>
    );
  }

  if (!assessment) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h2 className="text-2xl font-bold">Assessment Not Found</h2>
        <Link to="/assessments" className="mt-6 inline-block text-blue-600">
          Back to Assessment Portal
        </Link>
      </div>
    );
  }

  const questions = assessment.questions || [];
  const isExam = assessment.mode === "exam";

  return (
    <>
      <div className="min-h-screen bg-slate-50">
        <PageHeader title="Assessment Details" />

        <section className="mx-auto max-w-4xl px-5 py-12">
          <Link
            to="/assessments"
            className="text-sm font-semibold text-blue-600"
          >
            ← Back to Assessment Portal
          </Link>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {assessment.mode === "exam" ? "Exam Mode" : "Practice Mode"}
              </span>

              {assessment.status && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                  {assessment.status}
                </span>
              )}
            </div>

            <h1 className="mt-5 text-3xl font-bold text-slate-900">
              {assessment.title}
            </h1>

            <p className="mt-4 leading-7 text-slate-600">
              {assessment.description || "No description available."}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Info label="Questions" value={assessment.questions_count} />
              <Info label="Total Marks" value={assessment.total_marks} />
              <Info label="Passing Marks" value={assessment.passing_marks} />
              <Info
                label="Duration"
                value={
                  assessment.duration_minutes
                    ? `${assessment.duration_minutes} min`
                    : "No limit"
                }
              />
            </div>

            {/* Questions are hidden before an exam so they are not revealed early */}
            {!isExam && questions.length > 0 && (
              <div className="mt-9">
                <h2 className="text-xl font-bold text-slate-900">
                  Assessment Overview
                </h2>

                <div className="mt-4 space-y-3">
                  {questions.map((question, index) => {
                    const image = getImageUrl(
                      question.image_url ||
                        question.image ||
                        question.image_path,
                    );

                    return (
                      <div
                        key={question.id || index}
                        className="rounded-xl border border-slate-200 p-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <p className="font-semibold text-slate-800">
                            Q{index + 1}. {question.question_text}
                          </p>

                          <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            {question.marks} marks
                          </span>
                        </div>

                        {(question.difficulty_level ||
                          question.difficulty_score) && (
                          <div className="mt-2 flex flex-wrap gap-2">
                            {question.difficulty_level && (
                              <span className="text-xs font-medium text-amber-700">
                                {question.difficulty_level}
                              </span>
                            )}
                            {question.difficulty_score && (
                              <span className="text-xs text-slate-500">
                                Score: {question.difficulty_score}/10
                              </span>
                            )}
                          </div>
                        )}

                        {image && (
                          <img
                            src={image}
                            alt={`Question ${index + 1}`}
                            className="mt-3 max-h-56 rounded-lg object-contain"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="mt-8 rounded-xl bg-blue-50 p-5">
              <h3 className="font-bold text-blue-900">Before you begin</h3>

              <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-blue-900">
                <li>Make sure you have a stable internet connection.</li>
                <li>Your answers are saved as you select them.</li>
                <li>Submit your assessment when you finish.</li>

                {assessment.duration_minutes ? (
                  <li>
                    The assessment has a time limit of{" "}
                    {assessment.duration_minutes} minutes.
                  </li>
                ) : null}

                {isExam && (
                  <>
                    <li>Your exam opens in a new browser tab in fullscreen.</li>
                    <li>
                      Questions appear one at a time. You cannot go back to a
                      previous question.
                    </li>
                    <li>
                      If you leave fullscreen, your exam is automatically
                      submitted after 10 seconds.
                    </li>
                    <li>
                      Do not switch tabs or refresh the page during the exam.
                    </li>
                    <li>
                      Use Exit Exam to end the exam early. Your exam will be
                      submitted.
                    </li>
                  </>
                )}
              </ul>
            </div>

            <button
              type="button"
              onClick={handleStart}
              disabled={starting}
              className="mt-8 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {starting
                ? "Starting..."
                : isExam
                  ? "Enter Exam"
                  : "Attempt Assessment"}
            </button>
          </div>
        </section>
      </div>

      <LoginRequiredModal
        open={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        text="Please log in to your student account to attempt this assessment. Your learning journey is just one step away!"
      />
    </>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 font-bold text-slate-900">{value ?? "—"}</p>
    </div>
  );
}
