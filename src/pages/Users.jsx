import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Grid,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Chip
} from "@mui/material";
import { getClinicUsers, createClinicUser } from "../services/adminService";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "Patient",
    phone: "",
  });

  const roles = ["Patient", "Doctor", "Receptionist"];

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const data = await getClinicUsers();
      setUsers(data);
    } catch (err) {
      setError("Failed to fetch clinic users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg("");
    
    try {
      const dbRole = formData.role.toLowerCase();
      await createClinicUser({ ...formData, role: dbRole });
      setSuccessMsg(`User ${formData.name} added successfully!`);
      setFormData({ name: "", email: "", password: "", role: "Patient", phone: "" });
      fetchUsers(); 
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || JSON.stringify(err.response?.data) || "Failed to add user.");
      console.error("400 Error Details:", err.response?.data);
    }
  };

  return (
    <Box>
      <Typography variant="h5" color="secondary.main" sx={{ fontWeight: "bold", mb: 3 }}>
        Clinic Users
      </Typography>

      {/* Add User Section */}
      <Paper elevation={1} sx={{ p: 4, mb: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 1 }}>
          Add receptionist, doctor, or patient
        </Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
          Create a user in your clinic. They will sign in with the email and password you set (no registration).
        </Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

        <Box component="form" onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Password"
                name="password"
                type="password"
                placeholder="Min 6 characters"
                value={formData.password}
                onChange={handleInputChange}
                required
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                select
                fullWidth
                label="Role"
                name="role"
                value={formData.role}
                onChange={handleInputChange}
                size="small"
              >
                {roles.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
            <Grid item xs={12} sm={4}>
              <TextField
                fullWidth
                label="Phone (optional)"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                size="small"
              />
            </Grid>
          </Grid>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            sx={{ mt: 3, textTransform: "none", fontWeight: "bold" }}
          >
            Add user
          </Button>
        </Box>
      </Paper>

      {/* Users List Section */}
      <Paper elevation={1} sx={{ p: 4, borderRadius: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: "bold", mb: 3 }}>
          Users in this clinic
        </Typography>
        
        <TableContainer>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Email</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Role</TableCell>
                <TableCell sx={{ fontWeight: "bold" }}>Phone</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">Loading users...</TableCell>
                </TableRow>
              ) : users.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} align="center">No users found.</TableCell>
                </TableRow>
              ) : (
                users.map((user, index) => (
                  <TableRow key={user.id || index}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>
                      <Chip 
                        label={user.role || "unknown"} 
                        size="small" 
                        color={user.role === 'admin' ? "secondary" : "primary"}
                        variant="outlined" 
                        sx={{ textTransform: "capitalize" }}
                      />
                    </TableCell>
                    <TableCell>{user.phone || "—"}</TableCell>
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

export default Users;
