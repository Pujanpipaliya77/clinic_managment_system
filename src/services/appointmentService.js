import api from "../utils/axios";

export const bookAppointment = async (appointmentDate, timeSlot) => {
  const response = await api.post("/appointments", { appointmentDate, timeSlot });
  return response.data;
};

export const getMyAppointments = async () => {
  const response = await api.get("/appointments/my");
  return response.data;
};

export const getAppointmentDetails = async (id) => {
  const response = await api.get(`/appointments/${id}`);
  return response.data;
};

export const getMyPrescriptions = async () => {
  const response = await api.get("/prescriptions/my");
  return response.data;
};

export const getMyReports = async () => {
  const response = await api.get("/reports/my");
  return response.data;
};
