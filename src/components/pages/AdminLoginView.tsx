"use client";

import React, { useState, useEffect } from 'react';
import Navbar from "@/components/Navbar";
import AdminMarks from "@/components/AdminMarks";

export default function AdminLogin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      setIsLoggedIn(!!localStorage.getItem("adminToken"));
    };
    checkAuth();
    // Periodically check or listen to storage events
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  return (
    <>
      {!isLoggedIn && <Navbar />}
      <AdminMarks />
    </>
  );
}
