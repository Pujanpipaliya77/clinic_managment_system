import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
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
import { getQueue, updateQueueStatus } from "../../services/receptionistService";

const QueueManage = () => {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchQueue = async (selectedDate) => {
    try {
      setLoading(true);
      setError(null);
      const data = await getQueue(selectedDate);
      setQueue(data);
    } catch (err) {
      setError("Failed to fetch queue.");
      setQueue([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue(date);
  }, [date]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateQueueStatus(id, newStatus);
      fetchQueue(date);
    } catch (err) {
      console.error("Status Change Error Details:", err.response?.data);
      setError(err.response?.data?.error || err.response?.data?.message || "Failed to update status.");
    }
  };

  const renderStatusBadge = (status) => {
    const normalizedStatus = status?.toLowerCase();
    switch (normalizedStatus) {
      case "waiting":
        return <Chip label={normalizedStatus} size="small" sx={{ backgroundColor: "#fff3cd", color: "#856404", fontWeight: "bold", textTransform: "capitalize" }} />;
      case "in-progress":
      case "in_progress":
        return <Chip label={normalizedStatus.replace('-', ' ').replace('_', ' ')} size="small" sx={{ backgroundColor: "#cce5ff", color: "#004085", fontWeight: "bold", textTransform: "capitalize" }} />;
      case "done":
        return <Chip label={normalizedStatus} size="small" sx={{ backgroundColor: "#d4edda", color: "#155724", fontWeight: "bold", textTransform: "capitalize" }} />;
      case "skipped":
        return <Chip label={normalizedStatus} size="small" sx={{ backgroundColor: "#e2e3e5", color: "#383d41", fontWeight: "bold", textTransform: "capitalize" }} />;
      default:
        return <Chip label={normalizedStatus} size="small" sx={{ textTransform: "capitalize" }} />;
    }
  };

  const renderActions = (row) => {
    const normalizedStatus = row.status?.toLowerCase();
    if (normalizedStatus === "waiting") {
      return (
        <Box sx={{ display: "flex", gap: 1 }}>
          <Button
            variant="contained"
            color="primary"
            size="small"
            sx={{ textTransform: "none" }}
            onClick={() => handleStatusChange(row.id, "in-progress")}
          >
            In progress
          </Button>
          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none", '&:hover': { backgroundColor: "#cbd5e1" } }}
            onClick={() => handleStatusChange(row.id, "skipped")}
          >
            Skip
          </Button>
        </Box>
      );
    }
    
    if (normalizedStatus === "in-progress" || normalizedStatus === "in_progress") {
      return (
        <Button
          variant="contained"
          color="primary"
          sx={{ textTransform: "none" }}
          size="small"
          onClick={() => handleStatusChange(row.id, "done")}
        >
          Done
        </Button>
      );
    }

    return null;
  };

  return (
    <Box>
      <Typography variant="h5" color="primary.main" sx={{ fontWeight: "bold", mb: 3 }}>
        Queue (manage)
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <Paper elevation={1} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
        <Typography variant="body2" sx={{ fontWeight: "bold", color: "text.secondary", mb: 1 }}>
          Date
        </Typography>
        <TextField
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          size="small"
          sx={{ width: 250 }}
        />
      </Paper>

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Token</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Patient</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Time slot</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Status</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>Loading queue...</TableCell>
                </TableRow>
              ) : queue.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center" sx={{ py: 3 }}>No queue entries found for this date.</TableCell>
                </TableRow>
              ) : (
                queue.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>{row.tokenNumber}</TableCell>
                    <TableCell>{row.appointment?.patient?.name || "Unknown"}</TableCell>
                    <TableCell>{row.appointment?.patient?.phone || "—"}</TableCell>
                    <TableCell>{row.appointment?.timeSlot || row.appointment?.time || "—"}</TableCell>
                    <TableCell>{renderStatusBadge(row.status)}</TableCell>
                    <TableCell>{renderActions(row)}</TableCell>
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

export default QueueManage;
