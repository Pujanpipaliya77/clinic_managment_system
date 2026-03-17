import React from "react";
import { Box, List, ListItem, ListItemButton, ListItemText, Typography, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const role = user?.role || "";

  return (
    <Box sx={{ width: 250, borderRight: "1px solid #ddd", backgroundColor: "#fff" }}>
      <Box sx={{ p: 2, textAlign: "center" }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", color: "primary.main" }}>
          Clinic Queue
        </Typography>
        <Typography variant="caption" color="textSecondary">
          {user?.clinicName || "Clinic System"}
        </Typography>
      </Box>
      <Divider />
      <List>
        {(role === "admin" || !role) && (
          <>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/admin")}>
                <ListItemText primary="My Clinic" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/admin/users")}>
                <ListItemText primary="Users" />
              </ListItemButton>
            </ListItem>
          </>
        )}
        
        {role === "patient" && (
          <>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/patient")}>
                <ListItemText primary="Dashboard" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/patient/book")}>
                <ListItemText primary="Book Appointment" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/patient/appointments")}>
                <ListItemText primary="My Appointments" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/patient/prescriptions")}>
                <ListItemText primary="My Prescriptions" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton onClick={() => navigate("/patient/reports")}>
                <ListItemText primary="My Reports" />
              </ListItemButton>
            </ListItem>
          </>
        )}

        {role === "receptionist" && (
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/receptionist")}>
              <ListItemText primary="Queue (manage)" />
            </ListItemButton>
          </ListItem>
        )}

        {role === "doctor" && (
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/doctor")}>
              <ListItemText primary="Today's Queue" />
            </ListItemButton>
          </ListItem>
        )}

        {role !== "admin" && role !== "patient" && role !== "receptionist" && role !== "doctor" && (
          <ListItem disablePadding>
            <ListItemButton onClick={() => navigate("/doctor")}>
              <ListItemText primary="Today's Queue" />
            </ListItemButton>
          </ListItem>
        )}
      </List>
    </Box>
  );
};

export default Sidebar;
