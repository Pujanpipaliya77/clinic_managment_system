import api from "../utils/axios";

export const loginService = async (data) => {
  try {
    const response = await api.post("/auth/login", data);
    return response;
  } catch (error) {
    return {
      error: true,
      message: error.response?.data?.message || "Login failed"
    };
  }
};