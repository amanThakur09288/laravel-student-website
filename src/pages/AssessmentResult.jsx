// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import toast from "react-hot-toast";
// import { getAssessmentResult } from "../api/assessmentApi";

// export default function AssessmentResult() {
//   const { attemptId } = useParams();
//   const [result, setResult] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const load = async () => {
//       try {
//         setLoading(true);
//         const response = await getAssessmentResult(attemptId);
//         setResult(response?.data || null);
//       } catch (error) {
//         toast.error(
//           error.response?.data?.message || "Unable to load assessment result.",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     load();
//   }, [attemptId]);

//   if (loading) {
//     return <div className="py-20 text-center">Loading result...</div>;
//   }

//   if (!result) {
//     return (
//       <div className="py-20 text-center">
//         <h2 className="text-2xl font-bold">Result Not Available</h2>
//         <Link to="/assessments" className="mt-5 inline-block text-blue-600">
//           Back to Assessment Portal
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <section className="min-h-screen bg-slate-50 px-5 py-12">
//       <div className="mx-auto max-w-3xl">
//         <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl text-blue-700">
//             ✓
//           </div>

//           <h1 className="mt-5 text-3xl font-bold text-slate-900">
//             Assessment Completed
//           </h1>

//           <p className="mt-2 text-slate-500">{result.assessment_title}</p>

//           <div className="mt-8">
//             <p className="text-sm font-semibold uppercase text-slate-500">
//               Your Score
//             </p>
//             <p className="mt-2 text-5xl font-extrabold text-blue-700">
//               {result.score}
//               <span className="text-2xl text-slate-400">
//                 {" "}
//                 / {result.total_marks}
//               </span>
//             </p>

//             <span
//               className={`mt-5 inline-flex rounded-full px-5 py-2 text-sm font-bold ${
//                 result.passed
//                   ? "bg-green-100 text-green-700"
//                   : "bg-red-100 text-red-700"
//               }`}
//             >
//               {result.passed ? "PASSED" : "NOT PASSED"}
//             </span>
//           </div>

//           <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
//             <Stat label="Correct" value={result.correct_answers} />
//             <Stat label="Wrong" value={result.wrong_answers} />
//             <Stat label="Unanswered" value={result.unanswered} />
//             <Stat label="Passing Marks" value={result.passing_marks} />
//           </div>

//           <div className="mt-8 text-left">
//             <h2 className="text-lg font-bold text-slate-900">Answer Review</h2>

//             <div className="mt-4 space-y-4">
//               {(result.questions || []).map((question, index) => (
//                 <div
//                   key={question.attempt_question_id}
//                   className="rounded-xl border border-slate-200 p-4"
//                 >
//                   <p className="font-semibold text-slate-900">
//                     Q{index + 1}. {question.question_text}
//                   </p>

//                   <p className="mt-2 text-sm text-slate-600">
//                     Your answer:{" "}
//                     {question.options
//                       ?.filter((option) =>
//                         question.selected_option_ids?.includes(option.id),
//                       )
//                       .map((option) => option.option_text)
//                       .join(", ") || "Not answered"}
//                   </p>

//                   <p
//                     className={`mt-2 text-sm font-semibold ${
//                       question.feedback?.is_correct
//                         ? "text-green-600"
//                         : "text-red-600"
//                     }`}
//                   >
//                     {question.feedback?.is_correct ? "Correct" : "Incorrect"}
//                   </p>

//                   {question.feedback?.explanation && (
//                     <p className="mt-2 text-sm text-slate-600">
//                       Explanation: {question.feedback.explanation}
//                     </p>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           <Link
//             to="/assessments"
//             className="mt-8 inline-block w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white hover:bg-blue-700"
//           >
//             Back to Assessment Portal
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

// function Stat({ label, value }) {
//   return (
//     <div className="rounded-xl bg-slate-50 p-4">
//       <p className="text-xs text-slate-500">{label}</p>
//       <p className="mt-2 text-2xl font-bold text-slate-900">{value ?? 0}</p>
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getAssessmentResult } from "../api/assessmentApi";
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

export default function AssessmentResult() {
  const { attemptId } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const response = await getAssessmentResult(attemptId);
        setResult(response?.data || null);
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Unable to load assessment result.",
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [attemptId]);

  if (loading) {
    return <div className="py-20 text-center">Loading result...</div>;
  }

  if (!result) {
    return (
      <div className="py-20 text-center">
        <h2 className="text-2xl font-bold">Result Not Available</h2>
        <Link to="/assessments" className="mt-5 inline-block text-blue-600">
          Back to Assessment Portal
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-3xl text-blue-700">
            ✓
          </div>

          <h1 className="mt-5 text-3xl font-bold text-slate-900">
            Assessment Completed
          </h1>

          <p className="mt-2 text-slate-500">{result.assessment_title}</p>

          <div className="mt-8">
            <p className="text-sm font-semibold uppercase text-slate-500">
              Your Score
            </p>
            <p className="mt-2 text-5xl font-extrabold text-blue-700">
              {result.score}
              <span className="text-2xl text-slate-400">
                {" "}
                / {result.total_marks}
              </span>
            </p>

            <span
              className={`mt-5 inline-flex rounded-full px-5 py-2 text-sm font-bold ${
                result.passed
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {result.passed ? "PASSED" : "FAILED"}
            </span>
          </div>

          <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat label="Correct" value={result.correct_answers} />
            <Stat label="Wrong" value={result.wrong_answers} />
            <Stat label="Unanswered" value={result.unanswered} />
            <Stat label="Passing Marks" value={result.passing_marks} />
          </div>

          <div className="mt-8 text-left">
            <h2 className="text-lg font-bold text-slate-900">Answer Review</h2>

            <div className="mt-4 space-y-4">
              {(result.questions || []).map((question, index) => {
                const image = getImageUrl(
                  question.image_url || question.image || question.image_path,
                );

                return (
                  <div
                    key={question.attempt_question_id}
                    className="rounded-xl border border-slate-200 p-4"
                  >
                    <p className="font-semibold text-slate-900">
                      Q{index + 1}. {question.question_text}
                    </p>

                    {/* {(question.difficulty_level ||
                      question.difficulty_score) && (
                      <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        {question.difficulty_level && (
                          <span className="font-medium text-amber-700">
                            {question.difficulty_level}
                          </span>
                        )}
                        {question.difficulty_score && (
                          <span className="text-slate-500">
                            Difficulty: {question.difficulty_score}/10
                          </span>
                        )}
                      </div>
                    )} */}

                    {image && (
                      <img
                        src={image}
                        alt={`Question ${index + 1}`}
                        className="mt-3 max-h-56 rounded-lg object-contain"
                      />
                    )}

                    <p className="mt-3 text-sm text-slate-600">
                      Your answer:{" "}
                      {question.options
                        ?.filter((option) =>
                          question.selected_option_ids?.includes(option.id),
                        )
                        .map((option) => option.option_text)
                        .join(", ") || "Not answered"}
                    </p>

                    <p
                      className={`mt-2 text-sm font-semibold ${
                        question.feedback?.is_correct
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {question.feedback?.is_correct ? "Correct" : "Incorrect"}
                    </p>

                    {question.feedback?.explanation && (
                      <p className="mt-2 text-sm text-slate-600">
                        Explanation: {question.feedback.explanation}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <Link
            to="/assessments"
            className="mt-8 inline-block w-full rounded-lg bg-blue-600 px-6 py-4 font-bold text-white hover:bg-blue-700"
          >
            Back to Assessment Portal
          </Link>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value ?? 0}</p>
    </div>
  );
}
