// import { useEffect, useMemo, useRef, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getCourse } from "../api/courseApi";
// import { getQuizzes } from "../api/quizApi";
// import PageHeader from "../components/common/PageHeader";
// import EnrollButton from "../components/common/EnrollButton";
// import {
//   getStudentDashboard,
//   updateLessonProgress,
// } from "../api/studentLearningApi";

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
//   sections = [],
//   courseId,
//   courseSlug,
//   quizzes = [],
//   isLoggedIn,
//   isEnrolled,
//   enrollmentChecking,
//   enrollmentId,
//   lessonProgress = [],
//   onProgressUpdated,
//   onRequireLogin,
// }) => {
//   const lessons = useMemo(
//     () =>
//       toArray(sections).flatMap((section) =>
//         toArray(section?.lessons).map((lesson) => ({
//           ...lesson,
//           __sectionId: section.id,
//         })),
//       ),
//     [sections],
//   );

//   const [activeLessonId, setActiveLessonId] = useState(null);
//   const [openSectionIds, setOpenSectionIds] = useState(() => {
//     const first = toArray(sections)[0];
//     return first ? [first.id] : [];
//   });
//   const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);

//   const videoRef = useRef(null);
//   const lastTimeRef = useRef(0);
//   const pendingWatchedSecondsRef = useRef(0);
//   const progressRequestRef = useRef(false);
//   const latestPositionRef = useRef(0);
//   const lastSavedPositionRef = useRef(0);
//   const mountedRef = useRef(true);

//   const activeLesson = lessons.find(
//     (lesson) => Number(lesson.id) === Number(activeLessonId),
//   );

//   useEffect(() => {
//     if (isLoggedIn && isEnrolled && !enrollmentChecking && !activeLessonId) {
//       const firstLesson = lessons?.find((lesson) => lesson?.video_url);

//       if (firstLesson) {
//         setActiveLessonId(firstLesson.id);
//       }
//     }
//   }, [isLoggedIn, isEnrolled, enrollmentChecking, activeLessonId, lessons]);

//   const savedProgress = lessonProgress.find(
//     (item) => Number(item.lesson_id) === Number(activeLessonId),
//   );

//   const savedPosition = Number(savedProgress?.last_position_seconds || 0);

//   const apiBaseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

//   const videoStreamUrl =
//     apiBaseURL && courseSlug && activeLesson?.id
//       ? `${apiBaseURL}/public/courses/${encodeURIComponent(courseSlug)}/lessons/${activeLesson.id}/video`
//       : null;

//   const lessonQuizzes = activeLesson
//     ? quizzes.filter(
//         (quiz) =>
//           Number(quiz.course_id) === Number(courseId) &&
//           Number(quiz.course_section_id) === Number(activeLesson.__sectionId) &&
//           Number(quiz.course_lesson_id) === Number(activeLesson.id),
//       )
//     : [];

//   useEffect(() => {
//     lastTimeRef.current = 0;
//     latestPositionRef.current = 0;
//     lastSavedPositionRef.current = 0;
//     pendingWatchedSecondsRef.current = 0;
//   }, [activeLessonId, enrollmentId]);

//   const flushProgress = async (force = false) => {
//     if (!activeLesson?.id || !enrollmentId || !isLoggedIn || !isEnrolled) {
//       return;
//     }

//     if (progressRequestRef.current) {
//       return;
//     }

//     const pendingSeconds = Math.floor(pendingWatchedSecondsRef.current);

//     if (!force && pendingSeconds < 10) {
//       return;
//     }

//     const watchedSeconds = Math.min(pendingSeconds, 30);

//     const positionSeconds = Math.max(0, Math.floor(latestPositionRef.current));

//     if (
//       watchedSeconds <= 0 &&
//       positionSeconds === lastSavedPositionRef.current
//     ) {
//       return;
//     }

//     progressRequestRef.current = true;

//     try {
//       const response = await updateLessonProgress(
//         enrollmentId,
//         activeLesson.id,
//         {
//           watched_seconds: watchedSeconds,
//           position_seconds: positionSeconds,
//         },
//       );

//       pendingWatchedSecondsRef.current = Math.max(
//         0,
//         pendingWatchedSecondsRef.current - watchedSeconds,
//       );

//       lastSavedPositionRef.current = positionSeconds;

//       if (mountedRef.current && typeof onProgressUpdated === "function") {
//         const progress = response?.data || response?.progress || response;

//         onProgressUpdated({
//           lesson_id: Number(activeLesson.id),
//           watched_seconds: Number(progress?.watched_seconds ?? 0),
//           last_position_seconds: Number(
//             progress?.last_position_seconds ?? positionSeconds,
//           ),
//           progress_percent: Number(progress?.progress_percent ?? 0),
//           is_completed: Boolean(progress?.is_completed),
//         });
//       }
//     } catch (error) {
//       console.error("Unable to save lesson progress:", error);
//     } finally {
//       progressRequestRef.current = false;

//       if (mountedRef.current && pendingWatchedSecondsRef.current >= 30) {
//         flushProgress(true);
//       }
//     }
//   };

//   /*
//    * Save progress periodically and when leaving the video.
//    */
//   useEffect(() => {
//     mountedRef.current = true;

//     return () => {
//       mountedRef.current = false;

//       // Best-effort final save when switching lessons or leaving the page.
//       flushProgress(true);
//     };
//   }, [activeLessonId, enrollmentId]);

//   /*
//    * Resume the video from the last saved position.
//    */
//   const handleLoadedMetadata = () => {
//     const video = videoRef.current;

//     if (!video) return;

//     const duration = Number(video.duration || 0);

//     if (savedPosition > 0 && duration > 0 && savedPosition < duration - 2) {
//       video.currentTime = savedPosition;
//       latestPositionRef.current = savedPosition;
//       lastTimeRef.current = savedPosition;
//     }
//   };

//   /*
//    * Count only normal playback movement.
//    * Large jumps are treated as seeking and are not counted as watched time.
//    */
//   const handleTimeUpdate = () => {
//     const video = videoRef.current;

//     if (!video || video.paused || video.seeking) return;

//     const currentTime = Number(video.currentTime || 0);
//     const previousTime = Number(lastTimeRef.current || 0);

//     const difference = currentTime - previousTime;

//     latestPositionRef.current = currentTime;

//     if (difference > 0 && difference <= 2.5) {
//       pendingWatchedSecondsRef.current += difference;
//     }

//     lastTimeRef.current = currentTime;

//     if (pendingWatchedSecondsRef.current >= 10) {
//       flushProgress(false);
//     }
//   };

//   const handleSeeking = () => {
//     const video = videoRef.current;

//     if (!video) return;

//     lastTimeRef.current = Number(video.currentTime || 0);
//     latestPositionRef.current = Number(video.currentTime || 0);
//   };

//   const handlePause = () => {
//     const video = videoRef.current;

//     if (video) {
//       latestPositionRef.current = Number(video.currentTime || 0);
//     }

//     flushProgress(true);
//   };

//   const handleEnded = () => {
//     const video = videoRef.current;

//     if (video) {
//       latestPositionRef.current = Number(video.currentTime || 0);
//     }

//     flushProgress(true);
//   };

//   /*
//    * All lessons require login and enrollment, including preview lessons.
//    */
//   useEffect(() => {
//     if (activeLesson && (!isLoggedIn || (!enrollmentChecking && !isEnrolled))) {
//       setActiveLessonId(null);
//     }
//   }, [activeLesson, isLoggedIn, isEnrolled, enrollmentChecking]);

//   const handleLessonSelect = (lesson) => {
//     if (!lesson?.video_url) {
//       return;
//     }

//     if (!isLoggedIn) {
//       onRequireLogin();
//       return;
//     }

//     if (enrollmentChecking) {
//       return;
//     }

//     if (!isEnrolled) {
//       setShowEnrollmentModal(true);
//       return;
//     }

//     setShowEnrollmentModal(false);
//     setActiveLessonId(lesson.id);
//   };

//   const canPlayActiveLesson =
//     Boolean(activeLesson?.video_url) &&
//     isLoggedIn &&
//     isEnrolled &&
//     !enrollmentChecking;

//   return (
//     <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
//         <div>
//           <h3 className="text-lg font-bold text-slate-900">Course Videos</h3>

//           <p className="mt-1 text-sm text-slate-500">
//             {sections.length} {sections.length === 1 ? "module" : "modules"} ·{" "}
//             {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
//           </p>
//         </div>

//         <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
//           Course Playlist
//         </span>
//       </div>

//       {lessons.length > 0 ? (
//         <div className="grid grid-cols-1 lg:grid-cols-12">
//           <div className="bg-slate-950 p-4 sm:p-5 lg:col-span-8">
//             <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
//               {canPlayActiveLesson ? (
//                 <video
//                   ref={videoRef}
//                   key={activeLesson.id}
//                   crossOrigin="use-credentials"
//                   src={videoStreamUrl}
//                   controls
//                   playsInline
//                   preload="metadata"
//                   controlsList="nodownload"
//                   disablePictureInPicture
//                   className="h-full w-full bg-black object-contain"
//                   onLoadedMetadata={handleLoadedMetadata}
//                   onTimeUpdate={handleTimeUpdate}
//                   onSeeking={handleSeeking}
//                   onPause={handlePause}
//                   onEnded={handleEnded}
//                   onContextMenu={(event) => event.preventDefault()}
//                 >
//                   Your browser does not support HTML5 video.
//                 </video>
//               ) : (
//                 <div className="px-5 text-center">
//                   <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl text-white">
//                     {isLoggedIn && isEnrolled && !enrollmentChecking
//                       ? "▶️"
//                       : "🔒"}
//                   </div>

//                   <h4 className="mt-5 text-lg font-bold text-white sm:text-xl">
//                     {!isLoggedIn
//                       ? "Login to Access Lessons"
//                       : enrollmentChecking
//                         ? "Checking enrollment..."
//                         : !isEnrolled
//                           ? "Enroll to Access Lessons"
//                           : activeLesson
//                             ? "Your lesson is ready"
//                             : "Select a Lesson to Start"}
//                   </h4>

//                   <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-300">
//                     {!isLoggedIn
//                       ? "Please log in to access course videos."
//                       : enrollmentChecking
//                         ? "Please wait while we verify your enrollment."
//                         : !isEnrolled
//                           ? "Enroll in this course to access all video lessons."
//                           : activeLesson
//                             ? "Your lesson is ready. Start watching or resume your progress."
//                             : "Choose a lesson from the course playlist to start watching."}
//                   </p>

//                   {!isLoggedIn && (
//                     <button
//                       type="button"
//                       onClick={onRequireLogin}
//                       className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                     >
//                       Login to Watch
//                     </button>
//                   )}

//                   {isLoggedIn && !isEnrolled && !enrollmentChecking && (
//                     <button
//                       type="button"
//                       onClick={() => setShowEnrollmentModal(true)}
//                       className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                     >
//                       Enroll to Watch
//                     </button>
//                   )}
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

//               {savedProgress && (
//                 <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
//                   <span>
//                     Watched:{" "}
//                     {formatDuration(savedProgress.watched_seconds || 0)}
//                   </span>

//                   <span>
//                     Progress: {Number(savedProgress.progress_percent || 0)}%
//                   </span>

//                   {savedProgress.is_completed && (
//                     <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300">
//                       Completed
//                     </span>
//                   )}
//                 </div>
//               )}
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

//             <div className="max-h-[420px] space-y-2 overflow-y-auto overscroll-contain p-3 [scrollbar-width:thin] lg:max-h-[520px]">
//               {sections.map((section, sectionIndex) => {
//                 const sectionLessons = lessons.filter(
//                   (lesson) => Number(lesson.__sectionId) === Number(section.id),
//                 );

//                 const hasActive = sectionLessons.some(
//                   (lesson) => Number(lesson.id) === Number(activeLessonId),
//                 );

//                 const isOpen = hasActive || openSectionIds.includes(section.id);

//                 return (
//                   <div
//                     key={section.id}
//                     className="overflow-hidden rounded-xl border border-slate-200"
//                   >
//                     <button
//                       type="button"
//                       aria-expanded={isOpen}
//                       onClick={() =>
//                         setOpenSectionIds((previous) =>
//                           previous.includes(section.id)
//                             ? previous.filter((id) => id !== section.id)
//                             : [...previous, section.id],
//                         )
//                       }
//                       className="flex w-full items-center justify-between gap-3 bg-slate-50 px-3 py-3 text-left transition hover:bg-slate-100"
//                     >
//                       <span className="flex min-w-0 items-center gap-3">
//                         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-xs font-bold text-white">
//                           {String(sectionIndex + 1).padStart(2, "0")}
//                         </span>

//                         <span className="min-w-0">
//                           <span className="block truncate text-sm font-bold text-slate-900">
//                             {section.title}
//                           </span>

//                           <span className="block text-xs text-slate-500">
//                             {sectionLessons.length}{" "}
//                             {sectionLessons.length === 1 ? "lesson" : "lessons"}
//                           </span>
//                         </span>
//                       </span>

//                       <span
//                         className={`text-lg text-slate-400 transition-transform ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       >
//                         ⌄
//                       </span>
//                     </button>

//                     {isOpen && (
//                       <div className="space-y-1 p-2">
//                         {sectionLessons.map((lesson, index) => {
//                           const isActive =
//                             Number(activeLessonId) === Number(lesson.id);
//                           const duration = formatDuration(
//                             lesson?.duration_seconds,
//                           );

//                           const progress = lessonProgress.find(
//                             (item) =>
//                               Number(item.lesson_id) === Number(lesson.id),
//                           );

//                           return (
//                             <button
//                               key={lesson.id}
//                               type="button"
//                               onClick={() => handleLessonSelect(lesson)}
//                               disabled={enrollmentChecking && isLoggedIn}
//                               className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
//                                 isActive
//                                   ? "border-blue-200 bg-blue-50"
//                                   : "border-transparent hover:border-slate-200 hover:bg-slate-50"
//                               } disabled:cursor-wait disabled:opacity-70`}
//                             >
//                               <span
//                                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
//                                   isActive
//                                     ? "bg-[#2563EB] text-white"
//                                     : "bg-slate-100 text-slate-600"
//                                 }`}
//                               >
//                                 {progress?.is_completed
//                                   ? "✓"
//                                   : isActive
//                                     ? "▶"
//                                     : String(index + 1).padStart(2, "0")}
//                               </span>

//                               <span className="min-w-0 flex-1">
//                                 <span
//                                   className={`block text-sm font-semibold ${
//                                     isActive
//                                       ? "text-blue-700"
//                                       : "text-slate-800"
//                                   }`}
//                                 >
//                                   {lesson.title}
//                                 </span>

//                                 <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
//                                   {duration && <span>{duration}</span>}

//                                   <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
//                                     {!isLoggedIn
//                                       ? "Login required"
//                                       : enrollmentChecking
//                                         ? "Checking..."
//                                         : isEnrolled
//                                           ? progress?.is_completed
//                                             ? "Completed"
//                                             : progress?.last_position_seconds >
//                                                 0
//                                               ? "Resume available"
//                                               : "Enrolled"
//                                           : "Enrollment required"}
//                                   </span>
//                                 </span>

//                                 {Number(progress?.progress_percent || 0) >
//                                   0 && (
//                                   <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200">
//                                     <span
//                                       className="block h-full rounded-full bg-[#2563EB]"
//                                       style={{
//                                         width: `${Math.min(
//                                           100,
//                                           Number(
//                                             progress.progress_percent || 0,
//                                           ),
//                                         )}%`,
//                                       }}
//                                     />
//                                   </span>
//                                 )}
//                               </span>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     )}
//                   </div>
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
//             aria-labelledby={`enrollment-title-video`}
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
//               id={`enrollment-title-video`}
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

// const CourseDetails = () => {
//   const { slug } = useParams();
//   const student = useSelector((state) => state.studentAuth?.user);
//   const isLoggedIn = Boolean(student);

//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [isEnrolled, setIsEnrolled] = useState(false);
//   const [enrollmentChecking, setEnrollmentChecking] = useState(true);
//   const [enrollmentId, setEnrollmentId] = useState(null);
//   const [lessonProgress, setLessonProgress] = useState([]);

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
//         setEnrollmentId(null);
//         setLessonProgress([]);
//         setEnrollmentChecking(false);
//         return;
//       }

//       setEnrollmentChecking(true);

//       try {
//         const response = await getStudentDashboard();

//         const enrolledCourses = response?.data?.courses || [];

//         const foundEnrollment = enrolledCourses.find(
//           (item) => Number(item.course?.id) === Number(course.id),
//         );

//         if (!cancelled) {
//           setIsEnrolled(Boolean(foundEnrollment));
//           setEnrollmentId(foundEnrollment?.enrollment_id ?? null);
//           setLessonProgress(foundEnrollment?.lesson_progress || []);
//         }
//       } catch (error) {
//         console.error("Unable to check course enrollment:", error);

//         if (!cancelled) {
//           setIsEnrolled(false);
//           setEnrollmentId(null);
//           setLessonProgress([]);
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

//   const handleLessonProgressUpdated = (updatedProgress) => {
//     setLessonProgress((previous) => {
//       const existingIndex = previous.findIndex(
//         (item) => Number(item.lesson_id) === Number(updatedProgress.lesson_id),
//       );

//       if (existingIndex === -1) {
//         return [...previous, updatedProgress];
//       }

//       const updated = [...previous];
//       updated[existingIndex] = {
//         ...updated[existingIndex],
//         ...updatedProgress,
//       };

//       return updated;
//     });
//   };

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
//                 View Course Schedule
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

//       {/* COURSE OVERVIEW */}
//       <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//         <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
//           <div className="lg:col-span-2">
//             <SectionTitle
//               eyebrow="About this course"
//               title="Course Overview"
//               description={course.short_description}
//             />

//             <div className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
//               {course.description}
//             </div>

//             {learningOutcomes.length > 0 && (
//               <div className="mt-10">
//                 <h3 className="mb-5 text-xl font-bold text-slate-900">
//                   What You Will Learn
//                 </h3>

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {learningOutcomes.map((item, index) => (
//                     <div
//                       key={index}
//                       className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
//                     >
//                       <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
//                         ✓
//                       </span>

//                       <span className="text-sm leading-6 text-slate-700">
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {features.length > 0 && (
//               <div className="mt-10">
//                 <h3 className="mb-5 text-xl font-bold text-slate-900">
//                   Course Features
//                 </h3>

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {features.map((item, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 rounded-xl bg-white p-4"
//                     >
//                       <span className="text-lg text-[#2563EB]">✦</span>
//                       <span className="text-sm font-medium text-slate-700">
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <h3 className="text-lg font-bold text-slate-900">
//               Course Information
//             </h3>

//             <div className="mt-6 space-y-5">
//               <InfoItem icon="📊" label="Level" value={course.level} />
//               <InfoItem icon="⏱" label="Duration" value={course.duration} />
//               <InfoItem
//                 icon="📖"
//                 label="Total Hours"
//                 value={course.total_hours ? `${course.total_hours} Hours` : ""}
//               />
//               <InfoItem icon="🎓" label="Category" value={course.category} />
//               <InfoItem
//                 icon="📚"
//                 label="Modules"
//                 value={curriculum.length || sections.length}
//               />
//             </div>

//             <Link
//               to="/contact"
//               className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
//             >
//               Enquire About Course
//             </Link>
//           </aside>
//         </div>
//       </section>

//       {/* CURRICULUM */}
//       {curriculum.length > 0 && (
//         <section className="border-y border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//             <SectionTitle
//               eyebrow="Course content"
//               title="What This Course Covers"
//               description="Explore the modules and topics included in this course."
//             />

//             <div className="space-y-3">
//               {curriculum.map((module, index) => (
//                 <CurriculumItem
//                   key={module.id ?? index}
//                   module={module}
//                   index={index}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* VIDEO LESSONS */}
//       {sections.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <SectionTitle
//             eyebrow="Learn online"
//             title="Course Videos and Lessons"
//             description="Access course lessons and practice quizzes from your learning playlist. Login and enrollment are required to watch lessons."
//           />

//           <VideoSectionItem
//             sections={sections}
//             courseId={course.id}
//             courseSlug={course.slug}
//             quizzes={quizzes}
//             isLoggedIn={isLoggedIn}
//             isEnrolled={isEnrolled}
//             enrollmentChecking={enrollmentChecking}
//             enrollmentId={enrollmentId}
//             lessonProgress={lessonProgress}
//             onProgressUpdated={handleLessonProgressUpdated}
//             onRequireLogin={requireLogin}
//           />
//         </section>
//       )}

//       {/* PREREQUISITES */}
//       {prerequisites.length > 0 && (
//         <section className="border-y border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
//             <SectionTitle
//               eyebrow="Before you begin"
//               title="Course Prerequisites"
//             />

//             <div className="grid gap-3 sm:grid-cols-2">
//               {prerequisites.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
//                 >
//                   <span className="text-[#2563EB]">✓</span>
//                   <span className="text-sm leading-6 text-slate-700">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* WHO SHOULD JOIN */}
//       {whoShouldJoin.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
//           <SectionTitle
//             eyebrow="Is this course right for you?"
//             title="Who Should Join"
//           />

//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             {whoShouldJoin.map((item, index) => (
//               <div
//                 key={index}
//                 className="rounded-xl border border-slate-200 bg-white p-5"
//               >
//                 <span className="text-xl text-[#2563EB]">✦</span>
//                 <p className="mt-3 text-sm leading-6 text-slate-700">{item}</p>
//               </div>
//             ))}
//           </div>
//         </section>
//       )}

//       {/* UPCOMING BATCHES */}
//       <section id="batches" className="border-y border-slate-200 bg-white">
//         <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <SectionTitle
//             eyebrow="Upcoming schedules"
//             title="Available Batches"
//             description="Choose a batch that matches your schedule and preferred learning mode."
//           />

//           {batches.length > 0 ? (
//             <div className="grid gap-5 lg:grid-cols-2">
//               {batches.map((batch) => (
//                 <BatchItem key={batch.id} batch={batch} courseId={course.id} />
//               ))}
//             </div>
//           ) : (
//             <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
//               <div className="text-3xl">📅</div>

//               <h3 className="mt-4 text-lg font-bold text-slate-900">
//                 No Upcoming Batches
//               </h3>

//               <p className="mt-2 text-sm text-slate-600">
//                 There are currently no upcoming batches scheduled for this
//                 course. Please contact our team for more information.
//               </p>

//               <Link
//                 to="/contact"
//                 className="mt-5 inline-flex rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//               >
//                 Contact Us
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* FAQ */}
//       {faqs.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <div className="mx-auto max-w-3xl">
//             <SectionTitle
//               eyebrow="Need help?"
//               title="Frequently Asked Questions"
//               description="Find answers to common questions about this course."
//             />

//             <div className="rounded-2xl border border-slate-200 bg-white px-6">
//               {faqs.map((faq, index) => (
//                 <FaqItem key={faq.id ?? index} faq={faq} index={index} />
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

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

// import { useEffect, useMemo, useRef, useState } from "react";
// import { Link, useParams } from "react-router-dom";
// import { useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import LoginRequiredModal from "../components/common/LoginRequiredModal";
// import { getCourse } from "../api/courseApi";
// import { getQuizzes, startQuiz } from "../api/quizApi";
// import QuizAttempt from "./QuizAttempt";
// import QuizResult from "./QuizResult";
// import PageHeader from "../components/common/PageHeader";
// import EnrollButton from "../components/common/EnrollButton";
// import {
//   getStudentDashboard,
//   updateLessonProgress,
// } from "../api/studentLearningApi";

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
//   sections = [],
//   courseId,
//   courseSlug,
//   quizzes = [],
//   isLoggedIn,
//   isEnrolled,
//   enrollmentChecking,
//   enrollmentId,
//   lessonProgress = [],
//   onProgressUpdated,
//   onRequireLogin,
// }) => {
//   const lessons = useMemo(
//     () =>
//       toArray(sections).flatMap((section) =>
//         toArray(section?.lessons).map((lesson) => ({
//           ...lesson,
//           __sectionId: section.id,
//         })),
//       ),
//     [sections],
//   );

//   const [activeLessonId, setActiveLessonId] = useState(null);
//   const [openSectionIds, setOpenSectionIds] = useState(() => {
//     const first = toArray(sections)[0];
//     return first ? [first.id] : [];
//   });
//   const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);

//   // Course player view: video, quiz attempt, or quiz result.
//   const [playerView, setPlayerView] = useState("video");
//   const [activeAttemptId, setActiveAttemptId] = useState(null);
//   const [startingQuizId, setStartingQuizId] = useState(null);

//   const videoRef = useRef(null);
//   const lastTimeRef = useRef(0);
//   const pendingWatchedSecondsRef = useRef(0);
//   const progressRequestRef = useRef(false);
//   const latestPositionRef = useRef(0);
//   const lastSavedPositionRef = useRef(0);
//   const mountedRef = useRef(true);

//   const activeLesson = lessons.find(
//     (lesson) => Number(lesson.id) === Number(activeLessonId),
//   );

//   useEffect(() => {
//     if (isLoggedIn && isEnrolled && !enrollmentChecking && !activeLessonId) {
//       const firstLesson = lessons?.find((lesson) => lesson?.video_url);

//       if (firstLesson) {
//         setActiveLessonId(firstLesson.id);
//       }
//     }
//   }, [isLoggedIn, isEnrolled, enrollmentChecking, activeLessonId, lessons]);

//   const savedProgress = lessonProgress.find(
//     (item) => Number(item.lesson_id) === Number(activeLessonId),
//   );

//   const savedPosition = Number(savedProgress?.last_position_seconds || 0);

//   const apiBaseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

//   const videoStreamUrl =
//     apiBaseURL && courseSlug && activeLesson?.id
//       ? `${apiBaseURL}/public/courses/${encodeURIComponent(courseSlug)}/lessons/${activeLesson.id}/video`
//       : null;

//   const lessonQuizzes = activeLesson
//     ? quizzes.filter(
//         (quiz) =>
//           Number(quiz.course_id) === Number(courseId) &&
//           Number(quiz.course_section_id) === Number(activeLesson.__sectionId) &&
//           Number(quiz.course_lesson_id) === Number(activeLesson.id),
//       )
//     : [];

//   useEffect(() => {
//     lastTimeRef.current = 0;
//     latestPositionRef.current = 0;
//     lastSavedPositionRef.current = 0;
//     pendingWatchedSecondsRef.current = 0;
//   }, [activeLessonId, enrollmentId]);

//   const flushProgress = async (force = false) => {
//     if (!activeLesson?.id || !enrollmentId || !isLoggedIn || !isEnrolled) {
//       return;
//     }

//     if (progressRequestRef.current) {
//       return;
//     }

//     const pendingSeconds = Math.floor(pendingWatchedSecondsRef.current);

//     if (!force && pendingSeconds < 10) {
//       return;
//     }

//     const watchedSeconds = Math.min(pendingSeconds, 30);

//     const positionSeconds = Math.max(0, Math.floor(latestPositionRef.current));

//     if (
//       watchedSeconds <= 0 &&
//       positionSeconds === lastSavedPositionRef.current
//     ) {
//       return;
//     }

//     progressRequestRef.current = true;

//     try {
//       const response = await updateLessonProgress(
//         enrollmentId,
//         activeLesson.id,
//         {
//           watched_seconds: watchedSeconds,
//           position_seconds: positionSeconds,
//         },
//       );

//       pendingWatchedSecondsRef.current = Math.max(
//         0,
//         pendingWatchedSecondsRef.current - watchedSeconds,
//       );

//       lastSavedPositionRef.current = positionSeconds;

//       if (mountedRef.current && typeof onProgressUpdated === "function") {
//         const progress = response?.data || response?.progress || response;

//         onProgressUpdated({
//           lesson_id: Number(activeLesson.id),
//           watched_seconds: Number(progress?.watched_seconds ?? 0),
//           last_position_seconds: Number(
//             progress?.last_position_seconds ?? positionSeconds,
//           ),
//           progress_percent: Number(progress?.progress_percent ?? 0),
//           is_completed: Boolean(progress?.is_completed),
//         });
//       }
//     } catch (error) {
//       console.error("Unable to save lesson progress:", error);
//     } finally {
//       progressRequestRef.current = false;

//       if (mountedRef.current && pendingWatchedSecondsRef.current >= 30) {
//         flushProgress(true);
//       }
//     }
//   };

//   /*
//    * Save progress periodically and when leaving the video.
//    */
//   useEffect(() => {
//     mountedRef.current = true;

//     return () => {
//       mountedRef.current = false;

//       // Best-effort final save when switching lessons or leaving the page.
//       flushProgress(true);
//     };
//   }, [activeLessonId, enrollmentId]);

//   /*
//    * Resume the video from the last saved position.
//    */
//   const handleLoadedMetadata = () => {
//     const video = videoRef.current;

//     if (!video) return;

//     const duration = Number(video.duration || 0);

//     if (savedPosition > 0 && duration > 0 && savedPosition < duration - 2) {
//       video.currentTime = savedPosition;
//       latestPositionRef.current = savedPosition;
//       lastTimeRef.current = savedPosition;
//     }
//   };

//   /*
//    * Count only normal playback movement.
//    * Large jumps are treated as seeking and are not counted as watched time.
//    */
//   const handleTimeUpdate = () => {
//     const video = videoRef.current;

//     if (!video || video.paused || video.seeking) return;

//     const currentTime = Number(video.currentTime || 0);
//     const previousTime = Number(lastTimeRef.current || 0);

//     const difference = currentTime - previousTime;

//     latestPositionRef.current = currentTime;

//     if (difference > 0 && difference <= 2.5) {
//       pendingWatchedSecondsRef.current += difference;
//     }

//     lastTimeRef.current = currentTime;

//     if (pendingWatchedSecondsRef.current >= 10) {
//       flushProgress(false);
//     }
//   };

//   const handleSeeking = () => {
//     const video = videoRef.current;

//     if (!video) return;

//     lastTimeRef.current = Number(video.currentTime || 0);
//     latestPositionRef.current = Number(video.currentTime || 0);
//   };

//   const handlePause = () => {
//     const video = videoRef.current;

//     if (video) {
//       latestPositionRef.current = Number(video.currentTime || 0);
//     }

//     flushProgress(true);
//   };

//   const handleEnded = () => {
//     const video = videoRef.current;

//     if (video) {
//       latestPositionRef.current = Number(video.currentTime || 0);
//     }

//     flushProgress(true);
//   };

//   /*
//    * All lessons require login and enrollment, including preview lessons.
//    */
//   useEffect(() => {
//     if (activeLesson && (!isLoggedIn || (!enrollmentChecking && !isEnrolled))) {
//       setActiveLessonId(null);
//     }
//   }, [activeLesson, isLoggedIn, isEnrolled, enrollmentChecking]);

//   const handleLessonSelect = (lesson) => {
//     if (!lesson?.video_url) {
//       return;
//     }

//     if (!isLoggedIn) {
//       onRequireLogin();
//       return;
//     }

//     if (enrollmentChecking) {
//       return;
//     }

//     if (!isEnrolled) {
//       setShowEnrollmentModal(true);
//       return;
//     }

//     setShowEnrollmentModal(false);
//     setActiveLessonId(lesson.id);

//     // Selecting another lesson returns the player to video mode.
//     setPlayerView("video");
//     setActiveAttemptId(null);
//   };

//   const canPlayActiveLesson =
//     Boolean(activeLesson?.video_url) &&
//     isLoggedIn &&
//     isEnrolled &&
//     !enrollmentChecking;

//   const handleStartQuiz = async (quiz) => {
//     if (!isLoggedIn) {
//       onRequireLogin();
//       return;
//     }

//     if (enrollmentChecking) {
//       return;
//     }

//     if (!isEnrolled) {
//       setShowEnrollmentModal(true);
//       return;
//     }

//     if (startingQuizId !== null) {
//       return;
//     }

//     try {
//       setStartingQuizId(quiz.id);

//       const response = await startQuiz(quiz.id);
//       const attemptId = response?.data?.id;

//       if (!attemptId) {
//         throw new Error("The server did not return a quiz attempt ID.");
//       }

//       setActiveAttemptId(attemptId);
//       setPlayerView("attempt");
//       toast.success("Quiz started successfully.");
//     } catch (error) {
//       const status = error.response?.status;

//       if (status === 401 || status === 419) {
//         onRequireLogin();
//         return;
//       }

//       console.error("Failed to start course quiz:", error);
//       toast.error(
//         error.response?.data?.message ||
//           error.message ||
//           "Unable to start quiz.",
//       );
//     } finally {
//       setStartingQuizId(null);
//     }
//   };

//   const handleQuizResult = (attemptId) => {
//     setActiveAttemptId(attemptId);
//     setPlayerView("result");
//   };

//   const handleBackToVideo = () => {
//     setPlayerView("video");
//     setActiveAttemptId(null);
//   };

//   return (
//     <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
//       <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
//         <div>
//           <h3 className="text-lg font-bold text-slate-900">Course Videos</h3>

//           <p className="mt-1 text-sm text-slate-500">
//             {sections.length} {sections.length === 1 ? "module" : "modules"} ·{" "}
//             {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
//           </p>
//         </div>

//         <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
//           Course Playlist
//         </span>
//       </div>
//       {lessons.length > 0 ? (
//         <div className="grid grid-cols-1 lg:grid-cols-12">
//           <div className="bg-slate-950 p-4 sm:p-5 lg:col-span-8">
//             <div
//               className={`relative w-full overflow-hidden rounded-xl ${
//                 playerView === "video"
//                   ? "flex aspect-video items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950"
//                   : "min-h-[500px] max-h-[850px] overflow-y-auto bg-white"
//               }`}
//             >
//               {playerView === "attempt" && activeAttemptId ? (
//                 <QuizAttempt
//                   key={`course-quiz-attempt-${activeAttemptId}`}
//                   attemptId={activeAttemptId}
//                   embedded
//                   onResult={handleQuizResult}
//                   onExit={handleBackToVideo}
//                 />
//               ) : playerView === "result" && activeAttemptId ? (
//                 <QuizResult
//                   key={`course-quiz-result-${activeAttemptId}`}
//                   attemptId={activeAttemptId}
//                   embedded
//                   onBackToLesson={handleBackToVideo}
//                 />
//               ) : canPlayActiveLesson ? (
//                 <video
//                   ref={videoRef}
//                   key={activeLesson.id}
//                   crossOrigin="use-credentials"
//                   src={videoStreamUrl}
//                   controls
//                   playsInline
//                   preload="metadata"
//                   controlsList="nodownload"
//                   disablePictureInPicture
//                   className="h-full w-full bg-black object-contain"
//                   onLoadedMetadata={handleLoadedMetadata}
//                   onTimeUpdate={handleTimeUpdate}
//                   onSeeking={handleSeeking}
//                   onPause={handlePause}
//                   onEnded={handleEnded}
//                   onContextMenu={(event) => event.preventDefault()}
//                 >
//                   Your browser does not support HTML5 video.
//                 </video>
//               ) : (
//                 <div className="px-5 text-center">
//                   <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl text-white">
//                     {isLoggedIn && isEnrolled && !enrollmentChecking
//                       ? "▶️"
//                       : "🔒"}
//                   </div>

//                   <h4 className="mt-5 text-lg font-bold text-white sm:text-xl">
//                     {!isLoggedIn
//                       ? "Login to Access Lessons"
//                       : enrollmentChecking
//                         ? "Checking enrollment..."
//                         : !isEnrolled
//                           ? "Enroll to Access Lessons"
//                           : activeLesson
//                             ? "Your lesson is ready"
//                             : "Select a Lesson to Start"}
//                   </h4>

//                   <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-300">
//                     {!isLoggedIn
//                       ? "Please log in to access course videos."
//                       : enrollmentChecking
//                         ? "Please wait while we verify your enrollment."
//                         : !isEnrolled
//                           ? "Enroll in this course to access all video lessons."
//                           : activeLesson
//                             ? "Your lesson is ready. Start watching or resume your progress."
//                             : "Choose a lesson from the course playlist to start watching."}
//                   </p>

//                   {!isLoggedIn && (
//                     <button
//                       type="button"
//                       onClick={onRequireLogin}
//                       className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                     >
//                       Login to Watch
//                     </button>
//                   )}

//                   {isLoggedIn && !isEnrolled && !enrollmentChecking && (
//                     <button
//                       type="button"
//                       onClick={() => setShowEnrollmentModal(true)}
//                       className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
//                     >
//                       Enroll to Watch
//                     </button>
//                   )}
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

//               {savedProgress && (
//                 <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
//                   <span>
//                     Watched:{" "}
//                     {formatDuration(savedProgress.watched_seconds || 0)}
//                   </span>

//                   <span>
//                     Progress: {Number(savedProgress.progress_percent || 0)}%
//                   </span>

//                   {savedProgress.is_completed && (
//                     <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300">
//                       Completed
//                     </span>
//                   )}
//                 </div>
//               )}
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
//                         <button
//                           type="button"
//                           onClick={() => handleStartQuiz(quiz)}
//                           disabled={startingQuizId !== null}
//                           className="inline-flex shrink-0 items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
//                         >
//                           {startingQuizId === quiz.id
//                             ? "Starting..."
//                             : "Start Quiz →"}
//                         </button>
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

//             <div className="max-h-[420px] space-y-2 overflow-y-auto overscroll-contain p-3 [scrollbar-width:thin] lg:max-h-[520px]">
//               {sections.map((section, sectionIndex) => {
//                 const sectionLessons = lessons.filter(
//                   (lesson) => Number(lesson.__sectionId) === Number(section.id),
//                 );

//                 const hasActive = sectionLessons.some(
//                   (lesson) => Number(lesson.id) === Number(activeLessonId),
//                 );

//                 const isOpen = hasActive || openSectionIds.includes(section.id);

//                 return (
//                   <div
//                     key={section.id}
//                     className="overflow-hidden rounded-xl border border-slate-200"
//                   >
//                     <button
//                       type="button"
//                       aria-expanded={isOpen}
//                       onClick={() =>
//                         setOpenSectionIds((previous) =>
//                           previous.includes(section.id)
//                             ? previous.filter((id) => id !== section.id)
//                             : [...previous, section.id],
//                         )
//                       }
//                       className="flex w-full items-center justify-between gap-3 bg-slate-50 px-3 py-3 text-left transition hover:bg-slate-100"
//                     >
//                       <span className="flex min-w-0 items-center gap-3">
//                         <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-xs font-bold text-white">
//                           {String(sectionIndex + 1).padStart(2, "0")}
//                         </span>

//                         <span className="min-w-0">
//                           <span className="block truncate text-sm font-bold text-slate-900">
//                             {section.title}
//                           </span>

//                           <span className="block text-xs text-slate-500">
//                             {sectionLessons.length}{" "}
//                             {sectionLessons.length === 1 ? "lesson" : "lessons"}
//                           </span>
//                         </span>
//                       </span>

//                       <span
//                         className={`text-lg text-slate-400 transition-transform ${
//                           isOpen ? "rotate-180" : ""
//                         }`}
//                       >
//                         ⌄
//                       </span>
//                     </button>

//                     {isOpen && (
//                       <div className="space-y-1 p-2">
//                         {sectionLessons.map((lesson, index) => {
//                           const isActive =
//                             Number(activeLessonId) === Number(lesson.id);
//                           const duration = formatDuration(
//                             lesson?.duration_seconds,
//                           );

//                           const progress = lessonProgress.find(
//                             (item) =>
//                               Number(item.lesson_id) === Number(lesson.id),
//                           );

//                           return (
//                             <button
//                               key={lesson.id}
//                               type="button"
//                               onClick={() => handleLessonSelect(lesson)}
//                               disabled={enrollmentChecking && isLoggedIn}
//                               className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
//                                 isActive
//                                   ? "border-blue-200 bg-blue-50"
//                                   : "border-transparent hover:border-slate-200 hover:bg-slate-50"
//                               } disabled:cursor-wait disabled:opacity-70`}
//                             >
//                               <span
//                                 className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold ${
//                                   isActive
//                                     ? "bg-[#2563EB] text-white"
//                                     : "bg-slate-100 text-slate-600"
//                                 }`}
//                               >
//                                 {progress?.is_completed
//                                   ? "✓"
//                                   : isActive
//                                     ? "▶"
//                                     : String(index + 1).padStart(2, "0")}
//                               </span>

//                               <span className="min-w-0 flex-1">
//                                 <span
//                                   className={`block text-sm font-semibold ${
//                                     isActive
//                                       ? "text-blue-700"
//                                       : "text-slate-800"
//                                   }`}
//                                 >
//                                   {lesson.title}
//                                 </span>

//                                 <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
//                                   {duration && <span>{duration}</span>}

//                                   <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
//                                     {!isLoggedIn
//                                       ? "Login required"
//                                       : enrollmentChecking
//                                         ? "Checking..."
//                                         : isEnrolled
//                                           ? progress?.is_completed
//                                             ? "Completed"
//                                             : progress?.last_position_seconds >
//                                                 0
//                                               ? "Resume available"
//                                               : "Enrolled"
//                                           : "Enrollment required"}
//                                   </span>
//                                 </span>

//                                 {Number(progress?.progress_percent || 0) >
//                                   0 && (
//                                   <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200">
//                                     <span
//                                       className="block h-full rounded-full bg-[#2563EB]"
//                                       style={{
//                                         width: `${Math.min(
//                                           100,
//                                           Number(
//                                             progress.progress_percent || 0,
//                                           ),
//                                         )}%`,
//                                       }}
//                                     />
//                                   </span>
//                                 )}
//                               </span>
//                             </button>
//                           );
//                         })}
//                       </div>
//                     )}
//                   </div>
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
//             aria-labelledby="enrollment-title-video"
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
//               id="enrollment-title-video"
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

// const CourseDetails = () => {
//   const { slug } = useParams();
//   const student = useSelector((state) => state.studentAuth?.user);
//   const isLoggedIn = Boolean(student);

//   const [showLoginModal, setShowLoginModal] = useState(false);
//   const [isEnrolled, setIsEnrolled] = useState(false);
//   const [enrollmentChecking, setEnrollmentChecking] = useState(true);
//   const [enrollmentId, setEnrollmentId] = useState(null);
//   const [lessonProgress, setLessonProgress] = useState([]);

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
//         setEnrollmentId(null);
//         setLessonProgress([]);
//         setEnrollmentChecking(false);
//         return;
//       }

//       setEnrollmentChecking(true);

//       try {
//         const response = await getStudentDashboard();

//         const enrolledCourses = response?.data?.courses || [];

//         const foundEnrollment = enrolledCourses.find(
//           (item) => Number(item.course?.id) === Number(course.id),
//         );

//         if (!cancelled) {
//           setIsEnrolled(Boolean(foundEnrollment));
//           setEnrollmentId(foundEnrollment?.enrollment_id ?? null);
//           setLessonProgress(foundEnrollment?.lesson_progress || []);
//         }
//       } catch (error) {
//         console.error("Unable to check course enrollment:", error);

//         if (!cancelled) {
//           setIsEnrolled(false);
//           setEnrollmentId(null);
//           setLessonProgress([]);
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

//   const handleLessonProgressUpdated = (updatedProgress) => {
//     setLessonProgress((previous) => {
//       const existingIndex = previous.findIndex(
//         (item) => Number(item.lesson_id) === Number(updatedProgress.lesson_id),
//       );

//       if (existingIndex === -1) {
//         return [...previous, updatedProgress];
//       }

//       const updated = [...previous];
//       updated[existingIndex] = {
//         ...updated[existingIndex],
//         ...updatedProgress,
//       };

//       return updated;
//     });
//   };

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
//                 View Course Schedule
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

//       {/* COURSE OVERVIEW */}
//       <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//         <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
//           <div className="lg:col-span-2">
//             <SectionTitle
//               eyebrow="About this course"
//               title="Course Overview"
//               description={course.short_description}
//             />

//             <div className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
//               {course.description}
//             </div>

//             {learningOutcomes.length > 0 && (
//               <div className="mt-10">
//                 <h3 className="mb-5 text-xl font-bold text-slate-900">
//                   What You Will Learn
//                 </h3>

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {learningOutcomes.map((item, index) => (
//                     <div
//                       key={index}
//                       className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
//                     >
//                       <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
//                         ✓
//                       </span>

//                       <span className="text-sm leading-6 text-slate-700">
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {features.length > 0 && (
//               <div className="mt-10">
//                 <h3 className="mb-5 text-xl font-bold text-slate-900">
//                   Course Features
//                 </h3>

//                 <div className="grid gap-3 sm:grid-cols-2">
//                   {features.map((item, index) => (
//                     <div
//                       key={index}
//                       className="flex items-center gap-3 rounded-xl bg-white p-4"
//                     >
//                       <span className="text-lg text-[#2563EB]">✦</span>
//                       <span className="text-sm font-medium text-slate-700">
//                         {item}
//                       </span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>

//           <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
//             <h3 className="text-lg font-bold text-slate-900">
//               Course Information
//             </h3>

//             <div className="mt-6 space-y-5">
//               <InfoItem icon="📊" label="Level" value={course.level} />
//               <InfoItem icon="⏱" label="Duration" value={course.duration} />
//               <InfoItem
//                 icon="📖"
//                 label="Total Hours"
//                 value={course.total_hours ? `${course.total_hours} Hours` : ""}
//               />
//               <InfoItem icon="🎓" label="Category" value={course.category} />
//               <InfoItem
//                 icon="📚"
//                 label="Modules"
//                 value={curriculum.length || sections.length}
//               />
//             </div>

//             <Link
//               to="/contact"
//               className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
//             >
//               Enquire About Course
//             </Link>
//           </aside>
//         </div>
//       </section>

//       {/* CURRICULUM */}
//       {curriculum.length > 0 && (
//         <section className="border-y border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//             <SectionTitle
//               eyebrow="Course content"
//               title="What This Course Covers"
//               description="Explore the modules and topics included in this course."
//             />

//             <div className="space-y-3">
//               {curriculum.map((module, index) => (
//                 <CurriculumItem
//                   key={module.id ?? index}
//                   module={module}
//                   index={index}
//                 />
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* VIDEO LESSONS */}
//       {sections.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <SectionTitle
//             eyebrow="Learn online"
//             title="Course Videos and Lessons"
//             description="Access course lessons and practice quizzes from your learning playlist. Login and enrollment are required to watch lessons."
//           />

//           <VideoSectionItem
//             sections={sections}
//             courseId={course.id}
//             courseSlug={course.slug}
//             quizzes={quizzes}
//             isLoggedIn={isLoggedIn}
//             isEnrolled={isEnrolled}
//             enrollmentChecking={enrollmentChecking}
//             enrollmentId={enrollmentId}
//             lessonProgress={lessonProgress}
//             onProgressUpdated={handleLessonProgressUpdated}
//             onRequireLogin={requireLogin}
//           />
//         </section>
//       )}

//       {/* PREREQUISITES */}
//       {prerequisites.length > 0 && (
//         <section className="border-y border-slate-200 bg-white">
//           <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
//             <SectionTitle
//               eyebrow="Before you begin"
//               title="Course Prerequisites"
//             />

//             <div className="grid gap-3 sm:grid-cols-2">
//               {prerequisites.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
//                 >
//                   <span className="text-[#2563EB]">✓</span>
//                   <span className="text-sm leading-6 text-slate-700">
//                     {item}
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

//       {/* WHO SHOULD JOIN */}
//       {whoShouldJoin.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
//           <SectionTitle
//             eyebrow="Is this course right for you?"
//             title="Who Should Join"
//           />

//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             {whoShouldJoin.map((item, index) => (
//               <div
//                 key={index}
//                 className="rounded-xl border border-slate-200 bg-white p-5"
//               >
//                 <span className="text-xl text-[#2563EB]">✦</span>
//                 <p className="mt-3 text-sm leading-6 text-slate-700">{item}</p>
//               </div>
//             ))}
//           </div>
//         </section>
//       )}

//       {/* UPCOMING BATCHES */}
//       <section id="batches" className="border-y border-slate-200 bg-white">
//         <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <SectionTitle
//             eyebrow="Upcoming schedules"
//             title="Available Batches"
//             description="Choose a batch that matches your schedule and preferred learning mode."
//           />

//           {batches.length > 0 ? (
//             <div className="grid gap-5 lg:grid-cols-2">
//               {batches.map((batch) => (
//                 <BatchItem key={batch.id} batch={batch} courseId={course.id} />
//               ))}
//             </div>
//           ) : (
//             <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
//               <div className="text-3xl">📅</div>

//               <h3 className="mt-4 text-lg font-bold text-slate-900">
//                 No Upcoming Batches
//               </h3>

//               <p className="mt-2 text-sm text-slate-600">
//                 There are currently no upcoming batches scheduled for this
//                 course. Please contact our team for more information.
//               </p>

//               <Link
//                 to="/contact"
//                 className="mt-5 inline-flex rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
//               >
//                 Contact Us
//               </Link>
//             </div>
//           )}
//         </div>
//       </section>

//       {/* FAQ */}
//       {faqs.length > 0 && (
//         <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
//           <div className="mx-auto max-w-3xl">
//             <SectionTitle
//               eyebrow="Need help?"
//               title="Frequently Asked Questions"
//               description="Find answers to common questions about this course."
//             />

//             <div className="rounded-2xl border border-slate-200 bg-white px-6">
//               {faqs.map((faq, index) => (
//                 <FaqItem key={faq.id ?? index} faq={faq} index={index} />
//               ))}
//             </div>
//           </div>
//         </section>
//       )}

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

import { useEffect, useCallback,useMemo, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import LoginRequiredModal from "../components/common/LoginRequiredModal";
import { getCourse } from "../api/courseApi";
import { getQuizzes, getQuizResult, startQuiz } from "../api/quizApi";
import QuizAttempt from "./QuizAttempt";
import QuizResult from "./QuizResult";
import PageHeader from "../components/common/PageHeader";
import EnrollButton from "../components/common/EnrollButton";
import {
  getStudentDashboard,
  updateLessonProgress,
} from "../api/studentLearningApi";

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
  sections = [],
  courseId,
  courseSlug,
  quizzes = [],
  isLoggedIn,
  isEnrolled,
  enrollmentChecking,
  enrollmentId,
  lessonProgress = [],
  lessonQuizProgress = [],
  onProgressUpdated,
  onRequireLogin,
}) => {
  const lessons = useMemo(
    () =>
      toArray(sections).flatMap((section) =>
        toArray(section?.lessons).map((lesson) => ({
          ...lesson,
          __sectionId: section.id,
        })),
      ),
    [sections],
  );

  const [activeLessonId, setActiveLessonId] = useState(null);
  const [openSectionIds, setOpenSectionIds] = useState(() => {
    const first = toArray(sections)[0];
    return first ? [first.id] : [];
  });
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);

  // Course player view: video, quiz attempt, or quiz result.
  const [playerView, setPlayerView] = useState("video");
  const [activeAttemptId, setActiveAttemptId] = useState(null);
  const [startingQuizId, setStartingQuizId] = useState(null);
  const [quizMessage, setQuizMessage] = useState("");
  const [passedQuizIds, setPassedQuizIds] = useState([]);

  const videoRef = useRef(null);
  const lastTimeRef = useRef(0);
  const pendingWatchedSecondsRef = useRef(0);
  const progressRequestRef = useRef(false);
  const latestPositionRef = useRef(0);
  const lastSavedPositionRef = useRef(0);
  const mountedRef = useRef(true);

  const activeLesson = lessons.find(
    (lesson) => Number(lesson.id) === Number(activeLessonId),
  );

  useEffect(() => {
    if (isLoggedIn && isEnrolled && !enrollmentChecking && !activeLessonId) {
      const firstLesson = lessons?.find((lesson) => lesson?.video_url);

      if (firstLesson) {
        setActiveLessonId(firstLesson.id);
      }
    }
  }, [isLoggedIn, isEnrolled, enrollmentChecking, activeLessonId, lessons]);

  const savedProgress = lessonProgress.find(
    (item) => Number(item.lesson_id) === Number(activeLessonId),
  );

  const savedPosition = Number(savedProgress?.last_position_seconds || 0);

  const apiBaseURL = import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, "");

  const videoStreamUrl =
    apiBaseURL && courseSlug && activeLesson?.id
      ? `${apiBaseURL}/public/courses/${encodeURIComponent(courseSlug)}/lessons/${activeLesson.id}/video`
      : null;

  useEffect(() => {
    lastTimeRef.current = 0;
    latestPositionRef.current = 0;
    lastSavedPositionRef.current = 0;
    pendingWatchedSecondsRef.current = 0;
  }, [activeLessonId, enrollmentId]);

  const flushProgress = async (force = false) => {
    if (!activeLesson?.id || !enrollmentId || !isLoggedIn || !isEnrolled) {
      return;
    }

    if (progressRequestRef.current) {
      return;
    }

    const pendingSeconds = Math.floor(pendingWatchedSecondsRef.current);

    if (!force && pendingSeconds < 10) {
      return;
    }

    const watchedSeconds = Math.min(pendingSeconds, 30);

    const positionSeconds = Math.max(0, Math.floor(latestPositionRef.current));

    if (
      watchedSeconds <= 0 &&
      positionSeconds === lastSavedPositionRef.current
    ) {
      return;
    }

    progressRequestRef.current = true;

    try {
      const response = await updateLessonProgress(
        enrollmentId,
        activeLesson.id,
        {
          watched_seconds: watchedSeconds,
          position_seconds: positionSeconds,
        },
      );

      pendingWatchedSecondsRef.current = Math.max(
        0,
        pendingWatchedSecondsRef.current - watchedSeconds,
      );

      lastSavedPositionRef.current = positionSeconds;

      if (mountedRef.current && typeof onProgressUpdated === "function") {
        const progress = response?.data || response?.progress || response;

        onProgressUpdated({
          lesson_id: Number(activeLesson.id),
          watched_seconds: Number(progress?.watched_seconds ?? 0),
          last_position_seconds: Number(
            progress?.last_position_seconds ?? positionSeconds,
          ),
          progress_percent: Number(progress?.progress_percent ?? 0),
          is_completed: Boolean(progress?.is_completed),
        });
      }
    } catch (error) {
      console.error("Unable to save lesson progress:", error);
    } finally {
      progressRequestRef.current = false;

      if (mountedRef.current && pendingWatchedSecondsRef.current >= 30) {
        flushProgress(true);
      }
    }
  };

  /*
   * Save progress periodically and when leaving the video.
   */
  useEffect(() => {
    mountedRef.current = true;

    return () => {
      mountedRef.current = false;

      // Best-effort final save when switching lessons or leaving the page.
      flushProgress(true);
    };
  }, [activeLessonId, enrollmentId]);

  /*
   * Resume the video from the last saved position.
   */
  const handleLoadedMetadata = () => {
    const video = videoRef.current;

    if (!video) return;

    const duration = Number(video.duration || 0);

    if (savedPosition > 0 && duration > 0 && savedPosition < duration - 2) {
      video.currentTime = savedPosition;
      latestPositionRef.current = savedPosition;
      lastTimeRef.current = savedPosition;
    }
  };

  /*
   * Count only normal playback movement.
   * Large jumps are treated as seeking and are not counted as watched time.
   */
  const handleTimeUpdate = () => {
    const video = videoRef.current;

    if (!video || video.paused || video.seeking) return;

    const currentTime = Number(video.currentTime || 0);
    const previousTime = Number(lastTimeRef.current || 0);

    const difference = currentTime - previousTime;

    latestPositionRef.current = currentTime;

    if (difference > 0 && difference <= 2.5) {
      pendingWatchedSecondsRef.current += difference;
    }

    lastTimeRef.current = currentTime;

    if (pendingWatchedSecondsRef.current >= 10) {
      flushProgress(false);
    }
  };

  const handleSeeking = () => {
    const video = videoRef.current;

    if (!video) return;

    lastTimeRef.current = Number(video.currentTime || 0);
    latestPositionRef.current = Number(video.currentTime || 0);
  };

  const handlePause = () => {
    const video = videoRef.current;

    if (video) {
      latestPositionRef.current = Number(video.currentTime || 0);
    }

    flushProgress(true);
  };

  const handleEnded = () => {
    const video = videoRef.current;

    if (video) {
      latestPositionRef.current = Number(video.currentTime || 0);
    }

    flushProgress(true);
  };

  /*
   * All lessons require login and enrollment, including preview lessons.
   */
  useEffect(() => {
    if (activeLesson && (!isLoggedIn || (!enrollmentChecking && !isEnrolled))) {
      setActiveLessonId(null);
    }
  }, [activeLesson, isLoggedIn, isEnrolled, enrollmentChecking]);

  const handleLessonSelect = (lesson) => {
    if (!lesson?.video_url) {
      return;
    }

    if (!isLoggedIn) {
      onRequireLogin();
      return;
    }

    if (enrollmentChecking) {
      return;
    }

    if (!isEnrolled) {
      setShowEnrollmentModal(true);
      return;
    }

    setShowEnrollmentModal(false);
    setActiveLessonId(lesson.id);

    // Selecting another lesson returns the player to video mode.
    setPlayerView("video");
    setActiveAttemptId(null);
  };

  const canPlayActiveLesson =
    Boolean(activeLesson?.video_url) &&
    isLoggedIn &&
    isEnrolled &&
    !enrollmentChecking;

  const handleStartQuiz = async (quiz) => {
    if (!isLoggedIn) {
      onRequireLogin();
      return;
    }

    if (enrollmentChecking) {
      return;
    }

    if (!isEnrolled) {
      setShowEnrollmentModal(true);
      return;
    }

    if (startingQuizId !== null) {
      return;
    }

    try {
      setStartingQuizId(quiz.id);

      const response = await startQuiz(quiz.id);
      const attemptId = response?.data?.id;

      if (!attemptId) {
        throw new Error("The server did not return a quiz attempt ID.");
      }

      setQuizMessage("");
      setActiveAttemptId(attemptId);
      setPlayerView("attempt");
    } catch (error) {
      const status = error.response?.status;

      if (status === 401 || status === 419) {
        onRequireLogin();
        return;
      }

      console.error("Failed to start course quiz:", error);
      setQuizMessage(
        error.response?.data?.message ||
          error.message ||
          "Unable to start quiz.",
      );
    } finally {
      setStartingQuizId(null);
    }
  };

  const handleQuizResult = useCallback(
    async (attemptId) => {
      setActiveAttemptId(attemptId);
      setPlayerView("result");

      // Re-check lesson completion after the quiz is submitted. The backend
      // only marks it complete when the video threshold and all quizzes pass.
      try {
        const resultResponse = await getQuizResult(attemptId);
        if (resultResponse?.data?.passed) {
          const passedId = Number(resultResponse?.data?.quiz_id);
          if (passedId)
            setPassedQuizIds((previous) =>
              previous.includes(passedId) ? previous : [...previous, passedId],
            );
        }
        if (activeLesson?.id && enrollmentId) {
          const progressResponse = await updateLessonProgress(
            enrollmentId,
            activeLesson.id,
            {
              watched_seconds: 0,
              position_seconds: Math.max(0, Math.floor(savedPosition)),
            },
          );
          const progress =
            progressResponse?.data ||
            progressResponse?.progress ||
            progressResponse;
          if (typeof onProgressUpdated === "function") {
            onProgressUpdated({
              lesson_id: Number(activeLesson.id),
              watched_seconds: Number(
                progress?.watched_seconds ??
                  savedProgress?.watched_seconds ??
                  0,
              ),
              last_position_seconds: Number(
                progress?.last_position_seconds ?? savedPosition,
              ),
              progress_percent: Number(
                progress?.progress_percent ??
                  savedProgress?.progress_percent ??
                  0,
              ),
              is_completed: Boolean(progress?.is_completed),
            });
          }
        }
      } catch (error) {
        console.error("Unable to refresh lesson completion after quiz:", error);
      }
    },
    [
      activeLesson?.id,
      enrollmentId,
      onProgressUpdated,
      savedPosition,
      savedProgress?.progress_percent,
      savedProgress?.watched_seconds,
    ],
  );

  const handleBackToVideo = () => {
    setPlayerView("video");
    setActiveAttemptId(null);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900">Course Videos</h3>

          <p className="mt-1 text-sm text-slate-500">
            {sections.length} {sections.length === 1 ? "module" : "modules"} ·{" "}
            {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
          </p>
        </div>

        <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
          Course Playlist
        </span>
      </div>
      {lessons.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="bg-slate-950 p-4 sm:p-5 lg:col-span-8">
            {quizMessage && (
              <div
                role="alert"
                className="mb-4 rounded-lg border border-red-300/30 bg-red-500/10 px-4 py-3 text-sm text-red-100"
              >
                {quizMessage}
              </div>
            )}
            <div
              className={`relative w-full overflow-hidden rounded-xl ${
                playerView === "video"
                  ? "flex aspect-video items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950"
                  : "min-h-[500px] max-h-[850px] overflow-y-auto bg-white"
              }`}
            >
              {playerView === "attempt" && activeAttemptId ? (
                <QuizAttempt
                  key={`course-quiz-attempt-${activeAttemptId}`}
                  attemptId={activeAttemptId}
                  embedded
                  onResult={handleQuizResult}
                  onExit={handleBackToVideo}
                />
              ) : playerView === "result" && activeAttemptId ? (
                <QuizResult
                  key={`course-quiz-result-${activeAttemptId}`}
                  attemptId={activeAttemptId}
                  embedded
                  onBackToLesson={handleBackToVideo}
                  onRetry={(quizId) => {
                    const quizToRetry = quizzes.find(
                      (quiz) => Number(quiz.id) === Number(quizId),
                    );
                    if (quizToRetry) handleStartQuiz(quizToRetry);
                    else handleBackToVideo();
                  }}
                />
              ) : canPlayActiveLesson ? (
                <video
                  ref={videoRef}
                  key={activeLesson.id}
                  crossOrigin="use-credentials"
                  src={videoStreamUrl}
                  controls
                  playsInline
                  preload="metadata"
                  controlsList="nodownload"
                  disablePictureInPicture
                  className="h-full w-full bg-black object-contain"
                  onLoadedMetadata={handleLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onSeeking={handleSeeking}
                  onPause={handlePause}
                  onEnded={handleEnded}
                  onContextMenu={(event) => event.preventDefault()}
                >
                  Your browser does not support HTML5 video.
                </video>
              ) : (
                <div className="px-5 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-3xl text-white">
                    {isLoggedIn && isEnrolled && !enrollmentChecking
                      ? "▶️"
                      : "🔒"}
                  </div>

                  <h4 className="mt-5 text-lg font-bold text-white sm:text-xl">
                    {!isLoggedIn
                      ? "Login to Access Lessons"
                      : enrollmentChecking
                        ? "Checking enrollment..."
                        : !isEnrolled
                          ? "Enroll to Access Lessons"
                          : activeLesson
                            ? "Your lesson is ready"
                            : "Select a Lesson to Start"}
                  </h4>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-300">
                    {!isLoggedIn
                      ? "Please log in to access course videos."
                      : enrollmentChecking
                        ? "Please wait while we verify your enrollment."
                        : !isEnrolled
                          ? "Enroll in this course to access all video lessons."
                          : activeLesson
                            ? "Your lesson is ready. Start watching or resume your progress."
                            : "Choose a lesson from the course playlist to start watching."}
                  </p>

                  {!isLoggedIn && (
                    <button
                      type="button"
                      onClick={onRequireLogin}
                      className="mt-5 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                      Login to Watch
                    </button>
                  )}

                  {isLoggedIn && !isEnrolled && !enrollmentChecking && (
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

              {savedProgress && (
                <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-slate-300">
                  <span>
                    Watched:{" "}
                    {formatDuration(savedProgress.watched_seconds || 0)}
                  </span>

                  <span>
                    Progress: {Number(savedProgress.progress_percent || 0)}%
                  </span>

                  {savedProgress.is_completed && (
                    <span className="rounded-full bg-emerald-500/20 px-2.5 py-1 font-semibold text-emerald-300">
                      Completed
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="bg-white lg:col-span-4">
            <div className="border-b border-slate-100 px-5 py-4">
              <h4 className="font-bold text-slate-900">Course Playlist</h4>
              <p className="mt-1 text-xs text-slate-500">
                Select a lesson to continue
              </p>
            </div>

            <div className="max-h-[420px] space-y-2 overflow-y-auto overscroll-contain p-3 [scrollbar-width:thin] lg:max-h-[520px]">
              {sections.map((section, sectionIndex) => {
                const sectionLessons = lessons.filter(
                  (lesson) => Number(lesson.__sectionId) === Number(section.id),
                );

                const hasActive = sectionLessons.some(
                  (lesson) => Number(lesson.id) === Number(activeLessonId),
                );

                const isOpen = hasActive || openSectionIds.includes(section.id);

                return (
                  <div
                    key={section.id}
                    className="overflow-hidden rounded-xl border border-slate-200"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenSectionIds((previous) =>
                          previous.includes(section.id)
                            ? previous.filter((id) => id !== section.id)
                            : [...previous, section.id],
                        )
                      }
                      className="flex w-full items-center justify-between gap-3 bg-slate-50 px-3 py-3 text-left transition hover:bg-slate-100"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#2563EB] text-xs font-bold text-white">
                          {String(sectionIndex + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0">
                          <span className="block truncate text-sm font-bold text-slate-900">
                            {section.title}
                          </span>

                          <span className="block text-xs text-slate-500">
                            {sectionLessons.length}{" "}
                            {sectionLessons.length === 1 ? "lesson" : "lessons"}
                          </span>
                        </span>
                      </span>

                      <span
                        className={`text-lg text-slate-400 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      >
                        ⌄
                      </span>
                    </button>

                    {isOpen && (
                      <div className="space-y-1 p-2">
                        {sectionLessons.map((lesson, index) => {
                          const isActive =
                            Number(activeLessonId) === Number(lesson.id);
                          const duration = formatDuration(
                            lesson?.duration_seconds,
                          );

                          const progress = lessonProgress.find(
                            (item) =>
                              Number(item.lesson_id) === Number(lesson.id),
                          );

                          const lessonQuizItems = quizzes.filter(
                            (quiz) =>
                              Number(quiz.course_id) === Number(courseId) &&
                              Number(quiz.course_section_id) ===
                                Number(lesson.__sectionId) &&
                              Number(quiz.course_lesson_id) ===
                                Number(lesson.id),
                          );

                          return (
                            <div key={lesson.id} className="space-y-1">
                              <button
                                type="button"
                                onClick={() => handleLessonSelect(lesson)}
                                disabled={enrollmentChecking && isLoggedIn}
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
                                  {progress?.is_completed
                                    ? "✓"
                                    : isActive
                                      ? "▶"
                                      : String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="min-w-0 flex-1">
                                  <span
                                    className={`block text-sm font-semibold ${
                                      isActive
                                        ? "text-blue-700"
                                        : "text-slate-800"
                                    }`}
                                  >
                                    {lesson.title}
                                  </span>

                                  <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                                    {duration && <span>{duration}</span>}

                                    <span className="rounded-full bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">
                                      {!isLoggedIn
                                        ? "Login required"
                                        : enrollmentChecking
                                          ? "Checking..."
                                          : isEnrolled
                                            ? progress?.is_completed
                                              ? "Completed"
                                              : progress?.last_position_seconds >
                                                  0
                                                ? "Resume available"
                                                : "Enrolled"
                                            : "Enrollment required"}
                                    </span>
                                  </span>

                                  {Number(progress?.progress_percent || 0) >
                                    0 && (
                                    <span className="mt-2 block h-1.5 overflow-hidden rounded-full bg-slate-200">
                                      <span
                                        className="block h-full rounded-full bg-[#2563EB]"
                                        style={{
                                          width: `${Math.min(
                                            100,
                                            Number(
                                              progress.progress_percent || 0,
                                            ),
                                          )}%`,
                                        }}
                                      />
                                    </span>
                                  )}
                                </span>
                              </button>
                              {lessonQuizItems.map((quiz) => {
                                const lessonQuizState = lessonQuizProgress
                                  .find(
                                    (item) =>
                                      Number(item.lesson_id) ===
                                      Number(lesson.id),
                                  )
                                  ?.quizzes?.find(
                                    (item) =>
                                      Number(item.quiz_id) === Number(quiz.id),
                                  );
                                return (
                                  <button
                                    key={`lesson-quiz-${quiz.id}`}
                                    type="button"
                                    onClick={() => handleStartQuiz(quiz)}
                                    disabled={
                                      startingQuizId !== null ||
                                      (enrollmentChecking && isLoggedIn)
                                    }
                                    className="ml-12 flex w-[calc(100%-3rem)] items-center justify-between gap-2 rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-left text-xs font-semibold text-violet-800 transition hover:bg-violet-100 disabled:opacity-60"
                                  >
                                    <span className="min-w-0 truncate">
                                      ▣ {quiz.title}
                                    </span>
                                    <span className="shrink-0">
                                      {lessonQuizState?.passed ||
                                      passedQuizIds.includes(Number(quiz.id))
                                        ? "Passed ✓"
                                        : startingQuizId === quiz.id
                                          ? "Starting..."
                                          : lessonQuizState?.attempt_id
                                            ? "Retry quiz →"
                                            : "Start quiz →"}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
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
            aria-labelledby="enrollment-title-video"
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
              id="enrollment-title-video"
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

const CourseDetails = () => {
  const { slug } = useParams();
  const student = useSelector((state) => state.studentAuth?.user);
  const isLoggedIn = Boolean(student);

  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollmentChecking, setEnrollmentChecking] = useState(true);
  const [enrollmentId, setEnrollmentId] = useState(null);
  const [lessonProgress, setLessonProgress] = useState([]);
  const [lessonQuizProgress, setLessonQuizProgress] = useState([]);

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
        setEnrollmentId(null);
        setLessonProgress([]);
        setLessonQuizProgress([]);
        setEnrollmentChecking(false);
        return;
      }

      setEnrollmentChecking(true);

      try {
        const response = await getStudentDashboard();

        const enrolledCourses = response?.data?.courses || [];

        const foundEnrollment = enrolledCourses.find(
          (item) => Number(item.course?.id) === Number(course.id),
        );

        if (!cancelled) {
          setIsEnrolled(Boolean(foundEnrollment));
          setEnrollmentId(foundEnrollment?.enrollment_id ?? null);
          setLessonProgress(foundEnrollment?.lesson_progress || []);
          setLessonQuizProgress(foundEnrollment?.lesson_quiz_progress || []);
        }
      } catch (error) {
        console.error("Unable to check course enrollment:", error);

        if (!cancelled) {
          setIsEnrolled(false);
          setEnrollmentId(null);
          setLessonProgress([]);
          setLessonQuizProgress([]);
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

  const handleLessonProgressUpdated = (updatedProgress) => {
    setLessonProgress((previous) => {
      const existingIndex = previous.findIndex(
        (item) => Number(item.lesson_id) === Number(updatedProgress.lesson_id),
      );

      if (existingIndex === -1) {
        return [...previous, updatedProgress];
      }

      const updated = [...previous];
      updated[existingIndex] = {
        ...updated[existingIndex],
        ...updatedProgress,
      };

      return updated;
    });
  };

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
                View Course Schedule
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

      {/* COURSE OVERVIEW */}
      <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
          <div className="lg:col-span-2">
            <SectionTitle
              eyebrow="About this course"
              title="Course Overview"
              description={course.short_description}
            />

            <div className="whitespace-pre-line text-sm leading-8 text-slate-600 sm:text-base">
              {course.description}
            </div>

            {learningOutcomes.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-5 text-xl font-bold text-slate-900">
                  What You Will Learn
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {learningOutcomes.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-600">
                        ✓
                      </span>

                      <span className="text-sm leading-6 text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {features.length > 0 && (
              <div className="mt-10">
                <h3 className="mb-5 text-xl font-bold text-slate-900">
                  Course Features
                </h3>

                <div className="grid gap-3 sm:grid-cols-2">
                  {features.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 rounded-xl bg-white p-4"
                    >
                      <span className="text-lg text-[#2563EB]">✦</span>
                      <span className="text-sm font-medium text-slate-700">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Course Information
            </h3>

            <div className="mt-6 space-y-5">
              <InfoItem icon="📊" label="Level" value={course.level} />
              <InfoItem icon="⏱" label="Duration" value={course.duration} />
              <InfoItem
                icon="📖"
                label="Total Hours"
                value={course.total_hours ? `${course.total_hours} Hours` : ""}
              />
              <InfoItem icon="🎓" label="Category" value={course.category} />
              <InfoItem
                icon="📚"
                label="Modules"
                value={curriculum.length || sections.length}
              />
            </div>

            <Link
              to="/contact"
              className="mt-7 inline-flex w-full items-center justify-center rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1D4ED8]"
            >
              Enquire About Course
            </Link>
          </aside>
        </div>
      </section>

      {/* CURRICULUM */}
      {curriculum.length > 0 && (
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
            <SectionTitle
              eyebrow="Course content"
              title="What This Course Covers"
              description="Explore the modules and topics included in this course."
            />

            <div className="space-y-3">
              {curriculum.map((module, index) => (
                <CurriculumItem
                  key={module.id ?? index}
                  module={module}
                  index={index}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* VIDEO LESSONS */}
      {sections.length > 0 && (
        <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Learn online"
            title="Course Videos and Lessons"
            description="Access course lessons and practice quizzes from your learning playlist. Login and enrollment are required to watch lessons."
          />

          <VideoSectionItem
            sections={sections}
            courseId={course.id}
            courseSlug={course.slug}
            quizzes={quizzes}
            isLoggedIn={isLoggedIn}
            isEnrolled={isEnrolled}
            enrollmentChecking={enrollmentChecking}
            enrollmentId={enrollmentId}
            lessonProgress={lessonProgress}
            lessonQuizProgress={lessonQuizProgress}
            onProgressUpdated={handleLessonProgressUpdated}
            onRequireLogin={requireLogin}
          />
        </section>
      )}

      {/* PREREQUISITES */}
      {prerequisites.length > 0 && (
        <section className="border-y border-slate-200 bg-white">
          <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
            <SectionTitle
              eyebrow="Before you begin"
              title="Course Prerequisites"
            />

            <div className="grid gap-3 sm:grid-cols-2">
              {prerequisites.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 p-4"
                >
                  <span className="text-[#2563EB]">✓</span>
                  <span className="text-sm leading-6 text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* WHO SHOULD JOIN */}
      {whoShouldJoin.length > 0 && (
        <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Is this course right for you?"
            title="Who Should Join"
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whoShouldJoin.map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <span className="text-xl text-[#2563EB]">✦</span>
                <p className="mt-3 text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* UPCOMING BATCHES */}
      <section id="batches" className="border-y border-slate-200 bg-white">
        <div className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <SectionTitle
            eyebrow="Upcoming schedules"
            title="Available Batches"
            description="Choose a batch that matches your schedule and preferred learning mode."
          />

          {batches.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {batches.map((batch) => (
                <BatchItem key={batch.id} batch={batch} courseId={course.id} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
              <div className="text-3xl">📅</div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                No Upcoming Batches
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                There are currently no upcoming batches scheduled for this
                course. Please contact our team for more information.
              </p>

              <Link
                to="/contact"
                className="mt-5 inline-flex rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
              >
                Contact Us
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="mx-auto max-w-[1170px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-3xl">
            <SectionTitle
              eyebrow="Need help?"
              title="Frequently Asked Questions"
              description="Find answers to common questions about this course."
            />

            <div className="rounded-2xl border border-slate-200 bg-white px-6">
              {faqs.map((faq, index) => (
                <FaqItem key={faq.id ?? index} faq={faq} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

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
