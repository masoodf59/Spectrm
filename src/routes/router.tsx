import React, { lazy, Suspense } from "react";
import { createBrowserRouter, RouteObject } from "react-router-dom";
const PublicLayout = lazy(() => import("@/layouts/publicLayout"));
const AdminLayout = lazy(() => import("@/layouts/adminLayout"));
import PageLoader from "@/components/ui/PageLoader";
import UnitInvoices from "@/pages/admin/billing-section/components/UnitInvoices";

const AllNotifications = lazy(
  () => import("@/components/notifications/AllNotifications"),
);
const InvitedTherapistLogin = lazy(
  () => import("@/pages/admin/therapist-section/InvitedTherapistLogin"),
);
const ForgetPasswordSection = lazy(() => import("@/pages/auth/ForgetPassword"));

const LearnerList = lazy(() => import("@/pages/admin/learner-section"));
const TherapistSection = lazy(() => import("@/pages/admin/therapist-section"));
const ScheduleIndex = lazy(() => import("@/pages/admin/schedule-section"));
const BillingIndex = lazy(() => import("@/pages/admin/billing-section"));
const ReportIndex = lazy(() => import("@/pages/admin/reports-section"));
const MessagesIndex = lazy(() => import("@/pages/admin/message-section"));
const SettingIndex = lazy(() => import("@/pages/admin/setting-section"));

const TherapistHome = lazy(() => import("@/pages/therapistAdmin/home"));
const LearnerPage = lazy(() => import("@/pages/therapistAdmin/learner"));
const MessagePage = lazy(() => import("@/pages/therapistAdmin/messages"));
const SechdualPage = lazy(() => import("@/pages/therapistAdmin/sechdual"));
const SessionsPage = lazy(() => import("@/pages/therapistAdmin/sessions"));
const TherapistSettings = lazy(() => import("@/pages/therapistAdmin/settings"));

const HomePage = lazy(() => import("@/pages/public/homePage"));
const AboutPage = lazy(() => import("@/pages/public/aboutPage"));
const ContactPage = lazy(() => import("@/pages/public/contactPage"));
const Login = lazy(() => import("@/pages/auth/Login"));
const Register = lazy(() => import("@/pages/auth/Register"));
const ForgetPassword = lazy(() => import("@/pages/auth/ForgetPassword"));
const VerifyOTP = lazy(() => import("@/pages/auth/VerifyOTP"));
const ResetPassword = lazy(() => import("@/pages/auth/ResetPassword"));
const AdminDashboard = lazy(() => import("@/pages/admin/dashboard"));
const AdminUsers = lazy(() => import("@/pages/admin/users"));
const ParentHome = lazy(() => import("@/pages/parentAdmin/home"));
const ParentProgress = lazy(() => import("@/pages/parentAdmin/progress"));
const ParentSchedule = lazy(() => import("@/pages/parentAdmin/schedule"));
const ParentDocuments = lazy(() => import("@/pages/parentAdmin/documents"));
const ParentBilling = lazy(() => import("@/pages/parentAdmin/billing"));
const ParentMessages = lazy(() => import("@/pages/parentAdmin/messages"));
const ParentSettings = lazy(() => import("@/pages/parentAdmin/settings"));
const NotFound = lazy(() => import("@/pages/404"));
const Unauth = lazy(() => import("@/pages/Unauth"));

const routes: RouteObject[] = [
  {
    children: [
      {
        path: "/login",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Login />
          </Suspense>
        ),
      },
      {
        path: "/register",
        element: (
          <Suspense fallback={<PageLoader />}>
            <Register />
          </Suspense>
        ),
      },
      {
        path: "/invite-therapist-login",
        element: (
          <Suspense fallback={<PageLoader />}>
            <InvitedTherapistLogin />
          </Suspense>
        ),
      },
      {
        path: "/forget-password",
        element: (
          <Suspense fallback={<PageLoader />}>
            <ForgetPasswordSection />
          </Suspense>
        ),
      },
      {
        path: "/verify-otp",
        element: (
          <Suspense fallback={<PageLoader />}>
            <VerifyOTP />
          </Suspense>
        ),
      },
      {
        path: "/reset-password",
        element: (
          <Suspense fallback={<PageLoader />}>
            <ResetPassword />
          </Suspense>
        ),
      },
    ],
  },
  {
    element: <PublicLayout />,
    children: [{ path: "/", element: <HomePage /> }],
  },

  {
    element: <AdminLayout />,

    children: [
      {
        children: [
          { path: "/admin", element: <AdminDashboard /> },
          { path: "/admin/learners", element: <LearnerList /> },
          { path: "/admin/therapists", element: <TherapistSection /> },
          { path: "/admin/schedule", element: <ScheduleIndex /> },
          { path: "/admin/billing", element: <BillingIndex /> },
          { path: "/admin/unit-invoices", element: <UnitInvoices /> },
          { path: "/admin/report", element: <ReportIndex /> },
          { path: "/admin/messages", element: <MessagesIndex /> },
          { path: "/admin/settings", element: <SettingIndex /> },
          { path: "/admin/all-notifications", element: <AllNotifications /> },
        ],
      },
      { path: "/admin/*", element: <NotFound /> },
    ],
  },
  {
    element: <AdminLayout />,

    children: [
      {
        children: [
          { path: "/therapist", element: <TherapistHome /> },
          { path: "/therapist/learners", element: <LearnerPage /> },
          { path: "/therapist/messages", element: <MessagePage /> },
          { path: "/therapist/schedule", element: <SechdualPage /> },
          { path: "/therapist/sessions", element: <SessionsPage /> },
          { path: "/therapist/settings", element: <TherapistSettings /> },
          {
            path: "/therapist/all-notifications",
            element: <AllNotifications />,
          },
        ],
      },
      { path: "/admin/*", element: <NotFound /> },
    ],
  },
  {
    element: <AdminLayout />,
    children: [
      {
        children: [
          { path: "/parent", element: <ParentHome /> },
          { path: "/parent/progress", element: <ParentProgress /> },
          { path: "/parent/schedule", element: <ParentSchedule /> },
          { path: "/parent/documents", element: <ParentDocuments /> },
          { path: "/parent/billing", element: <ParentBilling /> },
          { path: "/parent/messages", element: <ParentMessages /> },
          { path: "/parent/settings", element: <ParentSettings /> },
          { path: "/parent/all-notifications", element: <AllNotifications /> },
        ],
      },
      { path: "/parent/*", element: <NotFound /> },
    ],
  },
  { path: "/404", element: <NotFound /> },
  { path: "*", element: <NotFound /> },
];

export const router = createBrowserRouter(routes);
export default router;
