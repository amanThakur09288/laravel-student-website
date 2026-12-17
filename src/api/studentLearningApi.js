import api from "./axios";

/**
 * Enroll the logged-in student in a course.
 * Pass batchId when enrolling through a batch page.
 */
export const enrollInCourse = async (courseId, batchId = null) => {
  const response = await api.post("/student/enrollments", {
    course_id: courseId,
    batch_id: batchId,
  });

  return response.data;
};

/**
 * Fetch the complete student dashboard.
 */
export const getStudentDashboard = async () => {
  const response = await api.get("/student/dashboard");
  return response.data;
};

/**
 * Fetch certificates belonging to the logged-in student.
 */
export const getStudentCertificates = async () => {
  const response = await api.get("/student/certificates");
  return response.data;
};

/**
 * Download a certificate response as a Blob.
 */
export const downloadStudentCertificate = async (certificateId) => {
  const response = await api.get(
    `/student/certificates/${certificateId}/download`,
    { responseType: "blob" },
  );

  return response.data;
};

/**
 * Save video progress for an enrolled lesson.
 */
export const updateLessonProgress = async (enrollmentId, lessonId, data) => {
  const response = await api.post(
    `/student/enrollments/${enrollmentId}/lessons/${lessonId}/progress`,
    data,
  );

  return response.data;
};
