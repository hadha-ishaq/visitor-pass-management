import React from "react";
import { AppLayout, DashboardLayout, VisitorDashboardLayout } from "./layouts";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { VisitorHome } from "./pages";
import {
  LoginForm,
  PassCard,
  AgencySignupForm,
  UserProfileForm,
} from "./components";
import useAuthContext from "./hooks/useAuthContext";
import Analytics from "./pages/dashboard/Analytics";
import {
  Home,
  Employees,
  Frontdesk,
  Passes,
  Visitors,
  Checkin,
  Checkout,
} from "./pages/dashboard";
import {
  AddEmployeeForm,
  AddFrontdeskForm,
  AddVisitorForm,
  CheckinForm,
  CheckoutForm,
  CreatePassForm,
} from "./components/forms";
import EPass from "./components/EPass";
import ShowPass from "./pages/ShowPass";
import Appointments from "./pages/dashboard/Appointments";
import CreateAppointmentForm from "./components/forms/CreateAppointmentForm";

const App = () => {
  const { user, isLoading } = useAuthContext();
  const ProtectedRoute = ({ children }) => {
    if (isLoading) return <div>Loading...</div>;
    if (!user) return <Navigate to="/login" />;

    return children;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="login" />} />
        <Route
          path="login"
          element={!user ? <LoginForm /> : <Navigate to="/dashboard" />}
        />
        <Route
          path="register"
          element={!user ? <AgencySignupForm /> : <Navigate to="/dashboard" />}
        />
        <Route path="/pass/:code" element={<ShowPass />} />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              isLoading ? (
                <div>Loading...</div>
              ) : user?.role === "admin" ? (
                <Navigate to="home" />
              ) : user?.role === "employee" ? (
                <Navigate to="passes" />
              ) : user?.role === "frontdesk" ? (
                <Navigate to="checkin" />
              ) : user?.role === "visitor" ? (
                <Navigate to="passes" />
              ) : (
                <p>Access denied</p>
              )
            }
          />
          <Route path="home" element={<Home />} />
          <Route path="passes" element={<Passes />} />
          <Route path="passes/create" element={<CreatePassForm />} />
          <Route path="appointments" element={<Appointments />} />
          <Route path="appointments/create" element={<CreateAppointmentForm />} />
          <Route path="employees" element={<Employees />} />
          <Route path="employees/create" element={<AddEmployeeForm />} />
          <Route path="frontdesk" element={<Frontdesk />} />
          <Route path="frontdesk/create" element={<AddFrontdeskForm />} />
          <Route path="visitors" element={<Visitors />} />
          <Route path="visitors/create" element={<AddVisitorForm />} />

          <Route path="checkin" element={<CheckinForm />} />
          <Route path="checkout" element={<CheckoutForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
