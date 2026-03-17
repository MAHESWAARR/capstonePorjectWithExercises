/* import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import LoaderSkeleton from "../components/common/LoaderSkeleton";

const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const HomePage = lazy(() => import("../pages/user/HomePage"));
const QuestionDetailPage = lazy(() => import("../pages/user/QuestionDetailPage"));
const AdminDashboard = lazy(() => import("../pages/admin/AdminDashboard"));

function AppRoutes() {
  return (
    <Suspense fallback={<LoaderSkeleton />}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/question/:id" element={<QuestionDetailPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes; */

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

import LoaderSkeleton from "../components/common/LoaderSkeleton";
import ProtectedRoute from "../components/common/ProtectedRoute";
import QuestionFeedPage from "../pages/user/QuestionFeedPage";
import QuestionDetailPage from "../pages/user/QuestionDetailPage";
import ChatPage from "../pages/user/ChatPage";
import ChatListPage from "../pages/user/ChatListPage";
import ProfilePage from "../pages/user/ProfilePage";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLoginPage from "../pages/admin/AdminLoginPage";
import AdminProtectedRoute from "../components/common/AdminProtectedRoute";
import AskQuestionPage from "../pages/user/AskQuestionPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ChatOne from "../pages/user/ChatOne";


const LoginPage = lazy(() => import("../pages/auth/LoginPage"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage"));
const HomePage = lazy(() => import("../pages/user/HomePage"));

function AppRoutes() {
  return (
    <Suspense fallback={<LoaderSkeleton />}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<HomePage />} />

        <Route
          path="/feed"
          element={
            <ProtectedRoute>
              <QuestionFeedPage />
            </ProtectedRoute>
          }
        />
        <Route path="/" element={<HomePage />} />
        <Route path="/connect" element={<ChatOne />} />
        <Route path="/ask" element={<AskQuestionPage />} />
        <Route path="/question/:id" element={<QuestionDetailPage />} />
        <Route path="/chat/:userId" element={<ChatPage />} />
        <Route path="/chat" element={<ChatListPage/>}/>
        <Route path="/profile" element={<ProfilePage />} />
        {/* <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
      </Routes>

      <ToastContainer position="top-right" autoClose={3000} />
    </Suspense>
  );
}

export default AppRoutes;
