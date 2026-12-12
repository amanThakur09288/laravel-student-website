// import api from "./axios";

// // Assessment list and details
// export const getAssessments = async (page = 1) => {
//   const response = await api.get("/student/assessments", {
//     params: { page },
//   });

//   return response.data;
// };

// export const getAssessment = async (id) => {
//   const response = await api.get(`/student/assessments/${id}`);
//   return response.data;
// };

// // Student attempt
// export const startAssessment = async (assessmentId) => {
//   const response = await api.post(
//     `/student/assessments/${assessmentId}/attempts`,
//   );

//   return response.data;
// };

// export const getAssessmentAttempt = async (attemptId) => {
//   const response = await api.get(`/student/assessment-attempts/${attemptId}`);

//   return response.data;
// };

// export const saveAssessmentAnswer = async (attemptId, data) => {
//   const response = await api.put(
//     `/student/assessment-attempts/${attemptId}/answer`,
//     {
//       attempt_question_id: data.attempt_question_id,
//       selected_option_ids: data.selected_option_ids,
//     },
//   );

//   return response.data;
// };

// export const submitAssessment = async (attemptId) => {
//   const response = await api.post(
//     `/student/assessment-attempts/${attemptId}/submit`,
//   );

//   return response.data;
// };

// export const getAssessmentResult = async (attemptId) => {
//   const response = await api.get(
//     `/student/assessment-attempts/${attemptId}/result`,
//   );

//   return response.data;
// };

import api from "./axios";

// Public: anyone can view published assessments.
export const getAssessments = async (page = 1) => {
  const response = await api.get("/public/assessments", {
    params: { page },
  });

  return response.data;
};

// Public: anyone can view assessment details.
export const getAssessment = async (id) => {
  const response = await api.get(`/public/assessments/${id}`);

  return response.data;
};

// Protected: student login required.
export const startAssessment = async (assessmentId) => {
  const response = await api.post(
    `/student/assessments/${assessmentId}/attempts`,
  );

  return response.data;
};

export const getAssessmentAttempt = async (attemptId) => {
  const response = await api.get(`/student/assessment-attempts/${attemptId}`);

  return response.data;
};

export const saveAssessmentAnswer = async (attemptId, data) => {
  const response = await api.put(
    `/student/assessment-attempts/${attemptId}/answer`,
    {
      attempt_question_id: data.attempt_question_id,
      selected_option_ids: data.selected_option_ids,
    },
  );

  return response.data;
};

export const submitAssessment = async (attemptId) => {
  const response = await api.post(
    `/student/assessment-attempts/${attemptId}/submit`,
  );

  return response.data;
};

export const getAssessmentResult = async (attemptId) => {
  const response = await api.get(
    `/student/assessment-attempts/${attemptId}/result`,
  );

  return response.data;
};
