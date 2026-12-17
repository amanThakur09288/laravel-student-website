// import { useEffect, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getCourse } from "../api/courseApi";
// import { getQuizzes } from "../api/quizApi";
// import PageHeader from "../components/common/PageHeader";
// import EnrollButton from "../components/common/EnrollButton";
// import { getStudentDashboard } from "../api/studentLearningApi";

// const formatPrice = (price) =>
//   new Intl.NumberFormat("en-IN").format(Number(price) || 0);

// const formatDate = (date) => {
//   if (!date) return "";

//   const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

//   if (!year) return "";

//   return new Intl.DateTimeFormat("en-IN", {
//     day: "2-digit",
//     month: "short",
//     year: "numeric",
//   }).format(new Date(year, month - 1, day));
// };

// const formatTime = (time) => {
//   if (!time) return "";

//   const [hours, minutes] = String(time).split(":");
//   const date = new Date();

//   date.setHours(Number(hours), Number(minutes));

//   return date.toLocaleTimeString("en-IN", {
//     hour: "2-digit",
//     minute: "2-digit",
//   });
// };

// const formatDuration = (seconds) => {
//   if (
//     seconds === null ||
//     seconds === undefined ||
//     !Number.isFinite(Number(seconds))
//   ) {
//     return "";
//   }

//   const totalSeconds = Math.floor(Number(seconds));

//   const hours = Math.floor(totalSeconds / 3600);
//   const minutes = Math.floor((totalSeconds % 3600) / 60);
//   const remainingSeconds = totalSeconds % 60;

//   if (hours > 0) {
//     return `${hours}:${String(minutes).padStart(
//       2,
//       "0",
//     )}:${String(remainingSeconds).padStart(2, "0")}`;
//   }

//   return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
// };

// const getStatusStyle = (status) => {
//   const styles = {
//     "Enrolling Open": "bg-emerald-50 text-emerald-700 border-emerald-200",
//     "Filling Fast": "bg-orange-50 text-orange-700 border-orange-200",
//     "Few Seats Left": "bg-orange-50 text-orange-700 border-orange-200",
//     "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
//     "Sold Out": "bg-red-50 text-red-700 border-red-200",
//   };

//   return styles[status] || "bg-slate-50 text-gray-700 border-slate-200";
// };

// const toText = (item) =>
//   typeof item === "string" ? item : (item?.title ?? item?.name ?? "");

// const toList = (value) =>
//   Array.isArray(value) ? value.map(toText).filter(Boolean) : [];

// const toArray = (value) => (Array.isArray(value) ? value : []);

// const SectionTitle = ({ eyebrow, title, description }) => (
//   <div className="mb-7">
//     {eyebrow && (
//       <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
//         {eyebrow}
//       </p>
//     )}

//     <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>

//     {description && (
//       <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
//         {description}
//       </p>
//     )}
//   </div>
// );

// const InfoItem = ({ icon, label, value }) => (
//   <div className="flex items-start gap-3">
//     <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
//       {icon}
//     </div>

//     <div>
//       <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
//         {label}
//       </p>

//       <p className="mt-1 text-sm font-semibold text-slate-800">
//         {value || "Not specified"}
//       </p>
//     </div>
//   </div>
// );

// const CurriculumItem = ({ module, index }) => {
//   const [open, setOpen] = useState(index === 0);
//   const topics = toList(module?.topics);

//   return (
//     <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
//       <button
//         type="button"
//         onClick={() => setOpen((previous) => !previous)}
//         className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
//         aria-expanded={open}
//       >
//         <div className="flex items-center gap-4">
//           <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
//             {String(index + 1).padStart(2, "0")}
//           </span>

//           <span className="font-semibold text-slate-800">{module?.title}</span>
//         </div>

//         <span
//           className={`text-xl text-slate-400 transition-transform ${
//             open ? "rotate-180" : ""
//           }`}
//         >
//           ⌄
//         </span>
//       </button>

//       {open && (
//         <div className="border-t border-slate-100 bg-slate-50 px-5 py-5">
//           {module?.description && (
//             <p className="mb-4 text-sm leading-6 text-slate-600">
//               {module.description}
//             </p>
//           )}

//           {topics.length > 0 && (
//             <ul className="grid gap-3 sm:grid-cols-2">
//               {topics.map((topic, topicIndex) => (
//                 <li
//                   key={topicIndex}
//                   className="flex items-start gap-3 text-sm text-slate-600"
//                 >
//                   <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
//                     ✓
//                   </span>

//                   <span>{topic}</span>
//                 </li>
//               ))}
//             </ul>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// const FaqItem = ({ faq, index }) => {
//   const [open, setOpen] = useState(index === 0);

//   return (
//     <div className="border-b border-slate-200 last:border-b-0">
//       <button
//         type="button"
//         onClick={() => setOpen((previous) => !previous)}
//         className="flex w-full items-center justify-between gap-5 py-5 text-left"
//         aria-expanded={open}
//       >
//         <span className="font-semibold text-slate-800">{faq?.question}</span>

//         <span className="shrink-0 text-xl text-[#2563EB]">
//           {open ? "−" : "+"}
//         </span>
//       </button>

//       {open && (
//         <div className="whitespace-pre-line pb-5 pr-8 text-sm leading-7 text-slate-600">
//           {faq?.answer}
//         </div>
//       )}
//     </div>
//   );
// };

// const VideoSectionItem = ({
//   section,
//   courseId,
//   courseSlug,
//   quizzes = [],
//   isLoggedIn,
//   isEnrolled,
//   enrollmentChecking,
//   onRequireLogin,
// }) => {
//   const lessons = toArray(section?.lessons);

//   const [activeLessonId, setActiveLessonId] = useState(null);
//   const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);

//   const activeLesson = lessons.find(
//     (lesson) => Number(lesson.id) === Number(activeLessonId),
//   );

//   const lessonQuizzes = activeLesson
//     ? quizzes.filter(
//         (quiz) =>
//           Number(quiz.course_id) === Number(courseId) &&
//           Number(quiz.course_section_id) === Number(section.id) &&
//           Number(quiz.course_lesson_id) === Number(activeLesson.id),
//       )
//     : [];

//   // Do not keep a protected video selected after logout or loss of enrollment.
//   useEffect(() => {
//     if (
//       activeLesson &&
//       !activeLesson.is_preview &&
//       (!isLoggedIn || (!enrollmentChecking && !isEnrolled))
//     ) {
//       setActiveLessonId(null);
//     }
//   }, [activeLesson, isLoggedIn, isEnrolled, enrollmentChecking]);

//   const handleLessonSelect = (lesson) => {
//     if (!lesson?.video_url) {
//       return;
//     }

//     // Preview videos are available without login or enrollment.
//     if (lesson.is_preview) {
//       setShowEnrollmentModal(false);
//       setActiveLessonId(lesson.id);
//       return;
//     }

//     // Login is required for protected lessons.
//     if (!isLoggedIn) {
//       onRequireLogin();
//       return;
//     }

//     // Wait until enrollment status has been verified.
//     if (enrollmentChecking) {
//       return;
//     }

//     // Show enrollment popup instead of a toast.
//     if (!isEnrolled) {
//       setShowEnrollmentModal(true);
//       return;
//     }

//     setShowEnrollmentModal(false);
//     setActiveLessonId(lesson.id);
//   };

//   const canPlayActiveLesson =
//     Boolean(activeLesson?.video_url) &&
//     (Boolean(activeLesson?.is_preview) ||
//       (isLoggedIn && isEnrolled && !enrollmentChecking));

//   return (
//     <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
//         <div>
//           <div className="flex items-center gap-3">
//             <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-bold text-white">
//               {String(section?.sort_order ?? 1).padStart(2, "0")}
//             </span>

//             <div>
//               <h3 className="text-lg font-bold text-slate-900">
//                 {section?.title}
//               </h3>

//               <p className="mt-1 text-sm text-slate-500">
//                 {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
//               </p>
//             </div>
//           </div>

//           {section?.description && (
//             <p className="mt-3 text-sm leading-6 text-slate-500">
//               {section.description}
//             </p>
//           )}
//         </div>

//         <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
//           Course Module
//         </span>
//       </div>

//       {lessons.length > 0 ? (
//         <div className="grid grid-cols-1 lg:grid-cols-12">
//           <div className="bg-slate-950 p-4 sm:p-5 lg:col-span-8">
//             <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
//               {canPlayActiveLesson ? (
//                 <video
//                   key={activeLesson.id}
//                   src={activeLesson.video_url}
//                   controls
//                   playsInline
//                   preload="metadata"
//                   controlsList="nodownload"
//                   disablePictureInPicture
//                   className="h-full w-full bg-black object-contain"
//                   onContextMenu={(event) => event.preventDefault()}
//                 >
//                   Your browser does not support HTML5 video.
//                 </video>
//               ) : (
//                 <div className="px-5 text-center">
//                   <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl text-white">
//                     {activeLesson?.is_preview ? "▶" : "🔒"}
//                   </div>

//                   <h4 className="mt-5 text-lg font-bold text-white sm:text-xl">
//                     {enrollmentChecking && isLoggedIn
//                       ? "Checking enrollment..."
//                       : activeLesson
//                         ? "Your lesson is ready"
//                         : "Start your learning journey"}
//                   </h4>

//                   <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-300">
//                     {activeLesson
//                       ? "Select an available lesson from the playlist to start watching."
//                       : "Select a preview lesson or enroll in this course to access protected lessons."}
//                   </p>

//                   {!isLoggedIn && activeLesson && !activeLesson.is_preview && (
//                     <button
//                       type="button"
//                       onClick={onRequireLogin}
//                       className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                     >
//                       Login to Watch
//                     </button>
//                   )}

//                   {isLoggedIn &&
//                     !isEnrolled &&
//                     !enrollmentChecking &&
//                     activeLesson &&
//                     !activeLesson.is_preview && (
//                       <button
//                         type="button"
//                         onClick={() => setShowEnrollmentModal(true)}
//                         className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                       >
//                         Enroll to Watch
//                       </button>
//                     )}
//                 </div>
//               )}
//             </div>

//             <div className="mt-5">
//               <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
//                 Now learning
//               </p>

//               <h4 className="mt-2 text-lg font-bold text-white">
//                 {activeLesson?.title || "Select a lesson"}
//               </h4>

//               <p className="mt-2 text-sm leading-6 text-slate-400">
//                 {activeLesson?.description ||
//                   "Choose a lesson from the playlist to view its details and start learning."}
//               </p>
//             </div>

//             {activeLesson && lessonQuizzes.length > 0 && (
//               <div className="mt-6 border-t border-white/10 pt-5">
//                 <div className="mb-4 flex items-center justify-between gap-3">
//                   <h4 className="font-bold text-white">Practice Quiz</h4>

//                   <span className="text-xs text-slate-400">
//                     {lessonQuizzes.length} available
//                   </span>
//                 </div>

//                 <div className="space-y-3">
//                   {lessonQuizzes.map((quiz) => (
//                     <div
//                       key={quiz.id}
//                       className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
//                     >
//                       <div className="min-w-0">
//                         <h5 className="font-semibold text-white">
//                           {quiz.title}
//                         </h5>

//                         {quiz.description && (
//                           <p className="mt-1 text-sm text-slate-400">
//                             {quiz.description}
//                           </p>
//                         )}

//                         <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
//                           {Number(quiz.duration_minutes) > 0 && (
//                             <span>⏱ {quiz.duration_minutes} min</span>
//                           )}

//                           {quiz.total_marks !== null &&
//                             quiz.total_marks !== undefined && (
//                               <span>⭐ {quiz.total_marks} marks</span>
//                             )}

//                           {quiz.questions_count !== null &&
//                             quiz.questions_count !== undefined && (
//                               <span>❓ {quiz.questions_count} questions</span>
//                             )}
//                         </div>
//                       </div>

//                       {isLoggedIn ? (
//                         <Link
//                           to={`/quizzes/${quiz.id}`}
//                           className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//                         >
//                           Start Quiz →
//                         </Link>
//                       ) : (
//                         <button
//                           type="button"
//                           onClick={onRequireLogin}
//                           className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//                         >
//                           Login to Start Quiz →
//                         </button>
//                       )}
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <div className="bg-white lg:col-span-4">
//             <div className="border-b border-slate-100 px-5 py-4">
//               <h4 className="font-bold text-slate-900">Course Playlist</h4>
//               <p className="mt-1 text-xs text-slate-500">
//                 Select a lesson to continue
//               </p>
//             </div>

//             <div className="max-h-[540px] space-y-2 overflow-y-auto p-3">
//               {lessons.map((lesson, index) => {
//                 const isActive = Number(activeLessonId) === Number(lesson.id);
//                 const duration = formatDuration(lesson?.duration_seconds);

//                 return (
//                   <button
//                     key={lesson.id}
//                     type="button"
//                     onClick={() => handleLessonSelect(lesson)}
//                     disabled={
//                       enrollmentChecking && !lesson.is_preview && isLoggedIn
//                     }
//                     className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
//                       isActive
//                         ? "border-blue-200 bg-blue-50"
//                         : "border-transparent hover:border-slate-200 hover:bg-slate-50"
//                     } disabled:cursor-wait disabled:opacity-70`}
//                   >
//                     <span
//                       className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
//                         isActive
//                           ? "bg-[#2563EB] text-white"
//                           : "bg-slate-100 text-slate-600"
//                       }`}
//                     >
//                       {isActive ? "▶" : String(index + 1).padStart(2, "0")}
//                     </span>

//                     <span className="min-w-0 flex-1">
//                       <span
//                         className={`block text-sm font-semibold ${
//                           isActive ? "text-blue-700" : "text-slate-800"
//                         }`}
//                       >
//                         {lesson.title}
//                       </span>

//                       <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
//                         {duration && <span>{duration}</span>}

//                         {lesson?.is_preview ? (
//                           <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
//                             Free Preview
//                           </span>
//                         ) : (
//                           <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
//                             {!isLoggedIn
//                               ? "Login required"
//                               : enrollmentChecking
//                                 ? "Checking..."
//                                 : isEnrolled
//                                   ? "Enrolled"
//                                   : "Enrollment required"}
//                           </span>
//                         )}
//                       </span>
//                     </span>
//                   </button>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       ) : (
//         <div className="p-8 text-center text-sm text-slate-500">
//           No video lessons are available in this section.
//         </div>
//       )}

//       {/* Enrollment popup */}
//       {showEnrollmentModal && (
//         <div
//           className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm"
//           onClick={() => setShowEnrollmentModal(false)}
//         >
//           <div
//             role="dialog"
//             aria-modal="true"
//             aria-labelledby={`enrollment-title-${section.id}`}
//             className="relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8"
//             onClick={(event) => event.stopPropagation()}
//           >
//             <button
//               type="button"
//               aria-label="Close"
//               onClick={() => setShowEnrollmentModal(false)}
//               className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200"
//             >
//               ×
//             </button>

//             <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
//               🎓
//             </div>

//             <h3
//               id={`enrollment-title-${section.id}`}
//               className="mt-5 text-xl font-bold text-slate-900"
//             >
//               Enroll to Unlock This Lesson
//             </h3>

//             <p className="mt-3 text-sm leading-6 text-slate-600">
//               This lesson is available to enrolled students only. Enroll in this
//               course to unlock all protected video lessons and continue your
//               learning journey.
//             </p>

//             <div className="mt-6 flex flex-col gap-3">
//               <a
//                 href="#batches"
//                 onClick={() => setShowEnrollmentModal(false)}
//                 className="inline-flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//               >
//                 View Available Batches
//               </a>

//               <button
//                 type="button"
//                 onClick={() => setShowEnrollmentModal(false)}
//                 className="w-full rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
//               >
//                 Maybe Later
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// /*
// |--------------------------------------------------------------------------
// | One upcoming batch of this course
// |--------------------------------------------------------------------------
// */

// const BatchItem = ({ batch, courseId }) => {
//   const isSoldOut = batch.status === "Sold Out";
//   const hasDiscount = Number(batch.discounted_fee) > 0;

//   const timing =
//     batch.class_start_time && batch.class_end_time
//       ? `${formatTime(batch.class_start_time)} - ${formatTime(
//           batch.class_end_time,
//         )}`
//       : "";

//   const details = [
//     ["📅", "Starts", formatDate(batch.start_date)],
//     ["⏰", "Timing", timing],
//     ["🗓", "Days", batch.class_days],
//     [
//       "💻",
//       "Mode",
//       batch.location && batch.mode !== "Online"
//         ? `${batch.mode} - ${batch.location}`
//         : batch.mode,
//     ],
//   ];

//   return (
//     <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl sm:p-6">
//       <div className="flex flex-wrap items-start justify-between gap-3">
//         <h3 className="text-lg font-bold text-slate-900">{batch.batch_name}</h3>

//         <span
//           className={`rounded-full border px-3 py-1 text-xs font-bold ${getStatusStyle(
//             batch.status,
//           )}`}
//         >
//           {batch.status}
//         </span>
//       </div>

//       <div className="mt-4 grid gap-3 sm:grid-cols-2">
//         {details.map(([icon, label, value]) =>
//           value ? (
//             <p key={label} className="flex items-start gap-2 text-sm">
//               <span>{icon}</span>

//               <span className="text-slate-500">
//                 {label}:{" "}
//                 <strong className="font-semibold text-slate-800">
//                   {value}
//                 </strong>
//               </span>
//             </p>
//           ) : null,
//         )}
//       </div>

//       <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
//         <div>
//           {hasDiscount ? (
//             <p className="flex items-end gap-2">
//               <span className="text-xl font-bold text-[#1D4ED8]">
//                 Rs. {formatPrice(batch.discounted_fee)}
//               </span>

//               <span className="pb-0.5 text-sm text-slate-400 line-through">
//                 Rs. {formatPrice(batch.fee)}
//               </span>
//             </p>
//           ) : (
//             <p className="text-xl font-bold text-[#1D4ED8]">
//               Rs. {formatPrice(batch.fee)}
//             </p>
//           )}

//           <p className="mt-1 text-xs text-slate-500">
//             {batch.available_seats} of {batch.total_seats} seats available
//           </p>
//         </div>

//         <div className="flex flex-wrap gap-2">
//           <Link
//             to={`/upcoming-batches/${batch.slug}`}
//             className="rounded-lg border border-[#2563EB] px-4 py-2.5 text-sm font-bold text-[#2563EB] transition hover:bg-blue-50"
//           >
//             View Details
//           </Link>

//           {isSoldOut ? (
//             <Link
//               to="/contact"
//               className="rounded-lg bg-slate-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-600"
//             >
//               Contact Us
//             </Link>
//           ) : (
//             <EnrollButton
//               courseId={courseId}
//               batchId={batch.id}
//               className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// /*
// |--------------------------------------------------------------------------
// | PAGE
// |--------------------------------------------------------------------------
// */

// const CourseDetails = () => {
//   const { slug } = useParams();
//   const student = useSelector((state) => state.studentAuth?.user);
//   const isLoggedIn = Boolean(student);

//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [isEnrolled, setIsEnrolled] = useState(false);
//   const [enrollmentChecking, setEnrollmentChecking] = useState(true);

//   const requireLogin = () => setShowLoginModal(true);

//   const [course, setCourse] = useState(null);
//   const [quizzes, setQuizzes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     let cancelled = false;

//     const fetchCourse = async () => {
//       try {
//         setLoading(true);

//         const response = await getCourse(slug);

//         if (!cancelled) {
//           setCourse(response?.data ?? null);
//         }
//       } catch (error) {
//         console.error("Failed to fetch course:", error);

//         if (!cancelled) {
//           setCourse(null);
//           toast.error(
//             error?.response?.data?.message || "Unable to load course details.",
//           );
//         }
//       } finally {
//         if (!cancelled) {
//           setLoading(false);
//         }
//       }
//     };

//     const fetchCourseQuizzes = async () => {
//       try {
//         const response = await getQuizzes();
//         const items = Array.isArray(response?.data) ? response.data : [];

//         if (!cancelled) {
//           setQuizzes(items);
//         }
//       } catch (error) {
//         // A quiz API failure should not prevent the course and its videos loading.
//         console.error("Failed to fetch course quizzes:", error);

//         if (!cancelled) {
//           setQuizzes([]);
//         }
//       }
//     };

//     setQuizzes([]);
//     fetchCourse();
//     fetchCourseQuizzes();

//     return () => {
//       cancelled = true;
//     };
//   }, [slug]);

//   useEffect(() => {
//     let cancelled = false;

//     const checkEnrollment = async () => {
//       if (!student || !course?.id) {
//         setIsEnrolled(false);
//         setEnrollmentChecking(false);
//         return;
//       }

//       setEnrollmentChecking(true);

//       try {
//         const response = await getStudentDashboard();

//         const enrolledCourses = response?.data?.courses || [];

//         const found = enrolledCourses.some(
//           (item) => Number(item.course?.id) === Number(course.id),
//         );

//         if (!cancelled) {
//           setIsEnrolled(found);
//         }
//       } catch (error) {
//         console.error("Unable to check course enrollment:", error);

//         if (!cancelled) {
//           setIsEnrolled(false);
//         }
//       } finally {
//         if (!cancelled) {
//           setEnrollmentChecking(false);
//         }
//       }
//     };

//     checkEnrollment();

//     return () => {
//       cancelled = true;
//     };
//   }, [student, course?.id]);

//   if (loading) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
//         <div className="text-center">
//           <div className="mx-auto h-10 w-10 animate-spin rounded-full border-[3px] border-slate-200 border-t-[#2563EB]" />

//           <p className="mt-4 text-sm text-slate-500">
//             Loading course details...
//           </p>
//         </div>
//       </section>
//     );
//   }

//   if (!course) {
//     return (
//       <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
//         <div className="max-w-md text-center">
//           <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#2563EB]/10 text-3xl">
//             📚
//           </div>

//           <h1 className="mt-6 text-3xl font-bold text-slate-900">
//             Course Not Found
//           </h1>

//           <p className="mt-3 text-slate-600">
//             The course you are looking for could not be found.
//           </p>

//           <Link
//             to="/courses"
//             className="mt-7 inline-flex rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//           >
//             View All Courses
//           </Link>
//         </div>
//       </section>
//     );
//   }

//   const batches = toArray(course.batches);
//   const sections = toArray(course.sections);

//   const learningOutcomes = toList(course.learning_outcomes);
//   const curriculum = toArray(course.curriculum);
//   const prerequisites = toList(course.prerequisites);
//   const whoShouldJoin = toList(course.who_should_join);
//   const features = toList(course.course_features);
//   const faqs = toArray(course.faqs);

//   return (
//     <div className="bg-slate-50">
//       <PageHeader title="Courses" />

//       {/* HERO */}
//       <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB]">
//         <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
//         <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/5" />

//         <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
//           <div className="max-w-4xl">
//             <div className="flex flex-wrap gap-3">
//               {course.category && (
//                 <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
//                   {course.category}
//                 </span>
//               )}

//               {course.level && (
//                 <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
//                   {course.level} Level
//                 </span>
//               )}
//             </div>

//             <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
//               {course.course_name}
//             </h1>

//             {course.short_description && (
//               <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
//                 {course.short_description}
//               </p>
//             )}

//             <div className="mt-7 flex flex-wrap gap-3">
//               {course.duration && (
//                 <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
//                   ⏱ {course.duration}
//                 </div>
//               )}

//               {course.total_hours ? (
//                 <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
//                   📖 {course.total_hours} Hours
//                 </div>
//               ) : null}

//               <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
//                 🎓 {batches.length} Upcoming{" "}
//                 {batches.length === 1 ? "Batch" : "Batches"}
//               </div>
//             </div>

//             <div className="mt-8 flex flex-wrap gap-3">
//               <a
//                 href="#batches"
//                 className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#1D4ED8] shadow-lg transition hover:bg-slate-100"
//               >
//                 View Batch Scheduled
//               </a>

//               <Link
//                 to="/contact"
//                 className="rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
//               >
//                 Enquire Now
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* QUICK INFO */}
//       <section className="border-b border-slate-200 bg-white">
//         <div className="mx-auto grid max-w-[1170px] grid-cols-1 divide-y divide-gray-100 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
//           <div className="py-6 sm:px-6">
//             <InfoItem icon="📊" label="Level" value={course.level} />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem icon="🎓" label="Duration" value={course.duration} />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem
//               icon="⏰"
//               label="Total Hours"
//               value={course.total_hours ? `${course.total_hours} Hours` : ""}
//             />
//           </div>

//           <div className="py-6 sm:px-6">
//             <InfoItem
//               icon="📅"
//               label="Next Batch"
//               value={
//                 batches[0]?.start_date
//                   ? formatDate(batches[0].start_date)
//                   : "To be announced"
//               }
//             />
//           </div>
//         </div>
//       </section>

//       {/* MAIN CONTENT */}
//       <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//         <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">
//           <div className="space-y-14 lg:col-span-2">
//             {/* Overview */}
//             {(course.course_description || course.short_description) && (
//               <section>
//                 <SectionTitle
//                   eyebrow="About the Course"
//                   title="Course Overview"
//                 />

//                 <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
//                   <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
//                     {course.course_description || course.short_description}
//                   </p>
//                 </div>
//               </section>
//             )}

//             {/* Course Videos */}
//             {sections.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Course Content"
//                   title="Video Lessons"
//                   description="Learn step by step through the video lessons in each course section."
//                 />

//                 <div className="space-y-4">
//                   {sections?.map((section) => (
//                     <VideoSectionItem
//                       key={section.id}
//                       section={section}
//                       courseId={course.id}
//                       quizzes={quizzes}
//                       isLoggedIn={isLoggedIn}
//                       isEnrolled={isEnrolled}
//                       enrollmentChecking={enrollmentChecking}
//                       onRequireLogin={requireLogin}
//                       courseSlug={slug}
//                     />
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Upcoming batches */}
//             <section id="batches" className="scroll-mt-6">
//               <SectionTitle
//                 eyebrow="Join a Batch"
//                 title="Batch Scheduled"
//                 description="Choose the batch that suits your schedule and reserve your seat."
//               />

//               {batches.length > 0 ? (
//                 <div className="space-y-4">
//                   {batches.map((batch) => (
//                     <BatchItem
//                       key={batch.id}
//                       batch={batch}
//                       courseId={course.id}
//                     />
//                   ))}
//                 </div>
//               ) : (
//                 <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
//                   <p className="text-base font-semibold text-slate-800">
//                     No batch is scheduled right now
//                   </p>

//                   <p className="mt-2 text-sm text-slate-600">
//                     Contact us and we will let you know when the next batch
//                     starts.
//                   </p>

//                   <Link
//                     to="/contact"
//                     className="mt-5 inline-flex rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
//                   >
//                     Contact Us
//                   </Link>
//                 </div>
//               )}
//             </section>

//             {/* Learning outcomes */}
//             {learningOutcomes.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Your Benefits"
//                   title="What You Will Learn"
//                   description="By the end of this course, you will be able to:"
//                 />

//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {learningOutcomes.map((outcome, index) => (
//                     <div
//                       key={index}
//                       className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
//                     >
//                       <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
//                         ✓
//                       </span>

//                       <p className="text-sm leading-6 text-slate-600">
//                         {outcome}
//                       </p>
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Curriculum */}
//             {curriculum.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Course Content"
//                   title="Curriculum"
//                   description="A practical, project-focused curriculum designed to take you from fundamentals to real-world implementation."
//                 />

//                 <div className="space-y-3">
//                   {curriculum.map((module, index) => (
//                     <CurriculumItem key={index} module={module} index={index} />
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* Prerequisites */}
//             {prerequisites.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Before You Start"
//                   title="Prerequisites"
//                 />

//                 <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//                   <ul className="space-y-4">
//                     {prerequisites.map((item, index) => (
//                       <li
//                         key={index}
//                         className="flex items-start gap-3 text-sm text-slate-600"
//                       >
//                         <span className="mt-0.5 text-[#2563EB]">✓</span>
//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               </section>
//             )}

//             {/* Who should join */}
//             {whoShouldJoin.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Is This For You?"
//                   title="Who Should Join?"
//                 />

//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {whoShouldJoin.map((person, index) => (
//                     <div
//                       key={index}
//                       className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm"
//                     >
//                       {person}
//                     </div>
//                   ))}
//                 </div>
//               </section>
//             )}

//             {/* FAQs */}
//             {faqs.length > 0 && (
//               <section>
//                 <SectionTitle
//                   eyebrow="Need Help?"
//                   title="Frequently Asked Questions"
//                 />

//                 <div className="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm">
//                   {faqs.map((faq, index) => (
//                     <FaqItem key={index} faq={faq} index={index} />
//                   ))}
//                 </div>
//               </section>
//             )}
//           </div>

//           {/* SIDEBAR */}
//           <aside className="lg:col-span-1">
//             <div className="space-y-5 lg:sticky lg:top-24">
//               <div className="rounded-3xl bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB] p-7 text-white shadow-xl shadow-blue-900/15">
//                 <p className="text-sm font-medium text-white/60">
//                   Interested in this course?
//                 </p>

//                 <h3 className="mt-2 text-2xl font-bold">
//                   Start Learning Today
//                 </h3>

//                 <p className="mt-3 text-sm leading-6 text-white/70">
//                   Pick a batch, or contact our team and we will help you choose
//                   the right one.
//                 </p>

//                 <EnrollButton
//                   courseId={course.id}
//                   className="mt-6 flex w-full justify-center rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-[#1D4ED8] transition hover:bg-blue-50"
//                 />

//                 <a
//                   href="#batches"
//                   className="mt-3 flex w-full justify-center rounded-lg border border-white/30 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
//                 >
//                   View Batches
//                 </a>

//                 <Link
//                   to="/contact"
//                   className="mt-3 flex w-full justify-center rounded-lg border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
//                 >
//                   Contact Us
//                 </Link>
//               </div>

//               {features.length > 0 && (
//                 <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//                   <h3 className="font-bold text-slate-900">
//                     Course Highlights
//                   </h3>

//                   <ul className="mt-4 space-y-3">
//                     {features.map((item, index) => (
//                       <li
//                         key={index}
//                         className="flex gap-3 text-sm leading-6 text-slate-600"
//                       >
//                         <span className="text-emerald-500">✓</span>
//                         {item}
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </div>
//           </aside>
//         </div>
//       </main>

//       {/* FINAL CTA */}
//       <section className="bg-[#2563EB]">
//         <div className="mx-auto max-w-[1170px] px-4 py-12 text-center sm:py-16">
//           <h2 className="text-2xl font-bold text-white sm:text-3xl">
//             Ready to Start Your Learning Journey?
//           </h2>

//           <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
//             Seats are limited. Contact our team today to secure your place in
//             the next batch.
//           </p>

//           <div className="mt-7 flex flex-wrap justify-center gap-3">
//             <Link
//               to="/contact"
//               className="inline-flex rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[#1D4ED8] shadow-lg transition hover:bg-slate-100"
//             >
//               Contact Us
//             </Link>

//             <Link
//               to="/courses"
//               className="inline-flex rounded-lg border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
//             >
//               Browse All Courses
//             </Link>
//           </div>
//         </div>
//       </section>

//       <LoginRequiredModal
//         open={showLoginModal}
//         onClose={() => setShowLoginModal(false)}
//         text={
//           "Please log in to your student account to watch course videos and attempt quizzes. Your learning journey is just one step away!"
//         }
//       />
//     </div>
//   );
// };

// export default CourseDetails;

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import LoginRequiredModal from "../components/common/LoginRequiredModal";
import { getCourse } from "../api/courseApi";
import { getQuizzes } from "../api/quizApi";
import PageHeader from "../components/common/PageHeader";
import EnrollButton from "../components/common/EnrollButton";
import { getStudentDashboard } from "../api/studentLearningApi";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN").format(Number(price) || 0);

const formatDate = (date) => {
  if (!date) return "";

  const [year, month, day] = String(date).slice(0, 10).split("-").map(Number);

  if (!year) return "";

  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(year, month - 1, day));
};

const formatTime = (time) => {
  if (!time) return "";

  const [hours, minutes] = String(time).split(":");
  const date = new Date();

  date.setHours(Number(hours), Number(minutes));

  return date.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatDuration = (seconds) => {
  if (
    seconds === null ||
    seconds === undefined ||
    !Number.isFinite(Number(seconds))
  ) {
    return "";
  }

  const totalSeconds = Math.floor(Number(seconds));

  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const remainingSeconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
};

const getStatusStyle = (status) => {
  const styles = {
    "Enrolling Open": "bg-emerald-50 text-emerald-700 border-emerald-200",
    "Filling Fast": "bg-orange-50 text-orange-700 border-orange-200",
    "Few Seats Left": "bg-orange-50 text-orange-700 border-orange-200",
    "Coming Soon": "bg-blue-50 text-blue-700 border-blue-200",
    "Sold Out": "bg-red-50 text-red-700 border-red-200",
  };

  return styles[status] || "bg-slate-50 text-gray-700 border-slate-200";
};

const toText = (item) =>
  typeof item === "string" ? item : (item?.title ?? item?.name ?? "");

const toList = (value) =>
  Array.isArray(value) ? value.map(toText).filter(Boolean) : [];

const toArray = (value) => (Array.isArray(value) ? value : []);

const SectionTitle = ({ eyebrow, title, description }) => (
  <div className="mb-7">
    {eyebrow && (
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.15em] text-[#2563EB]">
        {eyebrow}
      </p>
    )}

    <h2 className="text-2xl font-bold text-slate-900 sm:text-3xl">{title}</h2>

    {description && (
      <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
        {description}
      </p>
    )}
  </div>
);

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start gap-3">
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#2563EB]/10 text-[#2563EB]">
      {icon}
    </div>

    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 text-sm font-semibold text-slate-800">
        {value || "Not specified"}
      </p>
    </div>
  </div>
);

const CurriculumItem = ({ module, index }) => {
  const [open, setOpen] = useState(index === 0);
  const topics = toList(module?.topics);

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
        aria-expanded={open}
      >
        <div className="flex items-center gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-sm font-bold text-white">
            {String(index + 1).padStart(2, "0")}
          </span>

          <span className="font-semibold text-slate-800">{module?.title}</span>
        </div>

        <span
          className={`text-xl text-slate-400 transition-transform ${
            open ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-slate-50 px-5 py-5">
          {module?.description && (
            <p className="mb-4 text-sm leading-6 text-slate-600">
              {module.description}
            </p>
          )}

          {topics.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2">
              {topics.map((topic, topicIndex) => (
                <li
                  key={topicIndex}
                  className="flex items-start gap-3 text-sm text-slate-600"
                >
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
                    ✓
                  </span>

                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

const FaqItem = ({ faq, index }) => {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="border-b border-slate-200 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        className="flex w-full items-center justify-between gap-5 py-5 text-left"
        aria-expanded={open}
      >
        <span className="font-semibold text-slate-800">{faq?.question}</span>

        <span className="shrink-0 text-xl text-[#2563EB]">
          {open ? "−" : "+"}
        </span>
      </button>

      {open && (
        <div className="whitespace-pre-line pb-5 pr-8 text-sm leading-7 text-slate-600">
          {faq?.answer}
        </div>
      )}
    </div>
  );
};

const VideoSectionItem = ({
  section,
  courseId,
  courseSlug,
  quizzes = [],
  isLoggedIn,
  isEnrolled,
  enrollmentChecking,
  onRequireLogin,
}) => {
  const lessons = toArray(section?.lessons);

  const [activeLessonId, setActiveLessonId] = useState(null);
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);

  const activeLesson = lessons.find(
    (lesson) => Number(lesson.id) === Number(activeLessonId),
  );

  // Use Laravel's protected streaming endpoint instead of the raw video_url.
  // The browser sends the Sanctum session cookie with this cross-origin request.
  const apiBaseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

  const videoStreamUrl =
    apiBaseURL && courseSlug && activeLesson?.id
      ? `${apiBaseURL}/public/courses/${encodeURIComponent(courseSlug)}/lessons/${activeLesson.id}/video`
      : null;

  const lessonQuizzes = activeLesson
    ? quizzes.filter(
        (quiz) =>
          Number(quiz.course_id) === Number(courseId) &&
          Number(quiz.course_section_id) === Number(section.id) &&
          Number(quiz.course_lesson_id) === Number(activeLesson.id),
      )
    : [];

  // Do not keep a protected video selected after logout or loss of enrollment.
  useEffect(() => {
    if (
      activeLesson &&
      !activeLesson.is_preview &&
      (!isLoggedIn || (!enrollmentChecking && !isEnrolled))
    ) {
      setActiveLessonId(null);
    }
  }, [activeLesson, isLoggedIn, isEnrolled, enrollmentChecking]);

  const handleLessonSelect = (lesson) => {
    if (!lesson?.video_url) {
      return;
    }

    // Preview videos are available without login or enrollment.
    if (lesson.is_preview) {
      setShowEnrollmentModal(false);
      setActiveLessonId(lesson.id);
      return;
    }

    // Login is required for protected lessons.
    if (!isLoggedIn) {
      onRequireLogin();
      return;
    }

    // Wait until enrollment status has been verified.
    if (enrollmentChecking) {
      return;
    }

    // Show enrollment popup instead of a toast.
    if (!isEnrolled) {
      setShowEnrollmentModal(true);
      return;
    }

    setShowEnrollmentModal(false);
    setActiveLessonId(lesson.id);
  };

  const canPlayActiveLesson =
    Boolean(activeLesson?.video_url) &&
    (Boolean(activeLesson?.is_preview) ||
      (isLoggedIn && isEnrolled && !enrollmentChecking));

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-5 sm:px-6">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2563EB] text-sm font-bold text-white">
              {String(section?.sort_order ?? 1).padStart(2, "0")}
            </span>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                {section?.title}
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
              </p>
            </div>
          </div>

          {section?.description && (
            <p className="mt-3 text-sm leading-6 text-slate-500">
              {section.description}
            </p>
          )}
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          Course Module
        </span>
      </div>

      {lessons.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-slate-950 p-4 sm:p-5 lg:col-span-8">
            <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
              {canPlayActiveLesson ? (
                <video
                  key={activeLesson.id}
                  crossOrigin="use-credentials"
                  src={videoStreamUrl}
                  controls
                  playsInline
                  preload="metadata"
                  controlsList="nodownload"
                  disablePictureInPicture
                  className="h-full w-full bg-black object-contain"
                  onContextMenu={(event) => event.preventDefault()}
                >
                  Your browser does not support HTML5 video.
                </video>
              ) : (
                <div className="px-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl text-white">
                    {activeLesson?.is_preview ? "▶" : "🔒"}
                  </div>

                  <h4 className="mt-5 text-lg font-bold text-white sm:text-xl">
                    {enrollmentChecking && isLoggedIn
                      ? "Checking enrollment..."
                      : activeLesson
                        ? "Your lesson is ready"
                        : "Start your learning journey"}
                  </h4>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-300">
                    {activeLesson
                      ? "Select an available lesson from the playlist to start watching."
                      : "Select a preview lesson or enroll in this course to access protected lessons."}
                  </p>

                  {!isLoggedIn && activeLesson && !activeLesson.is_preview && (
                    <button
                      type="button"
                      onClick={onRequireLogin}
                      className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Login to Watch
                    </button>
                  )}

                  {isLoggedIn &&
                    !isEnrolled &&
                    !enrollmentChecking &&
                    activeLesson &&
                    !activeLesson.is_preview && (
                      <button
                        type="button"
                        onClick={() => setShowEnrollmentModal(true)}
                        className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                      >
                        Enroll to Watch
                      </button>
                    )}
                </div>
              )}
            </div>

            <div className="mt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                Now learning
              </p>

              <h4 className="mt-2 text-lg font-bold text-white">
                {activeLesson?.title || "Select a lesson"}
              </h4>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                {activeLesson?.description ||
                  "Choose a lesson from the playlist to view its details and start learning."}
              </p>
            </div>

            {activeLesson && lessonQuizzes.length > 0 && (
              <div className="mt-6 border-t border-white/10 pt-5">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <h4 className="font-bold text-white">Practice Quiz</h4>

                  <span className="text-xs text-slate-400">
                    {lessonQuizzes.length} available
                  </span>
                </div>

                <div className="space-y-3">
                  {lessonQuizzes.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <h5 className="font-semibold text-white">
                          {quiz.title}
                        </h5>

                        {quiz.description && (
                          <p className="mt-1 text-sm text-slate-400">
                            {quiz.description}
                          </p>
                        )}

                        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                          {Number(quiz.duration_minutes) > 0 && (
                            <span>⏱ {quiz.duration_minutes} min</span>
                          )}

                          {quiz.total_marks !== null &&
                            quiz.total_marks !== undefined && (
                              <span>⭐ {quiz.total_marks} marks</span>
                            )}

                          {quiz.questions_count !== null &&
                            quiz.questions_count !== undefined && (
                              <span>❓ {quiz.questions_count} questions</span>
                            )}
                        </div>
                      </div>

                      {isLoggedIn ? (
                        <Link
                          to={`/quizzes/${quiz.id}`}
                          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                        >
                          Start Quiz →
                        </Link>
                      ) : (
                        <button
                          type="button"
                          onClick={onRequireLogin}
                          className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                        >
                          Login to Start Quiz →
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="bg-white lg:col-span-4">
            <div className="border-b border-slate-100 px-5 py-4">
              <h4 className="font-bold text-slate-900">Course Playlist</h4>
              <p className="mt-1 text-xs text-slate-500">
                Select a lesson to continue
              </p>
            </div>

            <div className="max-h-[540px] space-y-2 overflow-y-auto p-3">
              {lessons.map((lesson, index) => {
                const isActive = Number(activeLessonId) === Number(lesson.id);
                const duration = formatDuration(lesson?.duration_seconds);

                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => handleLessonSelect(lesson)}
                    disabled={
                      enrollmentChecking && !lesson.is_preview && isLoggedIn
                    }
                    className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                      isActive
                        ? "border-blue-200 bg-blue-50"
                        : "border-transparent hover:border-slate-200 hover:bg-slate-50"
                    } disabled:cursor-wait disabled:opacity-70`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
                        isActive
                          ? "bg-[#2563EB] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {isActive ? "▶" : String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span
                        className={`block text-sm font-semibold ${
                          isActive ? "text-blue-700" : "text-slate-800"
                        }`}
                      >
                        {lesson.title}
                      </span>

                      <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        {duration && <span>{duration}</span>}

                        {lesson?.is_preview ? (
                          <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-semibold text-emerald-700">
                            Free Preview
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                            {!isLoggedIn
                              ? "Login required"
                              : enrollmentChecking
                                ? "Checking..."
                                : isEnrolled
                                  ? "Enrolled"
                                  : "Enrollment required"}
                          </span>
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-8 text-center text-sm text-slate-500">
          No video lessons are available in this section.
        </div>
      )}

      {/* Enrollment popup */}
      {showEnrollmentModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 px-4 py-6 backdrop-blur-sm"
          onClick={() => setShowEnrollmentModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`enrollment-title-${section.id}`}
            className="relative w-full max-w-md rounded-2xl bg-white p-6 text-center shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close"
              onClick={() => setShowEnrollmentModal(false)}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-xl text-slate-500 transition hover:bg-slate-200"
            >
              ×
            </button>

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
              🎓
            </div>

            <h3
              id={`enrollment-title-${section.id}`}
              className="mt-5 text-xl font-bold text-slate-900"
            >
              Enroll to Unlock This Lesson
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              This lesson is available to enrolled students only. Enroll in this
              course to unlock all protected video lessons and continue your
              learning journey.
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href="#batches"
                onClick={() => setShowEnrollmentModal(false)}
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                View Available Batches
              </a>

              <button
                type="button"
                onClick={() => setShowEnrollmentModal(false)}
                className="w-full rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| One upcoming batch of this course
|--------------------------------------------------------------------------
*/

const BatchItem = ({ batch, courseId }) => {
  const isSoldOut = batch.status === "Sold Out";
  const hasDiscount = Number(batch.discounted_fee) > 0;

  const timing =
    batch.class_start_time && batch.class_end_time
      ? `${formatTime(batch.class_start_time)} - ${formatTime(
          batch.class_end_time,
        )}`
      : "";

  const details = [
    ["📅", "Starts", formatDate(batch.start_date)],
    ["⏰", "Timing", timing],
    ["🗓", "Days", batch.class_days],
    [
      "💻",
      "Mode",
      batch.location && batch.mode !== "Online"
        ? `${batch.mode} - ${batch.location}`
        : batch.mode,
    ],
  ];

  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xl sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-lg font-bold text-slate-900">{batch.batch_name}</h3>

        <span
          className={`rounded-full border px-3 py-1 text-xs font-bold ${getStatusStyle(
            batch.status,
          )}`}
        >
          {batch.status}
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {details.map(([icon, label, value]) =>
          value ? (
            <p key={label} className="flex items-start gap-2 text-sm">
              <span>{icon}</span>

              <span className="text-slate-500">
                {label}:{" "}
                <strong className="font-semibold text-slate-800">
                  {value}
                </strong>
              </span>
            </p>
          ) : null,
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <div>
          {hasDiscount ? (
            <p className="flex items-end gap-2">
              <span className="text-xl font-bold text-[#1D4ED8]">
                Rs. {formatPrice(batch.discounted_fee)}
              </span>

              <span className="pb-0.5 text-sm text-slate-400 line-through">
                Rs. {formatPrice(batch.fee)}
              </span>
            </p>
          ) : (
            <p className="text-xl font-bold text-[#1D4ED8]">
              Rs. {formatPrice(batch.fee)}
            </p>
          )}

          <p className="mt-1 text-xs text-slate-500">
            {batch.available_seats} of {batch.total_seats} seats available
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/upcoming-batches/${batch.slug}`}
            className="rounded-lg border border-[#2563EB] px-4 py-2.5 text-sm font-bold text-[#2563EB] transition hover:bg-blue-50"
          >
            View Details
          </Link>

          {isSoldOut ? (
            <Link
              to="/contact"
              className="rounded-lg bg-slate-500 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-slate-600"
            >
              Contact Us
            </Link>
          ) : (
            <EnrollButton
              courseId={courseId}
              batchId={batch.id}
              className="rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
            />
          )}
        </div>
      </div>
    </div>
  );
};

/*
|--------------------------------------------------------------------------
| PAGE
|--------------------------------------------------------------------------
*/

const CourseDetails = () => {
  const { slug } = useParams();
  const student = useSelector((state) => state.studentAuth?.user);
  const isLoggedIn = Boolean(student);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollmentChecking, setEnrollmentChecking] = useState(true);

  const requireLogin = () => setShowLoginModal(true);

  const [course, setCourse] = useState(null);
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const fetchCourse = async () => {
      try {
        setLoading(true);

        const response = await getCourse(slug);

        if (!cancelled) {
          setCourse(response?.data ?? null);
        }
      } catch (error) {
        console.error("Failed to fetch course:", error);

        if (!cancelled) {
          setCourse(null);
          toast.error(
            error?.response?.data?.message || "Unable to load course details.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    const fetchCourseQuizzes = async () => {
      try {
        const response = await getQuizzes();
        const items = Array.isArray(response?.data) ? response.data : [];

        if (!cancelled) {
          setQuizzes(items);
        }
      } catch (error) {
        // A quiz API failure should not prevent the course and its videos loading.
        console.error("Failed to fetch course quizzes:", error);

        if (!cancelled) {
          setQuizzes([]);
        }
      }
    };

    setQuizzes([]);
    fetchCourse();
    fetchCourseQuizzes();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    let cancelled = false;

    const checkEnrollment = async () => {
      if (!student || !course?.id) {
        setIsEnrolled(false);
        setEnrollmentChecking(false);
        return;
      }

      setEnrollmentChecking(true);

      try {
        const response = await getStudentDashboard();

        const enrolledCourses = response?.data?.courses || [];

        const found = enrolledCourses.some(
          (item) => Number(item.course?.id) === Number(course.id),
        );

        if (!cancelled) {
          setIsEnrolled(found);
        }
      } catch (error) {
        console.error("Unable to check course enrollment:", error);

        if (!cancelled) {
          setIsEnrolled(false);
        }
      } finally {
        if (!cancelled) {
          setEnrollmentChecking(false);
        }
      }
    };

    checkEnrollment();

    return () => {
      cancelled = true;
    };
  }, [student, course?.id]);

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-[3px] border-slate-200 border-t-[#2563EB]" />

          <p className="mt-4 text-sm text-slate-500">
            Loading course details...
          </p>
        </div>
      </section>
    );
  }

  if (!course) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#2563EB]/10 text-3xl">
            📚
          </div>

          <h1 className="mt-6 text-3xl font-bold text-slate-900">
            Course Not Found
          </h1>

          <p className="mt-3 text-slate-600">
            The course you are looking for could not be found.
          </p>

          <Link
            to="/courses"
            className="mt-7 inline-flex rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
          >
            View All Courses
          </Link>
        </div>
      </section>
    );
  }

  const batches = toArray(course.batches);
  const sections = toArray(course.sections);

  const learningOutcomes = toList(course.learning_outcomes);
  const curriculum = toArray(course.curriculum);
  const prerequisites = toList(course.prerequisites);
  const whoShouldJoin = toList(course.who_should_join);
  const features = toList(course.course_features);
  const faqs = toArray(course.faqs);

  return (
    <div className="bg-slate-50">
      <PageHeader title="Courses" />

      {/* HERO */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-white/10" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-white/5" />

        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-4xl">
            <div className="flex flex-wrap gap-3">
              {course.category && (
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  {course.category}
                </span>
              )}

              {course.level && (
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  {course.level} Level
                </span>
              )}
            </div>

            <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {course.course_name}
            </h1>

            {course.short_description && (
              <p className="mt-6 max-w-2xl text-base leading-8 text-blue-100 sm:text-lg">
                {course.short_description}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              {course.duration && (
                <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
                  ⏱ {course.duration}
                </div>
              )}

              {course.total_hours ? (
                <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
                  📖 {course.total_hours} Hours
                </div>
              ) : null}

              <div className="rounded-lg border border-white/20 bg-white/10 px-4 py-3 text-sm text-white backdrop-blur-sm">
                🎓 {batches.length} Upcoming{" "}
                {batches.length === 1 ? "Batch" : "Batches"}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#batches"
                className="rounded-lg bg-white px-6 py-3 text-sm font-bold text-[#1D4ED8] shadow-lg transition hover:bg-slate-100"
              >
                View Batch Scheduled
              </a>

              <Link
                to="/contact"
                className="rounded-lg border border-white/40 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK INFO */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-[1170px] grid-cols-1 divide-y divide-gray-100 px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="py-6 sm:px-6">
            <InfoItem icon="📊" label="Level" value={course.level} />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem icon="🎓" label="Duration" value={course.duration} />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem
              icon="⏰"
              label="Total Hours"
              value={course.total_hours ? `${course.total_hours} Hours` : ""}
            />
          </div>

          <div className="py-6 sm:px-6">
            <InfoItem
              icon="📅"
              label="Next Batch"
              value={
                batches[0]?.start_date
                  ? formatDate(batches[0].start_date)
                  : "To be announced"
              }
            />
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">
          <div className="space-y-14 lg:col-span-2">
            {/* Overview */}
            {(course.course_description || course.short_description) && (
              <section>
                <SectionTitle
                  eyebrow="About the Course"
                  title="Course Overview"
                />

                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_12px_40px_rgba(15,23,42,0.05)] sm:p-8">
                  <p className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
                    {course.course_description || course.short_description}
                  </p>
                </div>
              </section>
            )}

            {/* Course Videos */}
            {sections.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Course Content"
                  title="Video Lessons"
                  description="Learn step by step through the video lessons in each course section."
                />

                <div className="space-y-4">
                  {sections?.map((section) => (
                    <VideoSectionItem
                      key={section.id}
                      section={section}
                      courseId={course.id}
                      quizzes={quizzes}
                      isLoggedIn={isLoggedIn}
                      isEnrolled={isEnrolled}
                      enrollmentChecking={enrollmentChecking}
                      onRequireLogin={requireLogin}
                      courseSlug={slug}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Upcoming batches */}
            <section id="batches" className="scroll-mt-6">
              <SectionTitle
                eyebrow="Join a Batch"
                title="Batch Scheduled"
                description="Choose the batch that suits your schedule and reserve your seat."
              />

              {batches.length > 0 ? (
                <div className="space-y-4">
                  {batches.map((batch) => (
                    <BatchItem
                      key={batch.id}
                      batch={batch}
                      courseId={course.id}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-gray-300 bg-white p-8 text-center">
                  <p className="text-base font-semibold text-slate-800">
                    No batch is scheduled right now
                  </p>

                  <p className="mt-2 text-sm text-slate-600">
                    Contact us and we will let you know when the next batch
                    starts.
                  </p>

                  <Link
                    to="/contact"
                    className="mt-5 inline-flex rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
                  >
                    Contact Us
                  </Link>
                </div>
              )}
            </section>

            {/* Learning outcomes */}
            {learningOutcomes.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Your Benefits"
                  title="What You Will Learn"
                  description="By the end of this course, you will be able to:"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  {learningOutcomes.map((outcome, index) => (
                    <div
                      key={index}
                      className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-600">
                        ✓
                      </span>

                      <p className="text-sm leading-6 text-slate-600">
                        {outcome}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Curriculum */}
            {curriculum.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Course Content"
                  title="Curriculum"
                  description="A practical, project-focused curriculum designed to take you from fundamentals to real-world implementation."
                />

                <div className="space-y-3">
                  {curriculum.map((module, index) => (
                    <CurriculumItem key={index} module={module} index={index} />
                  ))}
                </div>
              </section>
            )}

            {/* Prerequisites */}
            {prerequisites.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Before You Start"
                  title="Prerequisites"
                />

                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <ul className="space-y-4">
                    {prerequisites.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm text-slate-600"
                      >
                        <span className="mt-0.5 text-[#2563EB]">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Who should join */}
            {whoShouldJoin.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Is This For You?"
                  title="Who Should Join?"
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  {whoShouldJoin.map((person, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 bg-white p-5 text-sm leading-6 text-slate-600 shadow-sm"
                    >
                      {person}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* FAQs */}
            {faqs.length > 0 && (
              <section>
                <SectionTitle
                  eyebrow="Need Help?"
                  title="Frequently Asked Questions"
                />

                <div className="rounded-2xl border border-slate-200 bg-white px-5 shadow-sm">
                  {faqs.map((faq, index) => (
                    <FaqItem key={index} faq={faq} index={index} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* SIDEBAR */}
          <aside className="lg:col-span-1">
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-gradient-to-br from-[#172554] via-[#1D4ED8] to-[#2563EB] p-7 text-white shadow-xl shadow-blue-900/15">
                <p className="text-sm font-medium text-white/60">
                  Interested in this course?
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  Start Learning Today
                </h3>

                <p className="mt-3 text-sm leading-6 text-white/70">
                  Pick a batch, or contact our team and we will help you choose
                  the right one.
                </p>

                <EnrollButton
                  courseId={course.id}
                  className="mt-6 flex w-full justify-center rounded-lg bg-white px-5 py-3.5 text-sm font-bold text-[#1D4ED8] transition hover:bg-blue-50"
                />

                <a
                  href="#batches"
                  className="mt-3 flex w-full justify-center rounded-lg border border-white/30 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  View Batches
                </a>

                <Link
                  to="/contact"
                  className="mt-3 flex w-full justify-center rounded-lg border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Contact Us
                </Link>
              </div>

              {features.length > 0 && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="font-bold text-slate-900">
                    Course Highlights
                  </h3>

                  <ul className="mt-4 space-y-3">
                    {features.map((item, index) => (
                      <li
                        key={index}
                        className="flex gap-3 text-sm leading-6 text-slate-600"
                      >
                        <span className="text-emerald-500">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </main>

      {/* FINAL CTA */}
      <section className="bg-[#2563EB]">
        <div className="mx-auto max-w-[1170px] px-4 py-12 text-center sm:py-16">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            Ready to Start Your Learning Journey?
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
            Seats are limited. Contact our team today to secure your place in
            the next batch.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact"
              className="inline-flex rounded-lg bg-white px-7 py-3.5 text-sm font-bold text-[#1D4ED8] shadow-lg transition hover:bg-slate-100"
            >
              Contact Us
            </Link>

            <Link
              to="/courses"
              className="inline-flex rounded-lg border border-white/40 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
            >
              Browse All Courses
            </Link>
          </div>
        </div>
      </section>

      <LoginRequiredModal
        open={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        text={
          "Please log in to your student account to watch course videos and attempt quizzes. Your learning journey is just one step away!"
        }
      />
    </div>
  );
};

export default CourseDetails;
