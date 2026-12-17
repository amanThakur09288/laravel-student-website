
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

import {
  BookOpen,
  Award,
  Clock3,
  CheckCircle2,
  PlayCircle,
  Download,
  ExternalLink,
  Loader2,
  CalendarDays,
} from "lucide-react";

import {
  getStudentDashboard,
  downloadStudentCertificate,
} from "../api/studentLearningApi";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const formatDuration = (seconds = 0) => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);

  return hours
    ? `${hours}h ${minutes}m`
    : `${minutes}m`;
};

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-500">
          {label}
        </span>

        <span className="rounded-xl bg-blue-50 p-2 text-blue-700">
          <Icon size={20} />
        </span>
      </div>

      <div className="mt-3 text-3xl font-extrabold text-slate-900">
        {value}
      </div>

      <p className="mt-1 text-xs text-slate-500">
        {detail}
      </p>
    </div>
  );
}

export default function StudentDashboard() {
  const user = useSelector(
    (state) => state.studentAuth?.user
  );

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState("overview");
  const [downloading, setDownloading] = useState(null);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const response = await getStudentDashboard();

      setData(response?.data || null);
    } catch (error) {
      toast.error(
        error?.response?.data?.message ||
          "Unable to load your dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const courses = data?.courses || [];
  const certificates = data?.certificates || [];
  const summary = data?.summary || {};

  const pendingLessons = courses.reduce(
    (total, course) =>
      total + (course.pending_lessons || 0),
    0
  );

  const handleDownload = async (certificate) => {
    try {
      setDownloading(certificate.id);

      const blob = await downloadStudentCertificate(
        certificate.id
      );

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download =
        `certificate-${certificate.certificate_number}.html`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);

      toast.success(
        "Certificate downloaded. Open it and use Print → Save as PDF."
      );
    } catch (error) {
      toast.error("Unable to download certificate.");
    } finally {
      setDownloading(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2
          className="animate-spin text-blue-600"
          size={32}
        />
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

      {/* Welcome section */}
      <section className="rounded-3xl bg-gradient-to-r from-slate-950 via-blue-950 to-blue-700 p-7 text-white sm:p-9">
        <p className="text-sm font-semibold text-blue-200">
          STUDENT LEARNING SPACE
        </p>

        <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl">
          Welcome back,{" "}
          {user?.name || data?.student?.name || "Student"}!
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100">
          Track your enrolled courses, continue lessons,
          review quiz results and access your certificates.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/courses"
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-800"
          >
            Explore Courses
          </Link>

          <Link
            to="/upcoming-batches"
            className="rounded-xl border border-white/30 px-5 py-3 text-sm font-bold text-white"
          >
            Browse Batches
          </Link>
        </div>
      </section>

      {/* Dashboard statistics */}
      <section className="mt-7 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        <StatCard
          icon={BookOpen}
          label="Enrolled Courses"
          value={summary.courses_enrolled || 0}
          detail={`${summary.courses_in_progress || 0} currently in progress`}
        />

        <StatCard
          icon={CheckCircle2}
          label="Completed Courses"
          value={summary.courses_completed || 0}
          detail={`${pendingLessons} lessons pending`}
        />

        <StatCard
          icon={Clock3}
          label="Video Hours Watched"
          value={summary.video_hours_watched || 0}
          detail="Based on recorded lesson progress"
        />

        <StatCard
          icon={Award}
          label="Certificates Earned"
          value={summary.certificates_earned || 0}
          detail="Available in Certificates tab"
        />

      </section>

      {/* Dashboard tabs */}
      <nav className="mt-8 flex flex-wrap gap-2 border-b border-slate-200">
        {[
          ["overview", "My Learning"],
          ["course-quizzes", "Course Quiz History"],
          ["assessment-quizzes", "Assessment Quiz History"],
          ["certificates", "Certificates"],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`border-b-2 px-4 py-3 text-sm font-bold ${
              tab === key
                ? "border-blue-600 text-blue-700"
                : "border-transparent text-slate-500 hover:text-slate-800"
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* My Learning */}
      {tab === "overview" && (
        <section className="mt-6">

          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-slate-900">
              My Enrolled Courses
            </h2>

            <span className="text-sm text-slate-500">
              {courses.length} course(s)
            </span>
          </div>

          {courses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <BookOpen
                className="mx-auto text-blue-600"
                size={34}
              />

              <h3 className="mt-3 font-bold text-slate-900">
                No enrolled courses yet
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Browse courses and select Enroll Now to start learning.
              </p>

              <Link
                to="/courses"
                className="mt-5 inline-flex rounded-xl bg-blue-600 px-5 py-3 text-sm font-bold text-white"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="grid gap-5 lg:grid-cols-2">
              {courses.map((course) => (
                <article
                  key={course.enrollment_id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-extrabold text-slate-900">
                        {course.course?.course_name}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        {course.batch?.batch_name ||
                          "Course enrollment"}

                        {course.batch?.start_date &&
                          ` • Starts ${formatDate(
                            course.batch.start_date
                          )}`}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        course.status === "completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {course.status === "completed"
                        ? "Completed"
                        : "In Progress"}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-5 flex items-center justify-between text-sm">
                    <span className="font-semibold text-slate-600">
                      Course progress
                    </span>

                    <strong className="text-blue-700">
                      {course.progress_percent || 0}%
                    </strong>
                  </div>

                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-600 transition-all"
                      style={{
                        width: `${Math.min(
                          100,
                          course.progress_percent || 0
                        )}%`,
                      }}
                    />
                  </div>

                  {/* Lesson statistics */}
                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-slate-500">

                    <div>
                      <span className="block text-lg font-bold text-slate-900">
                        {course.completed_lessons || 0}/
                        {course.total_lessons || 0}
                      </span>
                      Lessons completed
                    </div>

                    <div>
                      <span className="block text-lg font-bold text-slate-900">
                        {formatDuration(course.watched_seconds)}
                      </span>
                      Video watched
                    </div>

                    <div>
                      <span className="block text-lg font-bold text-slate-900">
                        {course.pending_lessons || 0}
                      </span>
                      Lessons pending
                    </div>

                    <div>
                      <span className="block text-lg font-bold text-slate-900">
                        {formatDuration(course.remaining_seconds)}
                      </span>
                      Video remaining
                    </div>

                  </div>

                  {/* Batch information */}
                  {course.batch && (
                    <div className="mt-4 rounded-xl bg-blue-50 p-3">
                      <div className="flex items-center gap-2 text-sm font-bold text-blue-900">
                        <CalendarDays size={16} />
                        {course.batch.batch_name}
                      </div>

                      <p className="mt-1 text-xs text-blue-700">
                        {course.batch.start_date
                          ? `Starts: ${formatDate(course.batch.start_date)}`
                          : "Batch enrolled"}
                      </p>
                    </div>
                  )}

                  {/* Pending lessons */}
                  {course.pending_activities?.length > 0 && (
                    <div className="mt-4 rounded-xl bg-slate-50 p-3">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Pending lessons
                      </p>

                      <ul className="mt-2 space-y-1">
                        {course.pending_activities
                          .slice(0, 3)
                          .map((activity) => (
                            <li
                              key={activity.lesson_id}
                              className="text-sm text-slate-600"
                            >
                              • {activity.title}
                            </li>
                          ))}
                      </ul>

                      {course.pending_activities.length > 3 && (
                        <p className="mt-1 text-xs text-slate-500">
                          +{course.pending_activities.length - 3} more
                        </p>
                      )}
                    </div>
                  )}

                  {/* Course actions */}
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      to={
                        course.course?.slug
                          ? `/courses/${course.course.slug}`
                          : "/courses"
                      }
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white"
                    >
                      <PlayCircle size={16} />
                      Continue Course
                    </Link>

                    {course.certificate && (
                      <span className="text-xs font-bold text-emerald-700">
                        <Award
                          size={15}
                          className="mr-1 inline"
                        />
                        Certificate available
                      </span>
                    )}
                  </div>

                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Course Quiz history */}
      {tab === "course-quizzes" && (
        <HistoryTable
          items={data?.course_quiz_history || []}
          empty="No Course Quiz attempts yet."
        />
      )}

      {/* Assessment Quiz history */}
      {tab === "assessment-quizzes" && (
        <HistoryTable
          items={data?.assessment_quiz_history || []}
          empty="No Assessment Quiz attempts yet."
        />
      )}

      {/* Certificates */}
      {tab === "certificates" && (
        <section className="mt-6">

          <h2 className="mb-5 text-xl font-extrabold text-slate-900">
            My Certificates
          </h2>

          {certificates.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <Award
                className="mx-auto text-blue-600"
                size={36}
              />

              <h3 className="mt-3 font-bold text-slate-900">
                No certificates available
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Complete the published lessons in an enrolled course
                to become eligible.
              </p>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {certificates.map((certificate) => (
                <article
                  key={certificate.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >

                  <div className="flex items-center gap-3">
                    <span className="rounded-xl bg-amber-50 p-3 text-amber-600">
                      <Award size={24} />
                    </span>

                    <div>
                      <h3 className="font-extrabold text-slate-900">
                        {certificate.course_name}
                      </h3>

                      <p className="text-xs text-slate-500">
                        Certificate #
                        {certificate.certificate_number}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">
                    Issued: {formatDate(certificate.issue_date)}
                    {" · "}
                    Completed: {formatDate(
                      certificate.completion_date
                    )}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">

                    <button
                      type="button"
                      disabled={downloading === certificate.id}
                      onClick={() => handleDownload(certificate)}
                      className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white disabled:opacity-60"
                    >
                      <Download size={16} />

                      {downloading === certificate.id
                        ? "Preparing..."
                        : "Download Certificate"}
                    </button>

                    <a
                      target="_blank"
                      rel="noreferrer"
                      href={`/api/public/certificates/${certificate.verification_token}`}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-bold text-slate-700"
                    >
                      <ExternalLink size={15} />
                      Verify
                    </a>

                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

    </main>
  );
}

function HistoryTable({ items, empty }) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white">

      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="font-extrabold text-slate-900">
          Attempt History
        </h2>
      </div>

      {items.length === 0 ? (
        <p className="p-8 text-center text-sm text-slate-500">
          {empty}
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">

            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-5 py-3">Quiz</th>
                <th className="px-5 py-3">Mode</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Result</th>
                <th className="px-5 py-3">Submitted</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {items.map((item) => (
                <tr key={item.id}>

                  <td className="px-5 py-4 font-semibold text-slate-800">
                    {item.title || "Quiz"}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.mode}
                  </td>

                  <td className="px-5 py-4 text-slate-600">
                    {item.score}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                        item.status === "submitted"
                          ? item.passed
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {item.status === "submitted"
                        ? item.passed
                          ? "Pass"
                          : "Fail"
                        : item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-500">
                    {formatDate(item.submitted_at)}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}
    </section>
  );
}
