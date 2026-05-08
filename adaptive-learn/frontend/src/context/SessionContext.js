import React, { createContext, useContext, useState, useCallback } from "react";
import axios from "axios";

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);

  const createSession = useCallback(async (name, topic) => {
    setLoading(true);
    try {
      const { data } = await axios.post("/api/session/create", { name, topic });
      setSession(data.session);
      localStorage.setItem("sessionId", data.sessionId);
      return data.sessionId;
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshSession = useCallback(async (sessionId) => {
    try {
      const { data } = await axios.get(`/api/session/${sessionId}/stats`);
      setSession(data);
    } catch (e) {
      console.error("Failed to refresh session", e);
    }
  }, []);

  const updateProgress = useCallback(async (sessionId, update) => {
    try {
      const { data } = await axios.patch(`/api/session/${sessionId}/progress`, update);
      setSession(data.session);
      return data;
    } catch (e) {
      console.error("Failed to update progress", e);
    }
  }, []);

  return (
    <SessionContext.Provider value={{ session, setSession, loading, createSession, refreshSession, updateProgress }}>
      {children}
    </SessionContext.Provider>
  );
}

export const useSession = () => useContext(SessionContext);
