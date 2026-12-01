import React, { createContext, useState, useEffect, useCallback } from "react";
import api from "../services/api";

const GeneralContext = createContext({
  openBuyWindow: (uid, mode) => {},
  closeBuyWindow: () => {},
  isBuyWindowOpen: false,
  selectedStockUID: "",
  orderMode: "BUY",
  setOrderMode: () => {},
  user: null,
  authLoading: true,
  isAuthenticated: false,
  logout: () => {},
  portfolioVersion: 0,
  refreshPortfolio: () => {},
});

export const GeneralContextProvider = (props) => {
  const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
  const [selectedStockUID, setSelectedStockUID] = useState("");
  const [orderMode, setOrderMode] = useState("BUY");
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [portfolioVersion, setPortfolioVersion] = useState(0);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");

    if (tokenFromUrl) {
      localStorage.setItem("authToken", tokenFromUrl);
      // Remove sensitive token from URL bar/history
      window.history.replaceState({}, "", window.location.pathname);
    }

    const token = tokenFromUrl || localStorage.getItem("authToken");
    if (!token) {
      setAuthLoading(false);
      return;
    }

    api
      .get("/me")
      .then((res) => {
        setUser(res.data?.user || null);
      })
      .catch(() => {
        localStorage.removeItem("authToken");
        setUser(null);
      })
      .finally(() => {
        setAuthLoading(false);
      });
  }, []);

  const handleOpenBuyWindow = (uid, mode = "BUY") => {
    setIsBuyWindowOpen(true);
    setSelectedStockUID(uid);
    setOrderMode(mode);
  };

  const handleCloseBuyWindow = () => {
    setIsBuyWindowOpen(false);
    setSelectedStockUID("");
  };

  const refreshPortfolio = useCallback(() => {
    setPortfolioVersion((v) => v + 1);
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post("/logout");
    } catch {
      // Ignore network errors during logout cleanup
    }
    localStorage.removeItem("authToken");
    setUser(null);
  }, []);

  return (
    <GeneralContext.Provider
      value={{
        openBuyWindow: handleOpenBuyWindow,
        closeBuyWindow: handleCloseBuyWindow,
        isBuyWindowOpen,
        selectedStockUID,
        orderMode,
        setOrderMode,
        user,
        authLoading,
        isAuthenticated: Boolean(user),
        logout,
        portfolioVersion,
        refreshPortfolio,
      }}
    >
      {props.children}
    </GeneralContext.Provider>
  );
};

export default GeneralContext;
