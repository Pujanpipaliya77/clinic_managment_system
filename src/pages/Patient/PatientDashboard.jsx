import React from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";

const PatientDashboard = () => {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main", mb: 3 }}>
        Patient Dashboard
      </Typography>

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
          Welcome
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
          Use the menu to book an appointment, view your appointments, prescriptions, or medical reports.
        </Typography>

        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          <Button
            variant="contained"
            color="primary"
            sx={{ textTransform: "none", px: 3, fontWeight: "bold" }}
            onClick={() => navigate("/patient/book")}
          >
            Book Appointment
          </Button>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none" }}
            onClick={() => navigate("/patient/appointments")}
          >
            My Appointments
          </Button>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none" }}
            onClick={() => navigate("/patient/prescriptions")}
          >
            My Prescriptions
          </Button>
          <Button
            variant="contained"
            sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none" }}
            onClick={() => navigate("/patient/reports")}
          >
            My Reports
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default PatientDashboard;
