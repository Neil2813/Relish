import React, { createContext, Key, useContext, useEffect, useState } from "react";

// Define the shape of each attraction
export interface TouristAttraction {
  id: Key | null | undefined;
  image: string | undefined;
  name: string;
  description: string;
  category: string;
  distance_km: number;
}

// Define the shape of the JSON file
export interface TouristAttractionData {
  location: string;
  attractions: TouristAttraction[];
}

interface TouristAttractionContextType {
  data: TouristAttractionData | null;
  loading: boolean;
  error: string | null;
}

const TouristAttractionContext = createContext<TouristAttractionContextType | undefined>(undefined);

export function TouristAttractionProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<TouristAttractionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadAttractionData = async () => {
      try {
        const response = await fetch("/tourist_attraction.json"); // keep in /public folder
        if (!response.ok) throw new Error("Failed to load tourist attraction data");

        const json: TouristAttractionData = await response.json();
        setData(json);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load tourist attraction data");
      } finally {
        setLoading(false);
      }
    };

    loadAttractionData();
  }, []);

  return (
    <TouristAttractionContext.Provider value={{ data, loading, error }}>
      {children}
    </TouristAttractionContext.Provider>
  );
}

export function useTouristAttractions() {
  const context = useContext(TouristAttractionContext);
  if (!context) {
    throw new Error("useTouristAttractions must be used within a TouristAttractionProvider");
  }
  return context;
}
