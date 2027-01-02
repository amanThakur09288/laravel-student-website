// import api from "./axios";

// // Get resources attached to a module.
// export const getStudentSectionResources = async (sectionId) => {
//   const response = await api.get(`/student/sections/${sectionId}/resources`);

//   return response.data;
// };

// // Get resources attached to a lesson.
// export const getStudentLessonResources = async (sectionId, lessonId) => {
//   const response = await api.get(
//     `/student/sections/${sectionId}/lessons/${lessonId}/resources`,
//   );

//   return response.data;
// };

// // Download a study document.
// export const downloadStudentResource = async (resourceId) => {
//   const response = await api.get(
//     `/student/course-resources/${resourceId}/download`,
//     {
//       responseType: "blob",
//     },
//   );

//   return response.data;
// };

// // Load an interactive HTML activity.
// export const getStudentResourceActivity = async (resourceId) => {
//   const response = await api.get(
//     `/student/course-resources/${resourceId}/activity`,
//     {
//       responseType: "text",
//       headers: {
//         Accept: "text/html",
//       },
//     },
//   );

//   return response.data;
// };


import api from "./axios";

// Get resources attached to a module.
export const getStudentSectionResources = async (sectionId) => {
  const response = await api.get(
    `/student/sections/${sectionId}/resources`,
  );

  return response.data;
};

// Get resources attached to a lesson.
export const getStudentLessonResources = async (sectionId, lessonId) => {
  const response = await api.get(
    `/student/sections/${sectionId}/lessons/${lessonId}/resources`,
  );

  return response.data;
};

// Download a study document.
export const downloadStudentResource = async (resourceId) => {
  const response = await api.get(
    `/student/course-resources/${resourceId}/download`,
    {
      responseType: "blob",
    },
  );

  return response.data;
};

// Load an interactive HTML activity using authenticated Axios.
export const getStudentResourceActivity = async (resourceId) => {
  const response = await api.get(
    `/student/course-resources/${resourceId}/activity`,
    {
      responseType: "text",
      headers: {
        Accept: "text/html",
      },
    },
  );

  return response.data;
};

export const getStudentResourcePreview = async (resourceId) => {
  const response = await api.get(
    `/student/course-resources/${resourceId}/preview`,
    {
      responseType: "blob",
      headers: {
        Accept: "application/pdf",
      },
    },
  );

  return response.data;
};