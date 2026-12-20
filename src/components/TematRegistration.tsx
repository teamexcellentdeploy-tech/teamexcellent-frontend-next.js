"use client";

import { createContext, lazy, Suspense, useContext, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

const TematEnrollmentForm = lazy(() => import("./TematEnrollmentForm"));
const OpenTematRegistration = createContext<() => void>(() => {});
const sessionKey = "te-mat-registration-shown";

export function useOpenTematRegistration() {
  return useContext(OpenTematRegistration);
}

export default function TematRegistration({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const canShowPopup = pathname && !/^\/(?:admin(?:\/|$|-login\/?$)|te-mat(?:\/|$))/.test(pathname);
  const [isOpen, setIsOpen] = useState(false);
  const shown = useRef(false);

  function openRegistration() {
    shown.current = true;
    try {
      sessionStorage.setItem(sessionKey, "1");
    } catch {
      // The ref still tracks this visit when storage is unavailable.
    }
    setIsOpen(true);
  }

  useEffect(() => {
    if (!canShowPopup || shown.current) return;

    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The form can still open when storage is unavailable.
    }

    const timer = window.setTimeout(() => {
      if (!shown.current) openRegistration();
    }, 800);
    return () => window.clearTimeout(timer);
  }, [canShowPopup]);

  return (
    <OpenTematRegistration.Provider value={openRegistration}>
      {children}
      {canShowPopup && isOpen && (
        <Suspense fallback={null}>
          <TematEnrollmentForm onClose={() => setIsOpen(false)} />
        </Suspense>
      )}
    </OpenTematRegistration.Provider>
  );
}
