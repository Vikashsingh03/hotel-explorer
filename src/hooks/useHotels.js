import { useEffect, useState, useCallback } from "react";
import { fetchHotels } from "../api/hotelApi.js";

export function useHotels() {
  const [hotels, setHotels] = useState([]);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState(null);

  const load = useCallback(async () => {
    setStatus("loading");
    setError(null);
    try {
      const data = await fetchHotels();
      setHotels(data);
      setStatus("success");
    } catch (err) {
      setError(err.message || "Something went wrong while fetching hotels.");
      setStatus("error");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { hotels, status, error, reload: load };
}
