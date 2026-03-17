import api from "./api";

export const addPrescription = async (appointmentId, data) => {
  const response = await api.post(`/prescriptions/${appointmentId}`, data);
  return response.data;
};
