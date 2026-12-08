import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  PlayCircle,
  Search,
  Trophy,
} from "lucide-react";
const features = [
  {
    icon: BookOpen,
    title: "Structured Courses",
    text: "Build job-ready skills through guided, practical learning.",
  },
  {
    icon: CalendarDays,
    title: "Live Training Batches",
    text: "Choose a schedule and training format that works for you.",
  },
  {
    icon: PlayCircle,
    title: "Video Learning",
    text: "Learn through organized lessons and course resources.",
  },
  {
    icon: Trophy,
    title: "Practice & Assess",
    text: "Check your understanding through course quizzes.",
  },
];
export default function Home() {
  return (
    <>
      <section className="academy-hero relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 md:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <GraduationCap size={20} className="shrink-0 text-white" />

              <span className="flex flex-col text-left leading-tight">
                <span className="text-sm font-bold tracking-wide text-white">
                  LEARNING ACADEMY
                </span>

                <span className="mt-1 text-xs font-medium text-blue-200">
                  by Networx Technologies
                </span>
              </span>
            </span>
            <h1 className="max-w-2xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
              Skills that move you{" "}
              <span className="text-blue-200">forward.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100 sm:text-lg">
              Explore career-focused training, guided video lessons and
              practical learning paths built to help you grow.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/courses" className="academy-hero-cta">
                Explore Courses <ArrowRight size={18} />
              </Link>
              <Link
                to="/upcoming-batches"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10"
              >
                View Batches
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-blue-100">
              <span className="flex items-center gap-2">
                <BookOpen size={18} /> Practical courses
              </span>
              <span className="flex items-center gap-2">
                <PlayCircle size={18} /> Video lessons
              </span>
              <span className="flex items-center gap-2">
                <Trophy size={18} /> Quizzes
              </span>
            </div>
          </div>
          <div className="hero-visual relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center rounded-[2rem] border border-white/20 bg-white/10 p-8 shadow-2xl">
            <div className="absolute inset-8 rounded-[1.5rem] border border-white/15" />
            <div className="absolute inset-16 rounded-full border border-white/20" />
            <div className="relative flex h-40 w-40 items-center justify-center rounded-3xl bg-white text-blue-700 shadow-2xl sm:h-52 sm:w-52">
              <GraduationCap size={100} strokeWidth={1.4} />
            </div>
            <span className="absolute right-5 top-10 rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-700 shadow-lg">
              Learn & grow
            </span>
            <span className="absolute bottom-8 left-5 rounded-xl bg-blue-950/50 px-4 py-3 text-sm font-bold text-white">
              Your learning journey
            </span>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-bold uppercase tracking-widest text-blue-700">
            Learning, simplified
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Everything you need to learn with confidence
          </h2>
          <p className="mt-4 leading-7 text-slate-600">
            Explore the Academy, discover the next batch and stay on track with
            a consistent learning experience.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="academy-feature-card">
              <div className="mb-5 inline-flex rounded-2xl bg-blue-50 p-3 text-blue-700">
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <p className="mt-3 leading-7 text-slate-500">{text}</p>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Ready to start learning?
            </h3>
            <p className="mt-2 text-slate-500">
              Browse the catalogue and find your next course.
            </p>
          </div>
          <Link to="/courses" className="academy-button">
            Browse courses <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}
