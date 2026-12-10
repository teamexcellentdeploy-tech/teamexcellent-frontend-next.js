import axios from "axios";
import { API_BASE_URL } from "./api";

const API_URL = `${API_BASE_URL}/blogs`;

const getAuthToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("adminToken");
};

const createAuthConfig = () => {
  const token = getAuthToken();
  return {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  };
};

export interface BlogPost {
  _id: string;
  title: string;
  permalink: string;
  description: string;
  excerpt?: string;
  featuredImage?: string;
  categories?: string[] | string;
  published: boolean;
  datePosted: string;
  updatedAt?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  seoExtraHead?: string;
  ogTitle?: string;
  ogDescription?: string;
  tag?: string;
  authorName?: string;
}

export const fetchPublishedBlogs = async (
  page = 1,
  limit = 10,
  category = ""
) => {
  const params: Record<string, string | number> = { page, limit };
  if (category) params.category = category;
  const response = await axios.get(`${API_URL}/published`, { params });
  return response.data;
};

export const fetchBlogByPermalink = async (permalink: string) => {
  const response = await axios.get(`${API_URL}/permalink/${permalink}`);
  return response.data;
};

export const fetchAllBlogs = async (page = 1, limit = 10) => {
  const response = await axios.get(`${API_URL}/all`, {
    ...createAuthConfig(),
    params: { page, limit },
  });
  return response.data;
};

export const fetchBlogById = async (id: string) => {
  const response = await axios.get(`${API_URL}/${id}`, createAuthConfig());
  return response.data;
};

export const createBlog = async (blogData: Record<string, unknown>) => {
  const response = await axios.post(API_URL, blogData, createAuthConfig());
  return response.data;
};

export const updateBlog = async (
  id: string,
  blogData: Record<string, unknown>
) => {
  const response = await axios.put(
    `${API_URL}/${id}`,
    blogData,
    createAuthConfig()
  );
  return response.data;
};

export const deleteBlog = async (id: string) => {
  const response = await axios.delete(
    `${API_URL}/${id}`,
    createAuthConfig()
  );
  return response.data;
};

export const togglePublishStatus = async (id: string) => {
  const response = await axios.patch(
    `${API_URL}/${id}/publish`,
    {},
    createAuthConfig()
  );
  return response.data;
};
