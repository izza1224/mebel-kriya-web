"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { SiteInformation } from "@/types/firebase";
import { getSiteInfoRealtime } from "@/services/firebase/site-info";

interface SiteInfoContextType {
  siteInfo: SiteInformation | null;
  loading: boolean;
  error: Error | null;
}

const SiteInfoContext = createContext<SiteInfoContextType>({
  siteInfo: null,
  loading: true,
  error: null,
});

export const useSiteInfo = () => useContext(SiteInfoContext);

export const SiteInfoProvider = ({ children }: { children: React.ReactNode }) => {
  const [siteInfo, setSiteInfo] = useState<SiteInformation | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const unsubscribe = getSiteInfoRealtime(
      (data) => {
        setSiteInfo(data);
        setLoading(false);
      },
      (err) => {
        console.error("SiteInfoProvider error:", err);
        setError(err);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  return (
    <SiteInfoContext.Provider value={{ siteInfo, loading, error }}>
      {children}
    </SiteInfoContext.Provider>
  );
};
