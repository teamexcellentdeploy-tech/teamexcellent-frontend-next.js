import { API_BASE_URL } from "./api";

export interface ReviewItem {
  _id: string;
  name: string;
  course?: string;
  rating: number;
  review: string;
  isApproved?: boolean;
  createdAt: string;
}

export const fetchApprovedReviews = async () => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    next: { revalidate: 300 },
  });
  return response.json();
};

export const fetchAllReviewsAdmin = async () => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
  const response = await fetch(`${API_BASE_URL}/reviews/admin`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.json();
};

export const submitReview = async (reviewData: Record<string, unknown>) => {
  const response = await fetch(`${API_BASE_URL}/reviews`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reviewData),
  });
  return response.json();
};

export const toggleReviewApproval = async (id: string) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
  const response = await fetch(
    `${API_BASE_URL}/reviews/${id}/toggle-approval`,
    {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.json();
};

export const deleteReview = async (id: string) => {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("adminToken") : null;
  const response = await fetch(`${API_BASE_URL}/reviews/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.json();
};
