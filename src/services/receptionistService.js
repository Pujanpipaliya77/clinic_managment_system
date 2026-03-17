import api from "./api";

export const getQueue = async (date) => {
  const response = await api.get(`/queue?date=${date}`);
  return response.data;
};

export const updateQueueStatus = async (queueId, status) => {
  const response = await api.patch(`/queue/${queueId}`, { status });
  return response.data;
};
