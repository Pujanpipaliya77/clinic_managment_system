import React, { useState, useEffect } from "react";
import { Box, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, Chip, CircularProgress, Alert } from "@mui/material";
import { getMyAppointments } from "../../services/appointmentService";
import { useNavigate } from "react-router-dom";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const data = await getMyAppointments();
        setAppointments(data);
      } catch (err) {
        setError("Failed to fetch appointments.");
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, []);

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main", mb: 3 }}>
        My Appointments
      </Typography>

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold", color: "text.secondary" }}>Date</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "text.secondary" }}>Time</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "text.secondary" }}>Token</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "text.secondary" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "text.secondary" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {appointments.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">No appointments found.</TableCell>
                </TableRow>
              ) : (
                appointments.map((appt) => (
                  <TableRow key={appt.id}>
                    <TableCell>{new Date(appt.appointmentDate || appt.date).toLocaleDateString("en-GB", { day: 'numeric', month: 'short', year: 'numeric' }) || appt.appointmentDate}</TableCell>
                    <TableCell>{appt.timeSlot || appt.time}</TableCell>
                    <TableCell>{appt.queueEntry?.token || "-"}</TableCell>
                    <TableCell>
                      <Chip 
                        label={appt.status || "waiting"} 
                        size="small" 
                        sx={{ 
                          backgroundColor: appt.status === "done" ? "#d1e7dd" : "#fff3cd",
                          color: appt.status === "done" ? "#0f5132" : "#856404",
                          fontWeight: "bold",
                          textTransform: "capitalize"
                        }} 
                      />
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        size="small"
                        color="primary"
                        sx={{ textTransform: "none", fontSize: "0.75rem" }}
                        onClick={() => navigate(`/patient/appointments/${appt.id}`)}
                      >
                        Medicines & report
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default MyAppointments;
