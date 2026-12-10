import axios from "axios";
import { API_BASE_URL } from "./api";

export const submitCounselingRequest = async (data: {
  fullName: string;
  contactNumber: string;
  targetExam: string;
}) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/counseling`, data);
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const fetchCounselingRequests = async () => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.get(`${API_BASE_URL}/counseling`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const deleteCounselingRequest = async (id: string) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.delete(`${API_BASE_URL}/counseling/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const updateCounselingRequestStatus = async (
  id: string,
  updateData: { status?: string; notes?: string }
) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.patch(
      `${API_BASE_URL}/counseling/${id}`,
      updateData,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};
