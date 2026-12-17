import { Suspense, useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import AcademyLayout from "../layouts/AcademyLayout";
import PageLoader from "../components/common/PageLoader";
import ProtectedStudentRoute from "../components/auth/ProtectedStudentRoute";
import Courses from "../pages/Courses";
import CourseDetails from "../pages/CourseDetails";
import UpcomingBatches from "../pages/UpcomingBatches";
import BatchDetails from "../pages/BatchDetails";
import StudentLogin from "../pages/StudentLogin";
import StudentRegister from "../pages/StudentRegister";
import StudentDashboard from "../pages/StudentDashboard";
import Quizzes from "../pages/Quizzes";
import QuizDetails from "../pages/QuizDetails";
import QuizAttempt from "../pages/QuizAttempt";
import QuizResult from "../pages/QuizResult";
import Assessments from "../pages/Assessments";
import AssessmentDetails from "../pages/AssessmentDetails";
import AssessmentAttempt from "../pages/AssessmentAttempt";
import AssessmentResult from "../pages/AssessmentResult";
import VerifyCertificate from "../pages/VerifyCertificate";
import { getCurrentStudent } from "../api/studentAuthApi";
import { clearStudent, setStudent } from "../redux/slices/studentAuthSlice";
import Home from "../pages/Home";

export default function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    let isMounted = true;

    const restoreStudentSession = async () => {
      try {
        const user = await getCurrentStudent();

        if (!isMounted) return;

        if (user?.role === "user" && user?.is_active === true) {
          dispatch(setStudent(user));
        } else {
          dispatch(clearStudent());
        }
      } catch (error) {
        // A guest's /student/user request can legitimately return 401.
        // Do not treat it as a fatal application error.
        if (isMounted) dispatch(clearStudent());
      }
    };

    restoreStudentSession();

    return () => {
      isMounted = false;
    };
  }, [dispatch]);

  return (
    <AcademyLayout>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetails />} />
          <Route path="/upcoming-batches" element={<UpcomingBatches />} />
          <Route path="/upcoming-batches/:slug" element={<BatchDetails />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/student/register" element={<StudentRegister />} />
          <Route
            path="/verify-certificate/:token"
            element={<VerifyCertificate />}
          />
          <Route
            path="/student/dashboard"
            element={
              <ProtectedStudentRoute>
                <StudentDashboard />
              </ProtectedStudentRoute>
            }
          />
          <Route path="/quizzes" element={<Quizzes />} />
          <Route path="/quizzes/:id" element={<QuizDetails />} />
          <Route
            path="/quiz-attempts/:id"
            element={
              <ProtectedStudentRoute>
                <QuizAttempt />
              </ProtectedStudentRoute>
            }
          />
          <Route
            path="/quiz-results/:attemptId"
            element={
              <ProtectedStudentRoute>
                <QuizResult />
              </ProtectedStudentRoute>
            }
          />

          <Route path="/assessments" element={<Assessments />} />

          <Route path="/assessments/:id" element={<AssessmentDetails />} />

          <Route
            path="/assessment-attempts/:id"
            element={
              <ProtectedStudentRoute>
                <AssessmentAttempt />
              </ProtectedStudentRoute>
            }
          />

          <Route
            path="/assessment-results/:attemptId"
            element={
              <ProtectedStudentRoute>
                <AssessmentResult />
              </ProtectedStudentRoute>
            }
          />

          <Route path="*" element={<Navigate to="/courses" replace />} />
        </Routes>
      </Suspense>
    </AcademyLayout>
  );
}
