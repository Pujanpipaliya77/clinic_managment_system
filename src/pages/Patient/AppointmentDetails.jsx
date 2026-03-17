import React, { useState, useEffect } from "react";
import { Box, Typography, Paper, Button, CircularProgress, Alert } from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import { getAppointmentDetails } from "../../services/appointmentService";

const AppointmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getAppointmentDetails(id);
        setDetails(data);
      } catch (err) {
        setError("Failed to fetch appointment details.");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!details) return <Alert severity="warning">Appointment not found.</Alert>;

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main", flexGrow: 1 }}>
          Appointment details
        </Typography>
      </Box>

      <Button
        variant="outlined"
        size="small"
        sx={{ mb: 3, textTransform: "none", color: "text.secondary", borderColor: "#ddd", backgroundColor: "#f8f9fa" }}
        onClick={() => navigate("/patient/appointments")}
      >
        ← Back to appointments
      </Button>

      <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
          Appointment
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: "bold", mb: 1 }}>
          Date: <span style={{ fontWeight: "normal" }}>{new Date(details.appointmentDate || details.date).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' })}</span> • Time: <span style={{ fontWeight: "normal" }}>{details.timeSlot || details.time}</span>
        </Typography>
        <Typography variant="body2" sx={{ fontWeight: "bold" }}>
          Token: <span style={{ fontWeight: "normal" }}>{details.queueEntry?.token || "-"}</span> • Status: 
          <span style={{ 
            backgroundColor: "#fff3cd", 
            color: "#856404", 
            padding: "2px 8px", 
            borderRadius: "4px", 
            marginLeft: "4px",
            fontWeight: "normal"
          }}>
            {details.status || "waiting"}
          </span>
        </Typography>
      </Paper>

      <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
          Medicines (Prescription)
        </Typography>
        {details.prescription ? (
          <Box>
            <Typography variant="body2">{details.prescription.medicines}</Typography>
            {details.prescription.notes && (
              <Typography variant="body2" sx={{ mt: 1, color: "text.secondary" }}>
                Notes: {details.prescription.notes}
              </Typography>
            )}
          </Box>
        ) : (
          <Typography variant="body2" color="textSecondary">
            No prescription added for this appointment yet.
          </Typography>
        )}
      </Paper>

      <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: "bold", mb: 2 }}>
          Medical Report
        </Typography>
        {details.report ? (
          <Box>
             <Typography variant="body2"><strong>Diagnosis:</strong> {details.report.diagnosis}</Typography>
             <Typography variant="body2" sx={{ mt: 1 }}><strong>Tests:</strong> {details.report.tests}</Typography>
             <Typography variant="body2" sx={{ mt: 1 }}><strong>Remarks:</strong> {details.report.remarks}</Typography>
          </Box>
        ) : (
          <Typography variant="body2" color="textSecondary">
            No report added for this appointment yet.
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default AppointmentDetails;
