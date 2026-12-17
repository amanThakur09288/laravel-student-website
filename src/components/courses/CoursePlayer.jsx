// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   CheckCircle2,
//   ChevronDown,
//   Circle,
//   ClipboardCheck,
//   Clock,
//   PlayCircle,
//   SkipBack,
//   SkipForward,
//   Lock,
//   Video,
// } from "lucide-react";
// import { formatDuration, toArray } from "../../utils/ui";
// import { getCourseProgress, saveCourseProgress } from "../../utils/localLearning";

// const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

// const quizzesForLesson = (quizzes, courseId, section, lesson) =>
//   quizzes.filter(
//     (quiz) =>
//       Number(quiz.course_id) === Number(courseId) &&
//       Number(quiz.course_section_id) === Number(section.id) &&
//       Number(quiz.course_lesson_id) === Number(lesson.id),
//   );

// export default function CoursePlayer({
//   course,
//   sections,
//   quizzes = [],
//   canWatch = true,
//   onRequireLogin = () => {},
// }) {
//   const videoRef = useRef(null);

//   const playable = useMemo(
//     () =>
//       sections.flatMap((section) =>
//         toArray(section?.lessons)
//           .filter((lesson) => lesson?.video_url)
//           .map((lesson) => ({ lesson, section })),
//       ),
//     [sections],
//   );

//   const totalLessons = useMemo(
//     () => sections.reduce((sum, section) => sum + toArray(section?.lessons).length, 0),
//     [sections],
//   );

//   const [completed, setCompleted] = useState(() => getCourseProgress(course.id).completed);
//   const [activeId, setActiveId] = useState(null);
//   const [openSections, setOpenSections] = useState([]);
//   const [autoplayNext, setAutoplayNext] = useState(true);
//   const [playOnLoad, setPlayOnLoad] = useState(false);
//   const [rate, setRate] = useState(1);

//   useEffect(() => {
//     if (playable.length === 0) {
//       setActiveId(null);
//       return;
//     }

//     const saved = getCourseProgress(course.id).lastLessonId;
//     const start = playable.find((item) => item.lesson.id === saved) || playable[0];

//     setActiveId(start.lesson.id);
//     setOpenSections([start.section.id]);
//   }, [course.id, playable]);

//   const activeIndex = playable.findIndex((item) => item.lesson.id === activeId);
//   const active = activeIndex >= 0 ? playable[activeIndex] : null;

//   const remember = useCallback(
//     (nextCompleted, lesson) => {
//       saveCourseProgress(course.id, {
//         completed: nextCompleted,
//         total: playable.length,
//         name: course.course_name,
//         slug: course.slug,
//         ...(lesson ? { lastLessonId: lesson.id, lastLessonTitle: lesson.title } : {}),
//       });
//     },
//     [course.id, course.course_name, course.slug, playable.length],
//   );

//   const selectLesson = (item, shouldPlay = true) => {
//     if (!item) return;

//     // Lessons are for signed-in students only
//     if (!canWatch) {
//       onRequireLogin();
//       return;
//     }

//     setActiveId(item.lesson.id);
//     setPlayOnLoad(shouldPlay);
//     setOpenSections((current) =>
//       current.includes(item.section.id) ? current : [...current, item.section.id],
//     );
//     remember(completed, item.lesson);
//   };

//   const toggleComplete = (lessonId) => {
//     if (!canWatch) {
//       onRequireLogin();
//       return;
//     }

//     const next = completed.includes(lessonId)
//       ? completed.filter((id) => id !== lessonId)
//       : [...completed, lessonId];

//     setCompleted(next);
//     remember(next, active?.lesson);
//   };

//   const onEnded = () => {
//     if (!active) return;

//     const next = completed.includes(active.lesson.id)
//       ? completed
//       : [...completed, active.lesson.id];

//     setCompleted(next);
//     remember(next, active.lesson);

//     if (autoplayNext && playable[activeIndex + 1]) {
//       selectLesson(playable[activeIndex + 1], true);
//     }
//   };

//   const changeRate = (value) => {
//     setRate(value);
//     if (videoRef.current) videoRef.current.playbackRate = value;
//   };

//   const toggleSection = (id) =>
//     setOpenSections((current) =>
//       current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
//     );

//   const doneCount = playable.filter((item) => completed.includes(item.lesson.id)).length;
//   const percent = playable.length ? Math.round((doneCount / playable.length) * 100) : 0;

//   const activeQuizzes = active
//     ? quizzesForLesson(quizzes, course.id, active.section, active.lesson)
//     : [];

//   return (
//     <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_370px]">
//       {/* ---------------- Player ---------------- */}
//       <div className="min-w-0">
//         <div className="overflow-hidden rounded-[14px] bg-black">
//           {active && !canWatch ? (
//             <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-[var(--ink)] px-6 text-center text-white">
//               <Lock size={36} aria-hidden="true" className="text-white/70" />
//               <p className="m-0 max-w-[36ch] text-[16px] text-white/85">
//                 Log in with your student account to watch this lesson.
//               </p>
//               <button type="button" onClick={onRequireLogin} className="btn btn-accent">
//                 Student login
//               </button>
//             </div>
//           ) : active ? (
//             <video
//               key={active.lesson.id}
//               ref={videoRef}
//               src={active.lesson.video_url}
//               controls
//               playsInline
//               autoPlay={playOnLoad}
//               preload="metadata"
//               controlsList="nodownload"
//               disablePictureInPicture
//               className="aspect-video w-full bg-black"
//               onContextMenu={(event) => event.preventDefault()}
//               onLoadedMetadata={(event) => {
//                 event.currentTarget.playbackRate = rate;
//               }}
//               onEnded={onEnded}
//             >
//               Your browser does not support HTML5 video.
//             </video>
//           ) : (
//             <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-[var(--ink)] px-6 text-center text-white">
//               <Video size={40} aria-hidden="true" className="text-white/60" />
//               <p className="m-0 max-w-[36ch] text-[16px] text-white/80">
//                 Video lessons for this course have not been published yet.
//               </p>
//             </div>
//           )}
//         </div>

//         {active && (
//           <div className="surface mt-3 p-4 sm:p-5">
//             <p className="m-0 text-[13.5px] font-semibold text-[var(--link)]">
//               {active.section.title}
//             </p>
//             <h3 className="mt-1 text-[22px] sm:text-[24px]">{active.lesson.title}</h3>

//             {active.lesson.description && (
//               <p className="mt-2 max-w-[70ch] whitespace-pre-line text-[15px] leading-7 text-[var(--ink-2)]">
//                 {active.lesson.description}
//               </p>
//             )}

//             <div className="mt-4 flex flex-wrap items-center gap-2.5">
//               <button
//                 type="button"
//                 onClick={() => selectLesson(playable[activeIndex - 1])}
//                 disabled={activeIndex <= 0}
//                 className="btn btn-outline btn-sm"
//               >
//                 <SkipBack size={16} aria-hidden="true" />
//                 Previous
//               </button>
//               <button
//                 type="button"
//                 onClick={() => selectLesson(playable[activeIndex + 1])}
//                 disabled={activeIndex >= playable.length - 1}
//                 className="btn btn-outline btn-sm"
//               >
//                 Next
//                 <SkipForward size={16} aria-hidden="true" />
//               </button>

//               <button
//                 type="button"
//                 onClick={() => toggleComplete(active.lesson.id)}
//                 aria-pressed={completed.includes(active.lesson.id)}
//                 className={`btn btn-sm ${
//                   completed.includes(active.lesson.id) ? "btn-primary" : "btn-outline"
//                 }`}
//               >
//                 <CheckCircle2 size={16} aria-hidden="true" />
//                 {completed.includes(active.lesson.id) ? "Completed" : "Mark as complete"}
//               </button>

//               <label className="ml-auto flex items-center gap-2 text-[14px] text-[var(--ink-2)]">
//                 Speed
//                 <select
//                   className="field !min-h-[38px] !w-auto !py-1 !pl-3 text-[14px]"
//                   value={rate}
//                   onChange={(event) => changeRate(Number(event.target.value))}
//                 >
//                   {SPEEDS.map((speed) => (
//                     <option key={speed} value={speed}>
//                       {speed}x
//                     </option>
//                   ))}
//                 </select>
//               </label>
//             </div>

//             <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[14px] text-[var(--ink-2)]">
//               <input
//                 type="checkbox"
//                 checked={autoplayNext}
//                 onChange={(event) => setAutoplayNext(event.target.checked)}
//                 className="h-4 w-4 accent-[var(--link)]"
//               />
//               Play the next lesson automatically
//             </label>

//             {activeQuizzes.length > 0 && (
//               <div className="mt-5 border-t border-[var(--line-2)] pt-4">
//                 <h4 className="text-[16px]">
//                   {activeQuizzes.length > 1 ? "Quizzes for this lesson" : "Quiz for this lesson"}
//                 </h4>

//                 <div className="mt-3 grid gap-2.5">
//                   {activeQuizzes.map((quiz) => (
//                     <div
//                       key={quiz.id}
//                       className="flex flex-col gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
//                     >
//                       <div className="min-w-0">
//                         <p className="m-0 font-semibold text-[var(--ink)]">{quiz.title}</p>
//                         {quiz.description && (
//                           <p className="m-0 mt-0.5 line-clamp-2 text-[14px] text-[var(--mute)]">
//                             {quiz.description}
//                           </p>
//                         )}
//                         <p className="m-0 mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[var(--mute)]">
//                           {Number(quiz.duration_minutes) > 0 && <span>{quiz.duration_minutes} min</span>}
//                           {quiz.total_marks !== null && quiz.total_marks !== undefined && (
//                             <span>{quiz.total_marks} marks</span>
//                           )}
//                           {quiz.questions_count !== null && quiz.questions_count !== undefined && (
//                             <span>{quiz.questions_count} questions</span>
//                           )}
//                         </p>
//                       </div>
//                       <Link to={`/quizzes/${quiz.id}`} className="btn btn-accent btn-sm shrink-0">
//                         View quiz
//                       </Link>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}
//           </div>
//         )}
//       </div>

//       {/* ---------------- Playlist ---------------- */}
//       <aside
//         className="surface flex min-h-0 flex-col overflow-hidden lg:max-h-[760px]"
//         aria-label="Course lessons"
//       >
//         <div className="border-b border-[var(--line-2)] p-4">
//           <div className="flex items-baseline justify-between gap-3">
//             <h3 className="text-[18px]">Course content</h3>
//             <span className="text-[13px] text-[var(--mute)]">
//               {sections.length} {sections.length === 1 ? "section" : "sections"} · {totalLessons}{" "}
//               {totalLessons === 1 ? "lesson" : "lessons"}
//             </span>
//           </div>

//           {playable.length > 0 && (
//             <div className="mt-3">
//               <div className="mb-1.5 flex justify-between text-[13px] text-[var(--mute)]">
//                 <span>
//                   {doneCount} of {playable.length} completed
//                 </span>
//                 <span className="font-semibold text-[var(--ink)]">{percent}%</span>
//               </div>
//               <div className="meter" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
//                 <span style={{ width: `${percent}%`, background: "var(--ok)" }} />
//               </div>
//             </div>
//           )}
//         </div>

//         <div className="thin-scroll min-h-0 flex-1 overflow-y-auto">
//           {sections.map((section) => {
//             const lessons = toArray(section?.lessons);
//             const open = openSections.includes(section.id);
//             const sectionDone = lessons.filter((l) => completed.includes(l.id)).length;

//             return (
//               <div key={section.id} className="border-b border-[var(--line-2)] last:border-b-0">
//                 <button
//                   type="button"
//                   onClick={() => toggleSection(section.id)}
//                   aria-expanded={open}
//                   className="flex min-h-[56px] w-full cursor-pointer items-center gap-3 border-0 bg-[#fafbfd] px-4 py-3 text-left"
//                 >
//                   <span className="min-w-0 flex-1">
//                     <span className="block font-semibold leading-snug text-[var(--ink)]">
//                       {section?.title}
//                     </span>
//                     <span className="mt-0.5 block text-[13px] text-[var(--mute)]">
//                       {sectionDone}/{lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
//                     </span>
//                   </span>
//                   <ChevronDown
//                     size={18}
//                     aria-hidden="true"
//                     className={`shrink-0 text-[var(--mute)] transition-transform ${open ? "rotate-180" : ""}`}
//                   />
//                 </button>

//                 {open && (
//                   <ul className="m-0 list-none p-0">
//                     {section?.description && (
//                       <li className="px-4 pb-2 pt-1 text-[13.5px] leading-5 text-[var(--mute)]">
//                         {section.description}
//                       </li>
//                     )}

//                     {lessons.length === 0 && (
//                       <li className="px-4 py-4 text-[14px] text-[var(--mute)]">
//                         No video lessons are available in this section.
//                       </li>
//                     )}

//                     {lessons.map((lesson, lessonIndex) => {
//                       const hasVideo = Boolean(lesson?.video_url);
//                       const isActive = lesson.id === activeId;
//                       const isDone = completed.includes(lesson.id);
//                       const quizCount = quizzesForLesson(quizzes, course.id, section, lesson).length;
//                       const duration = formatDuration(lesson?.duration_seconds);

//                       return (
//                         <li key={lesson.id}>
//                           <button
//                             type="button"
//                             disabled={!hasVideo}
//                             onClick={() =>
//                               selectLesson(playable.find((item) => item.lesson.id === lesson.id))
//                             }
//                             aria-current={isActive ? "true" : undefined}
//                             className={`flex min-h-[56px] w-full cursor-pointer items-start gap-3 border-0 border-l-[3px] px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
//                               isActive
//                                 ? "border-l-[var(--link)] bg-[var(--link-soft)]"
//                                 : "border-l-transparent bg-white hover:bg-[var(--paper)]"
//                             }`}
//                           >
//                             <span className="mt-0.5 shrink-0 text-[var(--mute)]">
//                               {isDone ? (
//                                 <CheckCircle2 size={19} aria-label="Completed" className="text-[var(--ok)]" />
//                               ) : isActive ? (
//                                 <PlayCircle size={19} aria-label="Now playing" className="text-[var(--link)]" />
//                               ) : (
//                                 <Circle size={19} aria-hidden="true" />
//                               )}
//                             </span>

//                             <span className="min-w-0 flex-1">
//                               <span
//                                 className={`block text-[14.5px] leading-snug ${
//                                   isActive ? "font-semibold text-[var(--ink)]" : "text-[var(--ink-2)]"
//                                 }`}
//                               >
//                                 {lessonIndex + 1}. {lesson?.title}
//                               </span>

//                               <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--mute)]">
//                                 {duration && (
//                                   <span className="inline-flex items-center gap-1">
//                                     <Clock size={12} aria-hidden="true" />
//                                     {duration}
//                                   </span>
//                                 )}
//                                 {lesson?.is_preview && <span className="chip chip-ok !py-0">Preview</span>}
//                                 {quizCount > 0 && (
//                                   <span className="inline-flex items-center gap-1 text-[var(--link-d)]">
//                                     <ClipboardCheck size={12} aria-hidden="true" />
//                                     {quizCount} {quizCount === 1 ? "quiz" : "quizzes"}
//                                   </span>
//                                 )}
//                                 {!hasVideo && <span>Video not available yet</span>}
//                               </span>
//                             </span>
//                           </button>
//                         </li>
//                       );
//                     })}
//                   </ul>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </aside>
//     </div>
//   );
// }

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  ChevronDown,
  Circle,
  ClipboardCheck,
  Clock,
  PlayCircle,
  SkipBack,
  SkipForward,
  Lock,
  Video,
} from "lucide-react";
import { formatDuration, toArray } from "../../utils/ui";
import {
  getCourseProgress,
  saveCourseProgress,
} from "../../utils/localLearning";

const SPEEDS = [0.75, 1, 1.25, 1.5, 2];

const quizzesForLesson = (quizzes, courseId, section, lesson) =>
  quizzes.filter(
    (quiz) =>
      Number(quiz.course_id) === Number(courseId) &&
      Number(quiz.course_section_id) === Number(section.id) &&
      Number(quiz.course_lesson_id) === Number(lesson.id),
  );

const sameId = (first, second) => String(first) === String(second);

export default function CoursePlayer({
  course,
  sections = [],
  quizzes = [],
  canWatch = true,
  onRequireLogin = () => {},
}) {
  const videoRef = useRef(null);

  const safeSections = useMemo(() => toArray(sections), [sections]);

  const playable = useMemo(
    () =>
      safeSections.flatMap((section) =>
        toArray(section?.lessons)
          .filter((lesson) => lesson?.video_url)
          .map((lesson) => ({ lesson, section })),
      ),
    [safeSections],
  );

  const totalLessons = useMemo(
    () =>
      safeSections.reduce(
        (sum, section) => sum + toArray(section?.lessons).length,
        0,
      ),
    [safeSections],
  );

  const courseId = course?.id;

  const [completed, setCompleted] = useState(() =>
    courseId ? getCourseProgress(courseId).completed || [] : [],
  );

  const [activeId, setActiveId] = useState(null);
  const [openSections, setOpenSections] = useState([]);
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [playOnLoad, setPlayOnLoad] = useState(false);
  const [rate, setRate] = useState(1);

  // Load saved progress whenever the selected course changes.
  useEffect(() => {
    if (!courseId) {
      setCompleted([]);
      setActiveId(null);
      setOpenSections([]);
      return;
    }

    const progress = getCourseProgress(courseId);

    setCompleted(progress.completed || []);

    if (playable.length === 0) {
      setActiveId(null);
      setOpenSections([]);
      return;
    }

    const savedLesson = playable.find((item) =>
      sameId(item.lesson.id, progress.lastLessonId),
    );

    const start = savedLesson || playable[0];

    setActiveId(start.lesson.id);
    setOpenSections([start.section.id]);
    setPlayOnLoad(false);
  }, [courseId, playable]);

  const activeIndex = playable.findIndex((item) =>
    sameId(item.lesson.id, activeId),
  );

  const active = activeIndex >= 0 ? playable[activeIndex] : null;

  // Preview lessons are available without student login.
  const canAccessLesson = useCallback(
    (lesson) => Boolean(canWatch || lesson?.is_preview),
    [canWatch],
  );

  const remember = useCallback(
    (nextCompleted, lesson) => {
      if (!courseId) return;

      saveCourseProgress(courseId, {
        completed: nextCompleted,
        total: playable.length,
        name: course?.course_name,
        slug: course?.slug,
        ...(lesson
          ? {
              lastLessonId: lesson.id,
              lastLessonTitle: lesson.title,
            }
          : {}),
      });
    },
    [courseId, course?.course_name, course?.slug, playable.length],
  );

  const selectLesson = useCallback(
    (item, shouldPlay = true) => {
      if (!item) return;

      if (!canAccessLesson(item.lesson)) {
        onRequireLogin();
        return;
      }

      setActiveId(item.lesson.id);
      setPlayOnLoad(shouldPlay);

      setOpenSections((current) =>
        current.includes(item.section.id)
          ? current
          : [...current, item.section.id],
      );

      remember(completed, item.lesson);
    },
    [canAccessLesson, onRequireLogin, remember, completed],
  );

  const toggleComplete = (lessonId) => {
    if (!canWatch) {
      onRequireLogin();
      return;
    }

    const next = completed.some((id) => sameId(id, lessonId))
      ? completed.filter((id) => !sameId(id, lessonId))
      : [...completed, lessonId];

    setCompleted(next);
    remember(next, active?.lesson);
  };

  const markLessonCompleted = useCallback(
    (lesson) => {
      if (!lesson || !canWatch) return;

      setCompleted((current) => {
        if (current.some((id) => sameId(id, lesson.id))) {
          return current;
        }

        const next = [...current, lesson.id];

        remember(next, lesson);

        return next;
      });
    },
    [canWatch, remember],
  );

  const onEnded = () => {
    if (!active) return;

    markLessonCompleted(active.lesson);

    if (autoplayNext && playable[activeIndex + 1]) {
      selectLesson(playable[activeIndex + 1], true);
    }
  };

  const changeRate = (value) => {
    setRate(value);

    if (videoRef.current) {
      videoRef.current.playbackRate = value;
    }
  };

  const toggleSection = (id) => {
    setOpenSections((current) =>
      current.includes(id)
        ? current.filter((item) => !sameId(item, id))
        : [...current, id],
    );
  };

  const isCompleted = (lessonId) =>
    completed.some((id) => sameId(id, lessonId));

  const doneCount = playable.filter((item) =>
    isCompleted(item.lesson.id),
  ).length;

  const percent = playable.length
    ? Math.round((doneCount / playable.length) * 100)
    : 0;

  const activeQuizzes = active
    ? quizzesForLesson(quizzes, courseId, active.section, active.lesson)
    : [];

  const activeCanWatch = active ? canAccessLesson(active.lesson) : false;

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_370px]">
      {/* ---------------- Player ---------------- */}
      <div className="min-w-0">
        <div className="overflow-hidden rounded-[14px] bg-black">
          {active && !activeCanWatch ? (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-4 bg-[var(--ink)] px-6 text-center text-white">
              <Lock size={36} aria-hidden="true" className="text-white/70" />

              <p className="m-0 max-w-[36ch] text-[16px] text-white/85">
                Log in with your student account to watch this lesson.
              </p>

              <button
                type="button"
                onClick={onRequireLogin}
                className="btn btn-accent"
              >
                Student login
              </button>
            </div>
          ) : active ? (
            <video
              key={active.lesson.id}
              ref={videoRef}
              src={active.lesson.video_url}
              controls
              playsInline
              autoPlay={playOnLoad}
              preload="metadata"
              controlsList="nodownload"
              disablePictureInPicture
              className="aspect-video w-full bg-black"
              onContextMenu={(event) => event.preventDefault()}
              onLoadedMetadata={(event) => {
                event.currentTarget.playbackRate = rate;
              }}
              onEnded={onEnded}
            >
              Your browser does not support HTML5 video.
            </video>
          ) : (
            <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-[var(--ink)] px-6 text-center text-white">
              <Video size={40} aria-hidden="true" className="text-white/60" />

              <p className="m-0 max-w-[36ch] text-[16px] text-white/80">
                Video lessons for this course have not been published yet.
              </p>
            </div>
          )}
        </div>

        {active && (
          <div className="surface mt-3 p-4 sm:p-5">
            <p className="m-0 text-[13.5px] font-semibold text-[var(--link)]">
              {active.section.title}
            </p>

            <h3 className="mt-1 text-[22px] sm:text-[24px]">
              {active.lesson.title}
            </h3>

            {active.lesson.description && (
              <p className="mt-2 max-w-[70ch] whitespace-pre-line text-[15px] leading-7 text-[var(--ink-2)]">
                {active.lesson.description}
              </p>
            )}

            {active.lesson.is_preview && (
              <span className="chip chip-ok mt-2 inline-flex">
                Free preview lesson
              </span>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => selectLesson(playable[activeIndex - 1])}
                disabled={activeIndex <= 0}
                className="btn btn-outline btn-sm"
              >
                <SkipBack size={16} aria-hidden="true" />
                Previous
              </button>

              <button
                type="button"
                onClick={() => selectLesson(playable[activeIndex + 1])}
                disabled={activeIndex >= playable.length - 1}
                className="btn btn-outline btn-sm"
              >
                Next
                <SkipForward size={16} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => toggleComplete(active.lesson.id)}
                disabled={!canWatch}
                aria-pressed={isCompleted(active.lesson.id)}
                title={
                  !canWatch
                    ? "Log in to update your lesson progress"
                    : undefined
                }
                className={`btn btn-sm ${
                  isCompleted(active.lesson.id) ? "btn-primary" : "btn-outline"
                } disabled:cursor-not-allowed disabled:opacity-50`}
              >
                <CheckCircle2 size={16} aria-hidden="true" />

                {isCompleted(active.lesson.id)
                  ? "Completed"
                  : "Mark as complete"}
              </button>

              <label className="ml-auto flex items-center gap-2 text-[14px] text-[var(--ink-2)]">
                Speed
                <select
                  className="field !min-h-[38px] !w-auto !py-1 !pl-3 text-[14px]"
                  value={rate}
                  onChange={(event) => changeRate(Number(event.target.value))}
                >
                  {SPEEDS.map((speed) => (
                    <option key={speed} value={speed}>
                      {speed}x
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[14px] text-[var(--ink-2)]">
              <input
                type="checkbox"
                checked={autoplayNext}
                onChange={(event) => setAutoplayNext(event.target.checked)}
                className="h-4 w-4 accent-[var(--link)]"
              />
              Play the next lesson automatically
            </label>

            {/* Course Quiz for the active lesson */}
            {activeQuizzes.length > 0 && (
              <div className="mt-5 border-t border-[var(--line-2)] pt-4">
                <h4 className="text-[16px]">
                  {activeQuizzes.length > 1
                    ? "Quizzes for this lesson"
                    : "Quiz for this lesson"}
                </h4>

                <div className="mt-3 grid gap-2.5">
                  {activeQuizzes.map((quiz) => (
                    <div
                      key={quiz.id}
                      className="flex flex-col gap-3 rounded-xl border border-[var(--line)] bg-[var(--paper)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <p className="m-0 font-semibold text-[var(--ink)]">
                          {quiz.title}
                        </p>

                        {quiz.description && (
                          <p className="m-0 mt-0.5 line-clamp-2 text-[14px] text-[var(--mute)]">
                            {quiz.description}
                          </p>
                        )}

                        <p className="m-0 mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-[var(--mute)]">
                          {Number(quiz.duration_minutes) > 0 && (
                            <span>{quiz.duration_minutes} min</span>
                          )}

                          {quiz.total_marks !== null &&
                            quiz.total_marks !== undefined && (
                              <span>{quiz.total_marks} marks</span>
                            )}

                          {quiz.questions_count !== null &&
                            quiz.questions_count !== undefined && (
                              <span>{quiz.questions_count} questions</span>
                            )}
                        </p>
                      </div>

                      <Link
                        to={`/quizzes/${quiz.id}`}
                        className="btn btn-accent btn-sm shrink-0"
                      >
                        View quiz
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* ---------------- Playlist ---------------- */}
      <aside
        className="surface flex min-h-0 flex-col overflow-hidden lg:max-h-[760px]"
        aria-label="Course lessons"
      >
        <div className="border-b border-[var(--line-2)] p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-[18px]">Course content</h3>

            <span className="text-[13px] text-[var(--mute)]">
              {safeSections.length}{" "}
              {safeSections.length === 1 ? "section" : "sections"} ·{" "}
              {totalLessons} {totalLessons === 1 ? "lesson" : "lessons"}
            </span>
          </div>

          {playable.length > 0 && (
            <div className="mt-3">
              <div className="mb-1.5 flex justify-between text-[13px] text-[var(--mute)]">
                <span>
                  {doneCount} of {playable.length} completed
                </span>

                <span className="font-semibold text-[var(--ink)]">
                  {percent}%
                </span>
              </div>

              <div
                className="meter"
                role="progressbar"
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <span
                  style={{
                    width: `${percent}%`,
                    background: "var(--ok)",
                  }}
                />
              </div>
            </div>
          )}
        </div>

        <div className="thin-scroll min-h-0 flex-1 overflow-y-auto">
          {safeSections.map((section) => {
            const lessons = toArray(section?.lessons);

            const open = openSections.some((id) => sameId(id, section.id));

            const sectionDone = lessons.filter((lesson) =>
              isCompleted(lesson.id),
            ).length;

            return (
              <div
                key={section.id}
                className="border-b border-[var(--line-2)] last:border-b-0"
              >
                <button
                  type="button"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={open}
                  className="flex min-h-[56px] w-full cursor-pointer items-center gap-3 border-0 bg-[#fafbfd] px-4 py-3 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold leading-snug text-[var(--ink)]">
                      {section?.title}
                    </span>

                    <span className="mt-0.5 block text-[13px] text-[var(--mute)]">
                      {sectionDone}/{lessons.length}{" "}
                      {lessons.length === 1 ? "lesson" : "lessons"}
                    </span>
                  </span>

                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-[var(--mute)] transition-transform ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {open && (
                  <ul className="m-0 list-none p-0">
                    {section?.description && (
                      <li className="px-4 pb-2 pt-1 text-[13.5px] leading-5 text-[var(--mute)]">
                        {section.description}
                      </li>
                    )}

                    {lessons.length === 0 && (
                      <li className="px-4 py-4 text-[14px] text-[var(--mute)]">
                        No lessons are available in this section.
                      </li>
                    )}

                    {lessons.map((lesson, lessonIndex) => {
                      const hasVideo = Boolean(lesson?.video_url);

                      const isActive = sameId(lesson.id, activeId);

                      const isDone = isCompleted(lesson.id);

                      const isPreview = Boolean(lesson?.is_preview);

                      const isLocked = !canWatch && !isPreview;

                      const quizCount = quizzesForLesson(
                        quizzes,
                        courseId,
                        section,
                        lesson,
                      ).length;

                      const duration = formatDuration(lesson?.duration_seconds);

                      return (
                        <li key={lesson.id}>
                          <button
                            type="button"
                            disabled={!hasVideo}
                            onClick={() =>
                              selectLesson(
                                playable.find((item) =>
                                  sameId(item.lesson.id, lesson.id),
                                ),
                              )
                            }
                            aria-current={isActive ? "true" : undefined}
                            className={`flex min-h-[56px] w-full cursor-pointer items-start gap-3 border-0 border-l-[3px] px-4 py-3 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-55 ${
                              isActive
                                ? "border-l-[var(--link)] bg-[var(--link-soft)]"
                                : "border-l-transparent bg-white hover:bg-[var(--paper)]"
                            }`}
                          >
                            <span className="mt-0.5 shrink-0 text-[var(--mute)]">
                              {isDone ? (
                                <CheckCircle2
                                  size={19}
                                  aria-label="Completed"
                                  className="text-[var(--ok)]"
                                />
                              ) : isLocked ? (
                                <Lock
                                  size={18}
                                  aria-label="Login required"
                                  className="text-[var(--mute)]"
                                />
                              ) : isActive ? (
                                <PlayCircle
                                  size={19}
                                  aria-label="Now playing"
                                  className="text-[var(--link)]"
                                />
                              ) : (
                                <Circle size={19} aria-hidden="true" />
                              )}
                            </span>

                            <span className="min-w-0 flex-1">
                              <span
                                className={`block text-[14.5px] leading-snug ${
                                  isActive
                                    ? "font-semibold text-[var(--ink)]"
                                    : "text-[var(--ink-2)]"
                                }`}
                              >
                                {lessonIndex + 1}. {lesson?.title}
                              </span>

                              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-[var(--mute)]">
                                {duration && (
                                  <span className="inline-flex items-center gap-1">
                                    <Clock size={12} aria-hidden="true" />
                                    {duration}
                                  </span>
                                )}

                                {isPreview && (
                                  <span className="chip chip-ok !py-0">
                                    Preview
                                  </span>
                                )}

                                {quizCount > 0 && (
                                  <span className="inline-flex items-center gap-1 text-[var(--link-d)]">
                                    <ClipboardCheck
                                      size={12}
                                      aria-hidden="true"
                                    />
                                    {quizCount}{" "}
                                    {quizCount === 1 ? "quiz" : "quizzes"}
                                  </span>
                                )}

                                {isLocked && <span>Login required</span>}

                                {!hasVideo && (
                                  <span>Video not available yet</span>
                                )}
                              </span>
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
