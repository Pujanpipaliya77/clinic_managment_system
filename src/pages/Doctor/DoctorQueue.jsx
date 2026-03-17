import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { getDoctorQueue } from "../../services/doctorService";

const DoctorQueue = () => {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const fetchQueue = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getDoctorQueue();
      console.log("Doctor Queue response:", data);
      setQueue(data);
    } catch (err) {
      console.error("Doctor fetch error:", err.response?.data);
      setError("Failed to fetch queue.");
      setQueue([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const renderStatusBadge = (status) => {
    switch (status) {
      case "in-progress":
        return <Chip label={status.replace('-', ' ')} size="small" sx={{ backgroundColor: "#cce5ff", color: "#004085", fontWeight: "bold", textTransform: "capitalize" }} />;
      case "done":
        return <Chip label={status} size="small" sx={{ backgroundColor: "#d4edda", color: "#155724", fontWeight: "bold", textTransform: "capitalize" }} />;
      default:
        return <Chip label={status} size="small" sx={{ textTransform: "capitalize" }} />;
    }
  };

  return (
    <Box>
      <Typography variant="h5" color="primary.main" sx={{ fontWeight: "bold", mb: 3 }}>
        Today's Queue
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Token</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Patient</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Appointment ID</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>Loading queue...</TableCell>
                </TableRow>
              ) : queue.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center" sx={{ py: 3 }}>No patients in queue today.</TableCell>
                </TableRow>
              ) : (
                queue.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.tokenNumber}</TableCell>
                    <TableCell>{row.patientName}</TableCell>
                    <TableCell>{renderStatusBadge(row.status?.toLowerCase())}</TableCell>
                    <TableCell>{row.appointmentId}</TableCell>
                    <TableCell>
                      {(row.status?.toLowerCase() === "in-progress" || row.status?.toLowerCase() === "in_progress") && (
                        <Box sx={{ display: "flex", gap: 1 }}>
                          <Button
                            variant="contained"
                            color="primary"
                            size="small"
                            sx={{ textTransform: "none" }}
                            onClick={() => navigate(`/doctor/prescription?appointmentId=${row.appointmentId}`)}
                          >
                            Add medicine
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none", '&:hover': { backgroundColor: "#cbd5e1" } }}
                            disabled
                          >
                            Add report
                          </Button>
                        </Box>
                      )}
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

export default DoctorQueue;
