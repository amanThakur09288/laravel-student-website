// import { useEffect, useMemo, useState } from "react";
// import toast from "react-hot-toast";

// import {
//   getStudentSectionResources,
//   getStudentLessonResources,
//   downloadStudentResource,
// } from "../../api/studentResourceApi";

// const formatFileSize = (bytes) => {
//   if (!bytes) return "";

//   const size = Number(bytes);
//   if (!Number.isFinite(size) || size <= 0) return "";

//   return size >= 1024 * 1024
//     ? `${(size / (1024 * 1024)).toFixed(2)} MB`
//     : `${(size / 1024).toFixed(1)} KB`;
// };

// const getExtension = (filename = "") => {
//   const parts = String(filename).split(".");
//   return parts.length > 1 ? parts.pop().toUpperCase() : "FILE";
// };

// // Shared card design for playlist resources.
// const ResourceIcon = ({ type, extension }) => (
//   <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
//     {type === "document" ? (
//       <span className="text-[9px] font-extrabold">{extension}</span>
//     ) : (
//       <svg
//         viewBox="0 0 24 24"
//         fill="none"
//         stroke="currentColor"
//         strokeWidth="1.8"
//         className="h-5 w-5"
//         aria-hidden="true"
//       >
//         <rect x="3" y="4" width="18" height="16" rx="3" />
//         <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
//       </svg>
//     )}
//   </span>
// );

// export default function CourseResources({
//   sectionId,
//   lessonId,
//   isLoggedIn,
//   isEnrolled,
//   enrollmentChecking,
//   onRequireLogin,
//   onRequireEnrollment,
//   onOpenActivity,
//   variant = "default",
// }) {
//   const [moduleResources, setModuleResources] = useState([]);
//   const [lessonResources, setLessonResources] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [downloadingId, setDownloadingId] = useState(null);

//   useEffect(() => {
//     let cancelled = false;

//     const loadResources = async () => {
//       setModuleResources([]);
//       setLessonResources([]);

//       if (!isLoggedIn || !isEnrolled || enrollmentChecking || !sectionId) {
//         return;
//       }

//       setLoading(true);

//       try {
//         const moduleResponse = await getStudentSectionResources(sectionId);
//         if (cancelled) return;

//         setModuleResources(
//           Array.isArray(moduleResponse?.data) ? moduleResponse.data : [],
//         );

//         if (lessonId) {
//           const lessonResponse = await getStudentLessonResources(
//             sectionId,
//             lessonId,
//           );

//           if (cancelled) return;

//           setLessonResources(
//             Array.isArray(lessonResponse?.data) ? lessonResponse.data : [],
//           );
//         }
//       } catch (error) {
//         if (!cancelled) {
//           console.error("Failed to load course resources:", error);
//           toast.error(
//             error?.response?.data?.message ||
//               "Unable to load study materials.",
//           );
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     };

//     loadResources();

//     return () => {
//       cancelled = true;
//     };
//   }, [sectionId, lessonId, isLoggedIn, isEnrolled, enrollmentChecking]);

//   const resources = useMemo(() => {
//     const unique = new Map();

//     [...moduleResources, ...lessonResources].forEach((resource) => {
//       if (resource?.id !== undefined && resource?.id !== null) {
//         unique.set(resource.id, resource);
//       }
//     });

//     return [...unique.values()];
//   }, [moduleResources, lessonResources]);

//   const documentResources = resources.filter(
//     (resource) => resource.resource_type === "document",
//   );

//   const activityResources = resources.filter(
//     (resource) => resource.resource_type === "interactive",
//   );

//   const handleDownload = async (resource) => {
//     try {
//       setDownloadingId(resource.id);

//       const blob = await downloadStudentResource(resource.id);
//       const objectUrl = window.URL.createObjectURL(blob);
//       const link = document.createElement("a");

//       link.href = objectUrl;
//       link.download =
//         resource.original_name || resource.title || "study-material";

//       document.body.appendChild(link);
//       link.click();
//       link.remove();

//       window.URL.revokeObjectURL(objectUrl);
//     } catch (error) {
//       console.error("Resource download failed:", error);
//       toast.error(
//         error?.response?.data?.message ||
//           "Unable to download this resource.",
//       );
//     } finally {
//       setDownloadingId(null);
//     }
//   };

//   const handleOpenActivity = (resource) => {
//     if (!resource?.activity_url) {
//       toast.error("Activity URL is not available.");
//       return;
//     }

//     if (typeof onOpenActivity === "function") {
//       onOpenActivity(resource);
//     }
//   };

//   if (!isLoggedIn) {
//     return variant === "playlist" ? null : (
//       <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
//         <p className="text-sm font-semibold text-slate-800">
//           Study Materials & Activities
//         </p>
//         <p className="mt-1 text-sm text-slate-500">
//           Log in to access course study materials and interactive activities.
//         </p>
//         <button
//           type="button"
//           onClick={onRequireLogin}
//           className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
//         >
//           Student Login
//         </button>
//       </div>
//     );
//   }

//   if (enrollmentChecking) {
//     return variant === "playlist" ? null : (
//       <div className="mt-5 rounded-xl border border-slate-200 p-4 text-sm text-slate-500">
//         Checking your course enrollment...
//       </div>
//     );
//   }

//   if (!isEnrolled) {
//     return variant === "playlist" ? null : (
//       <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
//         <p className="text-sm font-semibold text-slate-800">
//           Study Materials & Activities
//         </p>
//         <p className="mt-1 text-sm text-slate-500">
//           Enroll in this course to access study materials and activities.
//         </p>
//         <button
//           type="button"
//           onClick={onRequireEnrollment}
//           className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
//         >
//           Enroll Now
//         </button>
//       </div>
//     );
//   }

//   if (loading) {
//     return variant === "playlist" ? (
//       <p className="ml-12 px-3 py-2 text-xs text-slate-400">
//         Loading lesson resources...
//       </p>
//     ) : (
//       <p className="mt-4 text-sm text-slate-500">Loading resources...</p>
//     );
//   }

//   if (!resources.length) return null;

//   if (variant === "playlist") {
//     return (
//       <div className="ml-12 space-y-2 pb-2">
//         {documentResources.map((resource) => {
//           const isDownloading = downloadingId === resource.id;

//           return (
//             <div
//               key={`document-${resource.id}`}
//               className="flex min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 transition hover:border-blue-200 hover:bg-blue-50/40"
//             >
//               <ResourceIcon
//                 type="document"
//                 extension={getExtension(resource.original_name)}
//               />

//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-xs font-semibold text-slate-800">
//                   {resource.title || resource.original_name || "Study Material"}
//                 </p>
//                 <p className="mt-0.5 text-[11px] text-slate-500">
//                   Study document
//                   {resource.file_size
//                     ? ` · ${formatFileSize(resource.file_size)}`
//                     : ""}
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => handleDownload(resource)}
//                 disabled={isDownloading}
//                 className="shrink-0 rounded-lg px-2.5 py-1.5 text-[11px] font-bold text-blue-700 transition hover:bg-blue-50 disabled:opacity-50"
//               >
//                 {isDownloading ? "Downloading..." : "Download"}
//               </button>
//             </div>
//           );
//         })}

//         {activityResources.map((activity) => (
//           <button
//             key={`activity-${activity.id}`}
//             type="button"
//             onClick={() => handleOpenActivity(activity)}
//             className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition hover:border-blue-200 hover:bg-blue-50/40"
//           >
//             <ResourceIcon type="activity" />

//             <span className="min-w-0 flex-1">
//               <span className="block truncate text-xs font-semibold text-slate-800">
//                 {activity.title || "Interactive Activity"}
//               </span>
//               <span className="mt-0.5 block text-[11px] text-slate-500">
//                 Interactive HTML activity
//               </span>
//             </span>

//             <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700">
//               Open →
//             </span>
//           </button>
//         ))}
//       </div>
//     );
//   }

//   return (
//     <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
//       <h3 className="text-base font-bold text-slate-900">
//         Study Materials & Activities
//       </h3>
//       <p className="mt-1 text-xs text-slate-500">
//         Access your module and lesson learning resources.
//       </p>

//       {documentResources.length > 0 && (
//         <div className="mt-4 space-y-2">
//           <h4 className="text-sm font-semibold text-slate-800">
//             Study Documents
//           </h4>

//           {documentResources.map((resource) => (
//             <div
//               key={resource.id}
//               className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3"
//             >
//               <ResourceIcon
//                 type="document"
//                 extension={getExtension(resource.original_name)}
//               />

//               <div className="min-w-0 flex-1">
//                 <p className="truncate text-sm font-semibold text-slate-800">
//                   {resource.title || "Study Material"}
//                 </p>
//                 <p className="truncate text-xs text-slate-500">
//                   {resource.original_name}
//                   {resource.file_size
//                     ? ` · ${formatFileSize(resource.file_size)}`
//                     : ""}
//                 </p>
//               </div>

//               <button
//                 type="button"
//                 onClick={() => handleDownload(resource)}
//                 disabled={downloadingId === resource.id}
//                 className="shrink-0 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
//               >
//                 {downloadingId === resource.id ? "Downloading..." : "Download"}
//               </button>
//             </div>
//           ))}
//         </div>
//       )}

//       {activityResources.length > 0 && (
//         <div className="mt-5 space-y-2">
//           <h4 className="text-sm font-semibold text-slate-800">
//             Interactive Activities
//           </h4>

//           {activityResources.map((activity) => (
//             <button
//               key={activity.id}
//               type="button"
//               onClick={() => handleOpenActivity(activity)}
//               className="flex w-full items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition hover:border-blue-200 hover:bg-blue-50/40"
//             >
//               <ResourceIcon type="activity" />

//               <span className="min-w-0 flex-1">
//                 <span className="block truncate text-sm font-semibold text-slate-800">
//                   {activity.title || "Interactive Activity"}
//                 </span>
//                 <span className="mt-0.5 block text-xs text-slate-500">
//                   Interactive HTML activity
//                 </span>
//               </span>

//               <span className="shrink-0 rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
//                 Open →
//               </span>
//             </button>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// }

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

import {
  getStudentSectionResources,
  getStudentLessonResources,
} from "../../api/studentResourceApi";

const formatFileSize = (bytes) => {
  if (!bytes) return "";

  const size = Number(bytes);
  if (!Number.isFinite(size) || size <= 0) return "";

  return size >= 1024 * 1024
    ? `${(size / (1024 * 1024)).toFixed(2)} MB`
    : `${(size / 1024).toFixed(1)} KB`;
};

const getExtension = (filename = "") => {
  const parts = String(filename).split(".");
  return parts.length > 1 ? parts.pop().toUpperCase() : "FILE";
};

const ResourceIcon = ({ type, extension }) => (
  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
    {type === "document" ? (
      <span className="text-[9px] font-extrabold">{extension}</span>
    ) : (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none" />
      </svg>
    )}
  </span>
);

export default function CourseResources({
  sectionId,
  lessonId,
  isLoggedIn,
  isEnrolled,
  enrollmentChecking,
  onRequireLogin,
  onRequireEnrollment,
  onOpenActivity,
  onOpenDocument,
  variant = "default",
}) {
  const [moduleResources, setModuleResources] = useState([]);
  const [lessonResources, setLessonResources] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const loadResources = async () => {
      setModuleResources([]);
      setLessonResources([]);

      if (!isLoggedIn || !isEnrolled || enrollmentChecking || !sectionId) {
        return;
      }

      setLoading(true);

      try {
        const moduleResponse = await getStudentSectionResources(sectionId);
        if (cancelled) return;

        setModuleResources(
          Array.isArray(moduleResponse?.data) ? moduleResponse.data : [],
        );

        if (lessonId) {
          const lessonResponse = await getStudentLessonResources(
            sectionId,
            lessonId,
          );

          if (cancelled) return;

          setLessonResources(
            Array.isArray(lessonResponse?.data) ? lessonResponse.data : [],
          );
        }
      } catch (error) {
        if (!cancelled) {
          console.error("Failed to load course resources:", error);
          toast.error(
            error?.response?.data?.message || "Unable to load study materials.",
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    loadResources();

    return () => {
      cancelled = true;
    };
  }, [sectionId, lessonId, isLoggedIn, isEnrolled, enrollmentChecking]);

  const resources = useMemo(() => {
    const unique = new Map();

    [...moduleResources, ...lessonResources].forEach((resource) => {
      if (resource?.id !== undefined && resource?.id !== null) {
        unique.set(resource.id, resource);
      }
    });

    return [...unique.values()];
  }, [moduleResources, lessonResources]);

  const documentResources = resources.filter(
    (resource) => resource.resource_type === "document",
  );

  const activityResources = resources.filter(
    (resource) => resource.resource_type === "interactive",
  );

  const handleOpenDocument = (resource) => {
    if (!resource?.id) {
      toast.error("Document information is missing.");
      return;
    }

    if (typeof onOpenDocument !== "function") {
      toast.error("Document preview is not configured.");
      return;
    }

    onOpenDocument(resource);
  };

  const handleOpenActivity = (resource) => {
    if (!resource?.activity_url) {
      toast.error("Activity URL is not available.");
      return;
    }

    if (typeof onOpenActivity === "function") {
      onOpenActivity(resource);
    }
  };

  if (!isLoggedIn) {
    return variant === "playlist" ? null : (
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">
          Study Materials & Activities
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Log in to access course study materials and interactive activities.
        </p>
        <button
          type="button"
          onClick={onRequireLogin}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Student Login
        </button>
      </div>
    );
  }

  if (enrollmentChecking) {
    return variant === "playlist" ? null : (
      <div className="mt-5 rounded-xl border border-slate-200 p-4 text-sm text-slate-500">
        Checking your course enrollment...
      </div>
    );
  }

  if (!isEnrolled) {
    return variant === "playlist" ? null : (
      <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-semibold text-slate-800">
          Study Materials & Activities
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Enroll in this course to access study materials and activities.
        </p>
        <button
          type="button"
          onClick={onRequireEnrollment}
          className="mt-3 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700"
        >
          Enroll Now
        </button>
      </div>
    );
  }

  if (loading) {
    return variant === "playlist" ? (
      <p className="ml-12 px-3 py-2 text-xs text-slate-400">
        Loading lesson resources...
      </p>
    ) : (
      <p className="mt-4 text-sm text-slate-500">Loading resources...</p>
    );
  }

  if (!resources.length) return null;

  const ResourceCard = ({ resource, type }) => {
    const isDocument = type === "document";

    return (
      <button
        type="button"
        onClick={() =>
          isDocument
            ? handleOpenDocument(resource)
            : handleOpenActivity(resource)
        }
        className="flex w-full min-w-0 items-center gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-left transition hover:border-blue-200 hover:bg-blue-50/40"
      >
        <ResourceIcon
          type={type}
          extension={getExtension(resource.original_name)}
        />

        <span className="min-w-0 flex-1">
          <span className="block truncate text-xs font-semibold text-slate-800">
            {resource.title ||
              resource.original_name ||
              (isDocument ? "Study Material" : "Interactive Activity")}
          </span>
          <span className="mt-0.5 block text-[11px] text-slate-500">
            {isDocument
              ? `Document · ${getExtension(resource.original_name)}${
                  resource.file_size
                    ? ` · ${formatFileSize(resource.file_size)}`
                    : ""
                }`
              : "Interactive HTML activity"}
          </span>
        </span>

        <span className="shrink-0 rounded-lg bg-blue-50 px-2.5 py-1.5 text-[11px] font-bold text-blue-700">
          Open →
        </span>
      </button>
    );
  };

  if (variant === "playlist") {
    return (
      <div className="ml-12 space-y-2 pb-2">
        {documentResources.map((resource) => (
          <ResourceCard
            key={`document-${resource.id}`}
            resource={resource}
            type="document"
          />
        ))}

        {activityResources.map((resource) => (
          <ResourceCard
            key={`activity-${resource.id}`}
            resource={resource}
            type="interactive"
          />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
      <h3 className="text-base font-bold text-slate-900">
        Study Materials & Activities
      </h3>
      <p className="mt-1 text-xs text-slate-500">
        Open your study documents and interactive activities.
      </p>

      {documentResources.length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="text-sm font-semibold text-slate-800">
            Study Documents
          </h4>

          {documentResources.map((resource) => (
            <ResourceCard
              key={`document-${resource.id}`}
              resource={resource}
              type="document"
            />
          ))}
        </div>
      )}

      {activityResources.length > 0 && (
        <div className="mt-5 space-y-2">
          <h4 className="text-sm font-semibold text-slate-800">
            Interactive Activities
          </h4>

          {activityResources.map((resource) => (
            <ResourceCard
              key={`activity-${resource.id}`}
              resource={resource}
              type="interactive"
            />
          ))}
        </div>
      )}
    </div>
  );
}
