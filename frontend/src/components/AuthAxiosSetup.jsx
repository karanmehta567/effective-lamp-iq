import { useAuth } from "@clerk/react";
import { useEffect } from "react";
import { setAxiosAuthTokenGetter } from "../lib/axios-client.js";

/** Attaches Clerk session JWT to every API request (required when frontend and API are on different origins). */
export default function AuthAxiosSetup({ children }) {
  const { getToken, isLoaded } = useAuth();

  useEffect(() => {
    if (!isLoaded) return;
    setAxiosAuthTokenGetter(() => getToken());
    return () => setAxiosAuthTokenGetter(null);
  }, [getToken, isLoaded]);

  return children;
}
