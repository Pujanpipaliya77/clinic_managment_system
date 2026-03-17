import api from "../utils/axios";

export const getClinicInfo = async () => {
  const response = await api.get("/admin/clinic");
  return response.data;
};

export const getClinicUsers = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

export const createClinicUser = async (userData) => {
  const response = await api.post("/admin/users", userData);
  return response.data;
};
