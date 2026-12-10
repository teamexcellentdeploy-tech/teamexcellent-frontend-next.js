import axios from "axios";
import { API_BASE_URL } from "./api";

export const submitEnrollment = async (
  enrollmentData: Record<string, unknown>
) => {
  try {
    const response = await axios.post(
      `${API_BASE_URL}/enrollments`,
      enrollmentData
    );
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const fetchEnrollments = async () => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.get(`${API_BASE_URL}/enrollments`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: unknown) {
    const err = error as {
      response?: { status?: number; data?: unknown };
      message?: string;
    };
    if (typeof window !== "undefined" && err.response?.status === 401) {
      localStorage.removeItem("adminToken");
      window.dispatchEvent(new Event("forceLogout"));
    }
    throw err.response?.data || err.message;
  }
};

export const deleteEnrollment = async (id: string) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.delete(`${API_BASE_URL}/enrollments/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const updateEnrollmentStatus = async (id: string, status: string) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await axios.patch(
      `${API_BASE_URL}/enrollments/${id}/status`,
      { status },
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
