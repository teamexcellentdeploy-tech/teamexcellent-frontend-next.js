import axios from "axios";
import { API_BASE_URL } from "./api";

const tematLandingPage = "Registered through TE-MAT Scholarship Landing Page";

const requestLeads = async <T>(temat: boolean, request: (path: string) => Promise<T>) => {
  if (temat) {
    try {
      return await request("/temat-registrations");
    } catch (error) {
      if (!axios.isAxiosError(error)) throw error;
      const { status, data } = error.response ?? {};
      if (status !== 405 && (status !== 404 || data?.message === "Enrollment not found")) {
        throw error;
      }
    }
  }
  return request("/enrollments");
};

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

export const submitTematRegistration = (data: { currentClass: string } & Record<string, unknown>) =>
  submitEnrollment({
    ...data,
    course: `TE-MAT (${data.currentClass})`,
    query: tematLandingPage,
  });

export const fetchEnrollments = async (temat = false) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const { data } = await requestLeads(temat, path => axios.get(`${API_BASE_URL}${path}`, {
      headers: { Authorization: `Bearer ${token}` },
    }));
    return {
      ...data,
      enrollments: data.enrollments.filter((lead: { query?: string }) => (lead.query === tematLandingPage) === temat),
    };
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

export const deleteEnrollment = async (id: string, temat = false) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await requestLeads(temat, path => axios.delete(`${API_BASE_URL}${path}/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    }));
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};

export const updateEnrollmentStatus = async (id: string, status: string, temat = false) => {
  try {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
    const response = await requestLeads(temat, path => axios.patch(
      `${API_BASE_URL}${path}/${id}/status`,
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    ));
    return response.data;
  } catch (error: unknown) {
    const err = error as { response?: { data?: unknown }; message?: string };
    throw err.response?.data || err.message;
  }
};
