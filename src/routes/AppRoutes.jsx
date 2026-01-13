import { Routes, Route } from "react-router-dom";

/* Guards */
import ProtectedRoute from "./ProtectedRoute";

/* Public */
import Home from "../pages/public/Home";
import Courses from "../pages/public/Courses";
import CourseDetails from "../pages/public/CourseDetails";
import Enroll from "../pages/public/Enroll";
import Auth from "../pages/auth/Auth";

/* Student */
import StudentDashboard from "../pages/student/StudentDashboard";
import Attendance from "../pages/student/Attendance";

/* Admin */
import AdminDashboard from "../pages/admin/AdminDashboard";

import ManageStudents from "../pages/admin/ManageStudents";
import Reports from "../pages/admin/Reports";

import Checkout from "../pages/public/Checkout";
import ManageCourses from "../pages/admin/ManageCourses";
import Profile from "../pages/student/Profile";

export default function AppRoutes() {
  return (
    <Routes>
      {/* ===== PUBLIC ===== */}
      <Route path="/" element={<Home />} />
      <Route path="/courses" element={<Courses />} />
      <Route path="/course/:slug" element={<CourseDetails />} />
      <Route path="/enroll/:slug" element={<Enroll />} />
      <Route path="/auth" element={<Auth />} />

      {/* ===== STUDENT (PROTECTED) ===== */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute role="student">
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/attendance"
        element={
          <ProtectedRoute role="student">
            <Attendance />
          </ProtectedRoute>
        }
      />

      {/* ===== ADMIN (PROTECTED) ===== */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute role="admin">
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
<Route
  path="/admin/students"
  element={
    <ProtectedRoute role="admin">
      <ManageStudents />
    </ProtectedRoute>
  }
/>
<Route
  path="/admin/reports"
  element={
    <ProtectedRoute role="admin">
      <Reports />
    </ProtectedRoute>
  }
/>
<Route path="/checkout/:slug" element={<Checkout />} />

<Route
  path="/admin/courses"
  element={
    <ProtectedRoute role="admin">
      <ManageCourses />
    </ProtectedRoute>
  }
/>

<Route
  path="/student/profile"
  element={
    <ProtectedRoute role="student">
      <Profile />
    </ProtectedRoute>
  }
/>

    </Routes>
  );
}
