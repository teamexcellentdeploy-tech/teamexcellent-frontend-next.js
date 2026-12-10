import axios from "axios";
import { API_BASE_URL } from "./api";

const API_URL = `${API_BASE_URL}/careers`;

const getHeaders = () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

export interface CareerItem {
  _id: string;
  title: string;
  department?: string;
  location?: string;
  type?: string;
  experience?: string;
  salary?: string;
  description?: string;
  requirements?: string[];
  responsibilities?: string[];
  isActive: boolean;
  datePosted?: string;
  updatedAt?: string;
}

export const fetchAllCareers = async () => {
  const response = await axios.get(`${API_URL}/all/admin`, getHeaders());
  return response.data;
};

export const fetchActiveCareers = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const fetchCareerById = async (id: string) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createCareer = async (careerData: Record<string, unknown>) => {
  const response = await axios.post(API_URL, careerData, getHeaders());
  return response.data;
};

export const updateCareer = async (
  id: string,
  careerData: Record<string, unknown>
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    careerData,
    getHeaders()
  );
  return response.data;
};

export const deleteCareer = async (id: string) => {
  const response = await axios.delete(`${API_URL}/${id}`, getHeaders());
  return response.data;
};

export const toggleCareerStatus = async (id: string) => {
  const response = await axios.patch(
    `${API_URL}/${id}/status`,
    {},
    getHeaders()
  );
  return response.data;
};
