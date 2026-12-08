// import { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import toast from "react-hot-toast";
// import PageHeader from "../components/common/PageHeader";
// import CourseCard from "../components/courses/CourseCard";
// import { getCourses } from "../api/courseApi";
// import { setCourses } from "../redux/slices/courseSlice";

// const Courses = () => {
//   const dispatch = useDispatch();
//   const courses = useSelector((state) => state.courses.items);
//   const [loading, setLoading] = useState(false);
//   useEffect(() => {
//     const fetchCourses = async () => {
//       try {
//         setLoading(true);

//         const response = await getCourses();

//         dispatch(setCourses(response.data || []));
//       } catch (error) {
//         console.error("Failed to fetch courses:", error);

//         toast.error(
//           error.response?.data?.message ||
//             "Unable to load courses. Please try again later.",
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCourses();
//   }, [dispatch]);

//   return (
//     <>
//       <PageHeader title="Courses" />

//       <section className="bg-[#f7f7f9] pb-[70px] pt-[50px]">
//         <div className="mx-auto w-full max-w-[1170px] px-[15px]">
//           <div className="mx-auto mb-[45px] max-w-[760px] text-center">
//             <span className="mb-[10px] inline-block text-[11px] font-semibold uppercase tracking-[1.5px] text-[#727CB6]">
//               Explore Our Programs
//             </span>

//             <h2 className="mb-[12px] text-[26px] font-semibold leading-[36px] text-[#676767] md:text-[32px] md:leading-[42px]">
//               Build Skills That Move Your Career Forward
//             </h2>

//             <p className="m-0 text-[14px] leading-[25px] text-[#888] md:text-[15px]">
//               Explore our industry-focused courses designed with practical
//               training, real-world projects and career-oriented learning.
//             </p>
//           </div>

//           {loading && (
//             <div className="py-[70px] text-center">
//               <div className="mx-auto h-[38px] w-[38px] animate-spin rounded-full border-[3px] border-[#ddd] border-t-[#727CB6]" />

//               <p className="mt-[15px] text-[14px] text-[#888]">
//                 Loading courses...
//               </p>
//             </div>
//           )}

//           {!loading && courses.length === 0 && (
//             <div className="rounded-[6px] bg-white px-[20px] py-[70px] text-center shadow-sm">
//               <div className="mx-auto mb-[18px] flex h-[60px] w-[60px] items-center justify-center rounded-full bg-[#f0f1f8]">
//                 <span className="text-[25px] text-[#727CB6]">📚</span>
//               </div>

//               <h3 className="text-[20px] font-semibold text-[#676767]">
//                 No Courses Available
//               </h3>

//               <p className="mx-auto mt-[10px] max-w-[500px] text-[14px] leading-[24px] text-[#888]">
//                 We currently don't have any courses available. Please check back
//                 soon for new training programs.
//               </p>
//             </div>
//           )}
//           {!loading && courses.length > 0 && (
//             <div className="-mx-[15px] flex flex-wrap">
//               {courses.map((course) => (
//                 <CourseCard key={course.id} course={course} />
//               ))}
//             </div>
//           )}
//         </div>
//       </section>
//     </>
//   );
// };

// export default Courses;

import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { BookOpen, Search, SearchX, X } from "lucide-react";
import PageHeader from "../components/common/PageHeader";
import CourseCard from "../components/courses/CourseCard";
import { getCourses } from "../api/courseApi";
import { setCourses } from "../redux/slices/courseSlice";

const SkeletonCard = () => (
  <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
    <div className="bg-slate-50 px-6 pb-4 pt-6">
      <div className="mb-5 flex justify-between">
        <div className="h-12 w-12 rounded-xl bg-slate-200" />
        <div className="h-6 w-20 rounded-full bg-slate-200" />
      </div>
      <div className="mb-2 h-3 w-24 rounded bg-slate-200" />
      <div className="h-5 w-3/4 rounded bg-slate-200" />
    </div>
    <div className="space-y-3 px-6 pb-6 pt-3">
      <div className="h-3 w-full rounded bg-slate-200" />
      <div className="h-3 w-5/6 rounded bg-slate-200" />
      <div className="h-16 w-full rounded-xl bg-slate-100" />
      <div className="h-10 w-full rounded-lg bg-slate-200" />
    </div>
  </div>
);

const Courses = () => {
  const dispatch = useDispatch();
  const courses = useSelector((state) => state.courses.items);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("All");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);

        const response = await getCourses();

        dispatch(setCourses(response.data || []));
      } catch (error) {
        console.error("Failed to fetch courses:", error);

        toast.error(
          error.response?.data?.message ||
            "Unable to load courses. Please try again later.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, [dispatch]);

  // Levels that actually exist in the data
  const levels = useMemo(
    () => ["All", ...new Set(courses.map((c) => c.level).filter(Boolean))],
    [courses],
  );

  const filteredCourses = useMemo(() => {
    const q = query.trim().toLowerCase();

    return courses.filter((course) => {
      const matchesLevel = level === "All" || course.level === level;
      const matchesQuery =
        !q ||
        [course.course_name, course.category, course.short_description]
          .filter(Boolean)
          .some((text) => String(text).toLowerCase().includes(q));

      return matchesLevel && matchesQuery;
    });
  }, [courses, query, level]);

  const clearFilters = () => {
    setQuery("");
    setLevel("All");
  };

  const hasCourses = !loading && courses.length > 0;

  return (
    <>
      <PageHeader title="Courses" />

      <section className="bg-slate-50 pb-[80px] pt-12">
        <div className="mx-auto w-full max-w-[1170px] px-[15px]">
          {/* Intro */}
          <div className="mx-auto max-w-[760px] text-center">
            <span className="mb-2 inline-block text-[11px] font-bold uppercase tracking-[1.5px] text-[#2563eb]">
              Explore Our Programs
            </span>

            <h1 className="mb-3 text-[28px] font-extrabold leading-[1.2] tracking-tight text-slate-900 md:text-[38px]">
              Build Skills That Move Your Career Forward
            </h1>

            <p className="m-0 text-[14px] leading-[25px] text-slate-500 md:text-[15px]">
              Explore our industry-focused courses designed with practical
              training, real-world projects and career-oriented learning.
            </p>
          </div>

          {/* Search + level filter (centered under the intro) */}
          {hasCourses && (
            <div className="mx-auto mt-8 max-w-[620px]">
              <div className="relative">
                <Search
                  size={20}
                  className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses by name or category..."
                  className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-13 pr-12 text-[15px] text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-[#2563eb] focus:ring-4 focus:ring-[#2563eb]/15"
                  style={{ paddingLeft: "3.25rem" }}
                />

                {query && (
                  <button
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>

              {levels.length > 2 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {levels.map((item) => (
                    <button
                      key={item}
                      onClick={() => setLevel(item)}
                      className={`rounded-full border px-4 py-1.5 text-[13px] font-semibold transition ${
                        level === item
                          ? "border-[#2563eb] bg-[#2563eb] text-white shadow-sm"
                          : "border-slate-200 bg-white text-slate-600 hover:border-[#2563eb]/40 hover:text-[#2563eb]"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Result count */}
          {hasCourses && (
            <div className="mb-5 mt-10 flex items-center justify-between border-b border-slate-200 pb-3">
              <p className="m-0 text-sm text-slate-500">
                Showing{" "}
                <span className="font-bold text-slate-900">
                  {filteredCourses.length}
                </span>{" "}
                {filteredCourses.length === 1 ? "course" : "courses"}
              </p>

              {(query || level !== "All") && (
                <button
                  onClick={clearFilters}
                  className="text-sm font-semibold text-[#2563eb] transition hover:text-[#1d4ed8]"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          {/* Loading skeleton */}
          {loading && (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))}
            </div>
          )}

          {/* No courses at all */}
          {!loading && courses.length === 0 && (
            <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-20 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#2563eb]">
                <BookOpen size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                No Courses Available
              </h3>

              <p className="mx-auto mt-2 max-w-[460px] text-sm leading-6 text-slate-500">
                We currently don't have any courses available. Please check back
                soon for new training programs.
              </p>
            </div>
          )}

          {/* Courses exist, but filters match nothing */}
          {hasCourses && filteredCourses.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#dbeafe] text-[#2563eb]">
                <SearchX size={30} />
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                No matching courses
              </h3>

              <p className="mx-auto mt-2 max-w-[420px] text-sm leading-6 text-slate-500">
                Try a different search word or level.
              </p>

              <button
                onClick={clearFilters}
                className="mt-5 rounded-lg bg-[#2563eb] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#1d4ed8]"
              >
                Clear filters
              </button>
            </div>
          )}

          {/* Course grid */}
          {!loading && filteredCourses.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Courses;