import React, { useState } from "react";
import { Box, Typography, Paper, TextField, Button, MenuItem, Alert } from "@mui/material";
import { bookAppointment } from "../../services/appointmentService";
import { useNavigate } from "react-router-dom";

const BookAppointment = () => {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const availableSlots = [
    "09:00-09:15", "09:30-09:45", "10:00-10:15", "10:30-10:45",
    "11:00-11:15", "11:30-11:45", "14:00-14:15", "14:30-14:45",
    "15:00-15:15", "15:30-15:45", "16:00-16:15", "16:30-16:45"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!date || !timeSlot) {
      setError("Please select both a date and a time slot.");
      return;
    }
    setError(null);
    setLoading(true);

    try {
      await bookAppointment(date, timeSlot);
      navigate("/patient/appointments");
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || JSON.stringify(err.response?.data) || "Failed to book appointment.");
      console.error("Appointment 400 Error Details:", err.response?.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h5" sx={{ fontWeight: "bold", color: "primary.main", mb: 3 }}>
        Book Appointment
      </Typography>

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

        <Box component="form" onSubmit={handleSubmit} sx={{ maxWidth: 600 }}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, color: "text.secondary" }}>
              Date
            </Typography>
            <TextField
              type="date"
              fullWidth
              size="small"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              InputLabelProps={{ shrink: true }}
            />
          </Box>

          <Box sx={{ mb: 4 }}>
            <Typography variant="subtitle2" sx={{ mb: 1, color: "text.secondary" }}>
              Time slot
            </Typography>
            <TextField
              select
              fullWidth
              size="small"
              value={timeSlot}
              onChange={(e) => setTimeSlot(e.target.value)}
              required
            >
              <MenuItem value="" disabled>Select slot</MenuItem>
              {availableSlots.map((slot) => (
                <MenuItem key={slot} value={slot}>{slot}</MenuItem>
              ))}
            </TextField>
          </Box>

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            color="primary"
            sx={{ textTransform: "none", px: 4, fontWeight: "bold" }}
          >
            {loading ? "Booking..." : "Book"}
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default BookAppointment;
