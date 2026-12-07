import { Routes, Route } from "react-router-dom";
import SignUp from "../pages/auth/SignUp";
import VerifyOTP from "../pages/auth/VerifyOTP";
import Login from "../pages/auth/Login";
import Notes from "../pages/Notes";
import SavedCourses from "../pages/SavedCourses";
import NoteDetails from "../pages/NoteDetails";
import Landing from "../pages/Landing";
import Dashboard from "../pages/Dashboard";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import GuestRoute from "../components/ProtectedRoute/GuestRoute";
import AdminUsers from "../pages/AdminUsers";
import AdminUnblockRequests from "../pages/AdminUnblockRequests";
import BlockedAccount from "../pages/auth/BlockedAccount";
import Quiz from "../pages/Quiz";
import Quizzes from "../pages/Quizzes";
import QuizSetup from "../pages/QuizSetup";
import QuizAttemptQuestions from "../pages/QuizAttemptQuestions";
import Profile from "../pages/Profile";
import InterviewPreparation from "../pages/InterviewPreparation";
import InterviewQuestions from "../pages/InterviewQuestions";
import About from "../pages/About";
import Features from "../pages/Features";
import FAQ from "../pages/FAQ";

function AppRoutes() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<About />} />
      <Route path="/features" element={<Features />} />
      <Route path="/faq" element={<FAQ />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/verify-otp" element={<VerifyOTP />} />
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<Login />} />
      </Route>
      <Route path="/blocked" element={<BlockedAccount />} />

      {/* Protected routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/noteGenerate" element={<Notes />} />
        <Route
          path="/interview-preparation"
          element={<InterviewPreparation />}
        />
        <Route
          path="/interview-preparation/:id"
          element={<InterviewQuestions />}
        />
        <Route path="/saved-courses" element={<SavedCourses />} />
        <Route path="/quizzes" element={<Quizzes />} />
        <Route path="/quizzes/:noteId" element={<QuizSetup />} />
        <Route
          path="/quiz-attempts/:attemptId/questions"
          element={<QuizAttemptQuestions />}
        />
        <Route path="/notes/:noteId" element={<NoteDetails />} />
        <Route path="/notes/:noteId/quiz" element={<Quiz />} />
        <Route path="/admin/users" element={<AdminUsers />} />
        <Route
          path="/admin/unblock-requests"
          element={<AdminUnblockRequests />}
        />
      </Route>

      {/* Fallback route */}
      <Route path="*" element={<Login />} />
    </Routes>
  );
}

export default AppRoutes;
