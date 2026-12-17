import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  enrollInCourse,
  getStudentDashboard,
} from "../../api/studentLearningApi";

export default function EnrollButton({
  courseId,
  batchId = null,
  className = "",
  label = "Enroll Now",
}) {
  const student = useSelector((state) => state.studentAuth?.user);

  const navigate = useNavigate();

  const [busy, setBusy] = useState(false);
  const [enrolled, setEnrolled] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;

    const checkEnrollment = async () => {
      if (!student || !courseId) {
        setChecking(false);
        return;
      }

      try {
        const response = await getStudentDashboard();

        const courses = response?.data?.courses || [];

        const found = courses.some(
          (item) => Number(item.course?.id) === Number(courseId),
        );

        if (active) setEnrolled(found);
      } catch {
        if (active) setEnrolled(false);
      } finally {
        if (active) setChecking(false);
      }
    };

    checkEnrollment();

    return () => {
      active = false;
    };
  }, [student, courseId]);

  const handleEnroll = async () => {
    if (!student) {
      navigate("/student/login", {
        state: {
          from: window.location.pathname,
        },
      });
      return;
    }

    if (busy || enrolled) return;

    try {
      setBusy(true);

      await enrollInCourse(courseId, batchId);

      setEnrolled(true);

      toast.success("You are enrolled successfully!");
    } catch (error) {
      const message =
        error?.response?.data?.message || "Unable to enroll. Please try again.";

      toast.error(message);

      if (error?.response?.status === 401) {
        navigate("/student/login", {
          state: {
            from: window.location.pathname,
          },
        });
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleEnroll}
      disabled={busy || enrolled || checking}
      className={`${className} disabled:cursor-not-allowed disabled:opacity-70`}
    >
      {checking
        ? "Checking..."
        : busy
          ? "Enrolling..."
          : enrolled
            ? "✓ Enrolled"
            : label}
    </button>
  );
}
