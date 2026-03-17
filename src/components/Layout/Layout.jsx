import React from "react";
import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = () => {
  return (
    <Box sx={{ display: "flex", height: "100vh" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1, display: "flex", flexDirection: "column" }}>
        <Header />
        <Box sx={{ p: 3, overflow: "auto", flexGrow: 1, backgroundColor: "#f5f5f5" }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default Layout;
