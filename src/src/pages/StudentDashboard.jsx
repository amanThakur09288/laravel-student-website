import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  ClipboardCheck,
  GraduationCap,
} from "lucide-react";
export default function StudentDashboard() {
  const user = useSelector((state) => state.studentAuth.user);
  return (
    <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8">
      <div className="dashboard-welcome">
        <div>
          <span className="text-sm font-semibold text-blue-100">
            STUDENT PORTAL
          </span>
          <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
            Welcome back, {user?.name || "Student"}
          </h1>
          <p className="mt-3 max-w-2xl leading-7 text-blue-100">
            Your learning space is ready. Explore course content, discover
            batches and practice with quizzes.
          </p>
          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-blue-700"
          >
            Explore learning <ArrowRight size={18} />
          </Link>
        </div>
        <GraduationCap className="hidden text-white/75 sm:block" size={110} />
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Link to="/courses" className="academy-dashboard-card">
          <BookOpen className="text-blue-700" size={30} />
          <h2>Explore Courses</h2>
          <p>Browse available training programs and course lessons.</p>
          <span>
            Browse courses <ArrowRight size={16} />
          </span>
        </Link>
        <Link to="/upcoming-batches" className="academy-dashboard-card">
          <CalendarDays className="text-blue-700" size={30} />
          <h2>Upcoming Batches</h2>
          <p>Find training schedules, batch details and availability.</p>
          <span>
            View batches <ArrowRight size={16} />
          </span>
        </Link>
        <Link to="/quizzes" className="academy-dashboard-card">
          <ClipboardCheck className="text-blue-700" size={30} />
          <h2>Practice Quizzes</h2>
          <p>Open available quizzes and test your understanding.</p>
          <span>
            View quizzes <ArrowRight size={16} />
          </span>
        </Link>
      </div>
    </section>
  );
}
