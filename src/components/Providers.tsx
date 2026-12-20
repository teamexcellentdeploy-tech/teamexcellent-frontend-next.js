"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import WhatsAppButton from "./WhatsAppButton";
import TematRegistration from "./TematRegistration";
import { trackMetaPageView } from "@/lib/metaPixel";

export default function Providers({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname) trackMetaPageView();
  }, [pathname]);


  useEffect(() => {
    const handleLogout = () => {
      toast.error("Session expired. Please login again.");
      router.push("/admin-login");
    };

    window.addEventListener("forceLogout", handleLogout);
    return () => window.removeEventListener("forceLogout", handleLogout);
  }, [router]);

  return (
    <>
      <TematRegistration>{children}</TematRegistration>
      <WhatsAppButton />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#fff",
            color: "#333",
            boxShadow:
              "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
            borderRadius: "10px",
            padding: "16px",
            fontSize: "14px",
            fontWeight: "500",
          },
          success: {
            iconTheme: {
              primary: "#9333EA",
              secondary: "#fff",
            },
            style: {
              border: "1px solid #E9D5FF",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#fff",
            },
            style: {
              border: "1px solid #FECACA",
            },
          },
        }}
      />
    </>
  );
}
