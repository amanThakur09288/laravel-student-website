import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import PageHeader from "../components/common/PageHeader";
import { getAssessments } from "../api/assessmentApi";

export default function Assessments() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAssessments();
  }, []);

  const loadAssessments = async () => {
    try {
      setLoading(true);

      const response = await getAssessments();

      // Laravel paginator is nested inside response.data.
      const rows = response?.data?.data;
      setAssessments(Array.isArray(rows) ? rows : []);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Unable to load assessment quizzes.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <PageHeader title="Assessment Quizzes" />

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Assessment Quizzes
          </h1>
          <p className="mt-2 text-slate-600">
            Test your knowledge and check your assessment results.
          </p>
        </div>

        {loading ? (
          <div className="py-16 text-center text-slate-500">
            Loading assessments...
          </div>
        ) : assessments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <div className="text-4xl">📝</div>
            <h2 className="mt-4 text-xl font-bold text-slate-800">
              No assessments available
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Published assessment quizzes will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {assessments.map((assessment) => (
              <article
                key={assessment.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    {assessment.mode === "exam" ? "Exam Mode" : "Practice Mode"}
                  </span>

                  <span className="text-xs text-slate-500">
                    {assessment.questions_count || 0} Questions
                  </span>
                </div>

                <h2 className="mt-5 text-xl font-bold text-slate-900">
                  {assessment.title}
                </h2>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-6 text-slate-600">
                  {assessment.description ||
                    "Test your knowledge with this assessment."}
                </p>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-100 pt-4">
                  <div>
                    <p className="text-xs text-slate-500">Total Marks</p>
                    <p className="mt-1 font-bold text-slate-800">
                      {assessment.total_marks}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Duration</p>
                    <p className="mt-1 font-bold text-slate-800">
                      {assessment.duration_minutes
                        ? `${assessment.duration_minutes} min`
                        : "No limit"}
                    </p>
                  </div>
                </div>

                <Link
                  to={`/assessments/${assessment.id}`}
                  className="mt-6 rounded-lg bg-blue-600 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  View Assessment
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
