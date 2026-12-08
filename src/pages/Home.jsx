// import { Link } from "react-router-dom";
// import {
//   ArrowRight,
//   BookOpen,
//   CalendarDays,
//   GraduationCap,
//   PlayCircle,
// } from "lucide-react";
// const features = [
//   {
//     icon: BookOpen,
//     title: "Structured Courses",
//     text: "Explore practical courses designed to build real-world skills.",
//   },
//   {
//     icon: CalendarDays,
//     title: "Upcoming Batches",
//     text: "Find upcoming training batches and schedules.",
//   },
//   {
//     icon: PlayCircle,
//     title: "Learn at Your Pace",
//     text: "Access course lessons and learning resources.",
//   },
// ];
// export default function Home() {
//   return (
//     <>
//       <section className="relative overflow-hidden bg-gradient-to-br from-academy-900 via-academy-700 to-academy-500 text-white">
//         <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
//           <div>
//             <span className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
//               <GraduationCap size={20} className="shrink-0 text-white" />

//               <span className="flex flex-col text-left leading-tight">
//                 <span className="text-sm font-bold tracking-wide text-white">
//                   LEARNING ACADEMY
//                 </span>

//                 <span className="mt-1 text-xs font-medium text-blue-200">
//                   by Networx Technologies
//                 </span>
//               </span>
//             </span>
//             <h1 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">
//               Learn skills.{" "}
//               <span className="text-indigo-200">Build your future.</span>
//             </h1>
//             <p className="mt-6 max-w-lg text-lg leading-8 text-indigo-100">
//               Explore professional training courses, upcoming batches and a
//               learning experience designed to help you grow.
//             </p>
//             <div className="mt-9 flex flex-wrap gap-4">
//               <Link
//                 to="/courses"
//                 className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-academy-900 shadow-lg hover:bg-indigo-50"
//               >
//                 Explore Courses <ArrowRight size={18} />
//               </Link>
//               <Link
//                 to="/batches"
//                 className="rounded-xl border border-white/30 px-6 py-3.5 font-bold hover:bg-white/10"
//               >
//                 Upcoming Batches
//               </Link>
//             </div>
//           </div>
//           <div className="flex justify-center">
//             <div className="relative flex aspect-square max-w-sm items-center justify-center rounded-full border border-white/20 bg-white/10 p-12 shadow-2xl">
//               <div className="absolute inset-7 rounded-full border border-white/20" />
//               <div className="absolute inset-14 rounded-full border border-white/20" />
//               <GraduationCap size={120} strokeWidth={1.2} />
//               <span className="absolute -right-3 top-10 rounded-lg bg-white px-4 py-2 font-bold text-academy-700 shadow">
//                 Learn
//               </span>
//               <span className="absolute -left-4 bottom-12 rounded-lg bg-white px-4 py-2 font-bold text-academy-700 shadow">
//                 Grow
//               </span>
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
//         <div className="mb-10 text-center">
//           <p className="font-bold uppercase tracking-widest text-academy-600">
//             Your learning journey
//           </p>
//           <h2 className="mt-3 text-3xl font-extrabold">
//             Everything you need to get started
//           </h2>
//         </div>
//         <div className="grid gap-6 md:grid-cols-3">
//           {features.map(({ icon: Icon, title, text }) => (
//             <div
//               key={title}
//               className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm"
//             >
//               <div className="mb-5 inline-flex rounded-xl bg-academy-50 p-3 text-academy-600">
//                 <Icon size={26} />
//               </div>
//               <h3 className="text-lg font-bold">{title}</h3>
//               <p className="mt-3 leading-7 text-slate-500">{text}</p>
//             </div>
//           ))}
//         </div>
//       </section>
//     </>
//   );
// }
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Structured Courses",
    text: "Explore practical courses designed to build real-world skills, step by step.",
  },
  {
    icon: CalendarDays,
    title: "Upcoming Batches",
    text: "Find upcoming training batches and pick the schedule that suits you.",
  },
  {
    icon: PlayCircle,
    title: "Learn at Your Pace",
    text: "Access course lessons and learning resources anytime, on any device.",
  },
  {
    icon: ClipboardCheck,
    title: "Quizzes & Practice",
    text: "Test what you have learned and track your progress as you go.",
  },
  {
    icon: Wrench,
    title: "Hands-on Learning",
    text: "Learn by doing with practical examples instead of only theory.",
  },
  {
    icon: Award,
    title: "Industry-led Training",
    text: "Training built around the skills that companies actually look for.",
  },
];

const steps = [
  {
    title: "Pick a course",
    text: "Browse the course catalog and choose the skill you want to build.",
  },
  {
    title: "Join a batch",
    text: "Check upcoming batches and enroll in the schedule that works for you.",
  },
  {
    title: "Learn and practice",
    text: "Follow the lessons, take quizzes and track your progress.",
  },
];

const highlights = ["Practical courses", "Flexible batches", "Learn anywhere"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="academy-hero relative overflow-hidden">
        {/* Decorative background */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 right-0 h-[28rem] w-[28rem] rounded-full bg-indigo-300/20 blur-3xl" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
          <div>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
              <Sparkles size={16} className="text-indigo-200" />
              Learning Academy by Networx Technologies
            </span>

            <h1 className="max-w-xl text-4xl font-black leading-[1.1] tracking-tight md:text-6xl">
              Learn skills.{" "}
              <span className="bg-gradient-to-r from-indigo-100 to-white bg-clip-text text-transparent">
                Build your future.
              </span>
            </h1>

            <p className="mt-6 max-w-lg text-lg leading-8 text-indigo-100">
              Explore professional training courses, upcoming batches and a
              learning experience designed to help you grow.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-academy-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50 hover:shadow-xl"
              >
                Explore Courses
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/upcoming-batches"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-bold transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Upcoming Batches
              </Link>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-indigo-100">
              {highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-indigo-200" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Hero visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-[2rem] bg-white/10 blur-2xl" />

            {/* Main course card */}
            <div className="relative rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-academy-700">
                  <GraduationCap size={30} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
                    Your course
                  </p>
                  <p className="text-lg font-bold">Start learning today</p>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {["Watch lessons", "Practice hands-on", "Take quizzes"].map(
                  (item, index) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-xs font-bold text-academy-700">
                        {index + 1}
                      </span>
                      <span className="text-sm font-semibold">{item}</span>
                    </div>
                  ),
                )}
              </div>

              <div className="mt-6">
                <div className="mb-2 flex justify-between text-xs font-semibold text-indigo-100">
                  <span>Your progress</span>
                  <span>Keep going</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-white/20">
                  <div className="h-full w-2/3 rounded-full bg-white" />
                </div>
              </div>
            </div>

            {/* Floating chips */}
            <div className="absolute -right-3 -top-5 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-academy-700 shadow-xl">
              <Users size={17} />
              Expert trainers
            </div>
            <div className="absolute -bottom-5 -left-3 flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-academy-700 shadow-xl">
              <Award size={17} />
              Practical skills
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <svg
          className="relative block w-full text-slate-50"
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          aria-hidden="true"
          height="40"
        >
          <path
            fill="currentColor"
            d="M0,60 L0,30 Q360,0 720,25 T1440,20 L1440,60 Z"
          />
        </svg>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="font-bold uppercase tracking-widest text-academy-600">
            Your learning journey
          </p>
          <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
            Everything you need to get started
          </h2>
          <p className="mt-4 text-slate-500">
            One place to find courses, join batches, learn and practice.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-2xl border border-[#2563EB]/20 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB] hover:shadow-xl hover:shadow-blue-100"
            >
              <div className="mb-5 inline-flex rounded-xl bg-[#2563EB]/10 p-3 text-[#2563EB] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white">
                <Icon size={26} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-[#2563EB]">
                {title}
              </h3>
              <p className="mt-3 leading-7 text-slate-600">{text}</p>
              <div className="mt-5 h-1 w-10 rounded-full bg-[#2563EB]/40 transition-all duration-300 group-hover:w-20 group-hover:bg-[#2563EB]" />
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="font-bold uppercase tracking-widest text-[#2563EB]">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Start learning in three simple steps
            </h2>
          </div>

          <div className="relative grid gap-8 md:grid-cols-3">
            <div className="absolute left-[16%] right-[16%] top-7 hidden border-t-2 border-dashed border-[#2563EB]/30 md:block" />

            {steps.map((step, index) => (
              <div key={step.title} className="relative text-center">
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2563EB] text-xl font-black text-white shadow-lg shadow-blue-200 ring-8 ring-white transition-transform duration-300 hover:scale-110">
                  {index + 1}
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mx-auto mt-2 max-w-xs leading-7 text-slate-500">
                  {step.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to action */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl academy-hero px-8 py-14 text-center text-white shadow-xl md:px-16">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 h-64 w-64 rounded-full bg-indigo-300/20 blur-2xl" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold md:text-4xl">
              Ready to start learning?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-indigo-100">
              Browse our courses and join an upcoming batch to begin building
              your skills today.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/courses"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-academy-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-indigo-50"
              >
                Browse Courses
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/student/login"
                className="rounded-xl border border-white/30 px-6 py-3.5 font-bold transition hover:-translate-y-0.5 hover:bg-white/10"
              >
                Student Login
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
