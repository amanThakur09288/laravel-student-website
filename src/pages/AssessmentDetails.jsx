// import { useEffect, useState } from "react";
// import { Link, useNavigate, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";

// import PageHeader from "../components/common/PageHeader";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getAssessment, startAssessment } from "../api/assessmentApi";

// export default function AssessmentDetails() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const student = useSelector((state) => state.studentAuth.user);

//   const [assessment, setAssessment] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [starting, setStarting] = useState(false);
//   const [showLoginModal, setShowLoginModal] = useState(false);

//   // Load public assessment details.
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

//   // Start assessment only for an authenticated student.
//   const handleStart = async () => {
//     const isStudent =
//       student &&
//       student.role === "user" &&
//       student.is_active !== false &&
//       student.is_active !== 0;

//     // Show custom login popup for guest or inactive users.
//     if (!isStudent) {
//       setShowLoginModal(true);
//       return;
//     }

//     if (starting) return;

//     try {
//       setStarting(true);

//       const response = await startAssessment(id);
//       const attemptId = response?.data?.id;

//       if (!attemptId) {
//         throw new Error("Assessment attempt ID was not returned.");
//       }

//       toast.success("Assessment started successfully.");

//       navigate(`/assessment-attempts/${attemptId}`);
//     } catch (error) {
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
//             <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
//               {assessment.mode === "exam" ? "Exam Mode" : "Practice Mode"}
//             </span>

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
//         text={
//           "Please log in to your student account to attempt this assessment. Your learning journey is just one step away!"
//         }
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

    try {
      setStarting(true);

      const response = await startAssessment(id);
      const attemptId = response?.data?.id;

      if (!attemptId) {
        throw new Error("Assessment attempt ID was not returned.");
      }

      toast.success("Assessment started successfully.");
      navigate(`/assessment-attempts/${attemptId}`);
    } catch (error) {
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

            {questions.length > 0 && (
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
              </ul>
            </div>

            <button
              type="button"
              onClick={handleStart}
              disabled={starting}
              className="mt-8 w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {starting ? "Starting..." : "Attempt Assessment"}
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
