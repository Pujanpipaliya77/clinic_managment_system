import React, { useEffect, useState } from "react";
import { Box, Typography, Paper, CircularProgress, Alert, Chip } from "@mui/material";
import { getClinicInfo } from "../services/adminService";

const Dashboard = () => {
  const [clinicInfo, setClinicInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchClinicInfo = async () => {
      try {
        const data = await getClinicInfo();
        setClinicInfo(data);
      } catch (err) {
        setError(err.response?.data?.message || err.message || "Failed to load clinic info");
      } finally {
        setLoading(false);
      }
    };

    fetchClinicInfo();
  }, []);

  if (loading) return <CircularProgress sx={{ display: "block", mx: "auto", mt: 4 }} />;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h5" color="secondary.main" sx={{ fontWeight: "bold", mb: 3 }}>
        My Clinic
      </Typography>

      {clinicInfo && (
        <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            {clinicInfo.name || "Clinic Name"}
          </Typography>
          
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="body1" sx={{ fontWeight: "bold", mr: 1 }}>
              Clinic code:
            </Typography>
            <Chip 
              label={clinicInfo.code || "N/A"} 
              size="small" 
              sx={{ backgroundColor: "#e0e7ff", fontWeight: "bold", borderRadius: 1 }} 
            />
          </Box>
          
          <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
            Share this code with patients, doctors, and receptionists so they can register and join your clinic.
          </Typography>
          
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Users: {clinicInfo.usersCount || 0} • Appointments: {clinicInfo.appointmentsCount || 0}
          </Typography>
        </Paper>
      )}
    </Box>
  );
};

export default Dashboard;
