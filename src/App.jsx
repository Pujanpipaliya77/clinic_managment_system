import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CssBaseline } from "@mui/material";

import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout/Layout";
import Login from "./pages/login";
import PatientDashboard from "./pages/Patient/PatientDashboard";
import BookAppointment from "./pages/Patient/BookAppointment";
import MyAppointments from "./pages/Patient/MyAppointments";
import AppointmentDetails from "./pages/Patient/AppointmentDetails";
import Users from "./pages/Users";
import QueueManage from "./pages/Receptionist/QueueManage";
import DoctorQueue from "./pages/Doctor/DoctorQueue";
import AddPrescription from "./pages/Doctor/AddPrescription";

import { ThemeProvider, createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2", 
    },
    secondary: {
      main: "#9c27b0", 
    },
    background: {
      default: "#b6c2daff",
    }
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  }
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <BrowserRouter>
        <AuthProvider>
          <CssBaseline />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute />}>
              <Route element={<Layout />}>

                <Route path="/admin" element={<Dashboard />} />
                <Route path="/admin/users" element={<Users />} />

                <Route path="/patient" element={<PatientDashboard />} />
                <Route path="/patient/book" element={<BookAppointment />} />
                <Route path="/patient/appointments" element={<MyAppointments />} />
                <Route path="/patient/appointments/:id" element={<AppointmentDetails />} />

                <Route path="/patient/prescriptions" element={<PatientDashboard />} />
                <Route path="/patient/reports" element={<PatientDashboard />} />
                
                <Route path="/receptionist" element={<QueueManage />} />

                <Route path="/doctor" element={<DoctorQueue />} />
                <Route path="/doctor/prescription" element={<AddPrescription />} />
              </Route>
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
