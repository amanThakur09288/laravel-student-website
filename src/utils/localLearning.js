/*
|--------------------------------------------------------------------------
| Device-local learning progress
|--------------------------------------------------------------------------
| The API has no progress endpoints, so lesson progress and quiz results
| are remembered in this browser only. Every access is wrapped in
| try/catch because storage can be blocked or empty (private windows).
*/

const PROGRESS_KEY = "academy.progress.v1";
const RESULTS_KEY = "academy.quizResults.v1";

const read = (key, fallback) => {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const write = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: progress simply is not remembered.
  }
};

/* ---------- Lesson progress, keyed by course id ---------- */

export const getAllProgress = () => read(PROGRESS_KEY, {});

export const getCourseProgress = (courseId) =>
  getAllProgress()[courseId] || {
    completed: [],
    lastLessonId: null,
    lastLessonTitle: "",
    total: 0,
    name: "",
    slug: "",
    updatedAt: 0,
  };

export const saveCourseProgress = (courseId, patch) => {
  const all = getAllProgress();

  all[courseId] = {
    ...getCourseProgress(courseId),
    ...patch,
    updatedAt: Date.now(),
  };

  write(PROGRESS_KEY, all);

  return all[courseId];
};

export const getContinueLearning = (limit = 3) =>
  Object.entries(getAllProgress())
    .map(([courseId, value]) => ({ courseId, ...value }))
    .filter((item) => item.slug && item.lastLessonId)
    .sort((a, b) => b.updatedAt - a.updatedAt)
    .slice(0, limit);

/* ---------- Quiz results ---------- */

export const getQuizResults = () => read(RESULTS_KEY, []);

export const saveQuizResult = (attemptId, summary) => {
  const results = getQuizResults().filter(
    (item) => String(item.attemptId) !== String(attemptId),
  );

  results.unshift({ attemptId, ...summary, savedAt: Date.now() });

  write(RESULTS_KEY, results.slice(0, 20));
};

/* ---------- Enrollment (front-end only until the API has an endpoint) ---------- */

const ENROLL_KEY = "academy.enrolled.v1";

// One entry per student per course, so two students on one device stay separate
const enrollKey = (student, courseId) =>
  `${student?.id ?? student?.username ?? student?.email ?? "guest"}:${courseId}`;

export const isEnrolled = (student, courseId) =>
  Boolean(student) && Boolean(read(ENROLL_KEY, {})[enrollKey(student, courseId)]);

export const saveEnrollment = (student, courseId) => {
  const all = read(ENROLL_KEY, {});

  all[enrollKey(student, courseId)] = Date.now();
  write(ENROLL_KEY, all);
};
