import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  IconButton,
  Alert
} from "@mui/material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { addPrescription } from "../../services/prescriptionService";

const AddPrescription = () => {
  const [searchParams] = useSearchParams();
  const appointmentId = searchParams.get("appointmentId");
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([
    { name: "", dosage: "", duration: "" }
  ]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleMedicineChange = (index, field, value) => {
    const updatedMedicines = [...medicines];
    updatedMedicines[index][field] = value;
    setMedicines(updatedMedicines);
  };

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", duration: "" }]);
  };

  const handleRemoveMedicine = (index) => {
    if (medicines.length > 1) {
      const updatedMedicines = medicines.filter((_, i) => i !== index);
      setMedicines(updatedMedicines);
    }
  };

  const handleSubmit = async () => {
    if (!appointmentId) {
      setError("No appointment ID found. Please access this page from the queue.");
      return;
    }
    const hasEmptyMedicine = medicines.some(med => !med.name.trim() || !med.dosage.trim() || !med.duration.trim());
    if (hasEmptyMedicine) {
      setError("Please fill in all medicine details or remove empty rows.");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await addPrescription(appointmentId, { medicines, notes });
      navigate("/doctor");
    } catch (err) {
      console.error("Prescription save error:", err.response?.data);
      setError(err.response?.data?.error || err.response?.data?.message || "Failed to save prescription.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ maxWidth: 800, mx: "auto" }}>
      <Typography variant="h5" color="primary.main" sx={{ fontWeight: "bold", mb: 3 }}>
        Add Prescription
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", color: "text.secondary", mb: 1 }}>
            Appointment ID
          </Typography>
          <TextField
            fullWidth
            size="small"
            value={appointmentId || ""}
            disabled
            sx={{ backgroundColor: "#f8f9fa" }}
          />
        </Box>

        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
          Medicines
        </Typography>

        {medicines.map((med, index) => (
          <Box key={index} sx={{ border: "1px solid #e0e0e0", borderRadius: 2, p: 2, mb: 2 }}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={4}>
                <Typography variant="caption" sx={{ fontWeight: "bold", color: "text.secondary" }}>Name</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="e.g. Paracetamol"
                  value={med.name}
                  onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <Typography variant="caption" sx={{ fontWeight: "bold", color: "text.secondary" }}>Dosage</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="e.g. 500mg"
                  value={med.dosage}
                  onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={3}>
                <Typography variant="caption" sx={{ fontWeight: "bold", color: "text.secondary" }}>Duration</Typography>
                <TextField
                  fullWidth
                  size="small"
                  placeholder="e.g. 5 days"
                  value={med.duration}
                  onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                />
              </Grid>
              <Grid item xs={12} sm={1} sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
                {medicines.length > 1 && (
                  <Button 
                    color="error" 
                    size="small" 
                    onClick={() => handleRemoveMedicine(index)}
                    sx={{ minWidth: "auto", p: 1 }}
                  >
                    X
                  </Button>
                )}
              </Grid>
            </Grid>
          </Box>
        ))}

        <Button
          variant="contained"
          size="small"
          sx={{ backgroundColor: "#e2e8f0", color: "#333", textTransform: "none", boxShadow: "none", mb: 4, '&:hover': { backgroundColor: "#cbd5e1" } }}
          onClick={handleAddMedicine}
        >
          + Add medicine
        </Button>

        <Box sx={{ mb: 4 }}>
          <Typography variant="body2" sx={{ fontWeight: "bold", color: "text.secondary", mb: 1 }}>
            Notes (optional)
          </Typography>
          <TextField
            fullWidth
            multiline
            rows={3}
            placeholder="e.g. After food"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Box>

        <Button
          variant="contained"
          color="primary"
          onClick={handleSubmit}
          disabled={loading}
          sx={{ textTransform: "none", px: 4 }}
        >
          {loading ? "Saving..." : "Save Prescription"}
        </Button>
      </Paper>
    </Box>
  );
};

export default AddPrescription;
