import { useState, useCallback } from "react";
import { getPrefectures, getCities } from "../api/weather-api";
import type { City } from "../api/weather-api";

export function useWeather() {
    const [prefectures, setPrefectures] = useState<string[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchPrefectures = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getPrefectures();
            setPrefectures(data);
        } catch {
            setError("都道府県の取得に失敗しました");
        } finally {
            setLoading(false);
        }
    }, []);

    const fetchCities = useCallback(async (prefecture: string) => {
        setLoading(true);
        setError(null);
        setCities([]);
        try {
            const data = await getCities(prefecture);
            setCities(data);
        } catch {
            setError("市区町村の取得に失敗しました");
        } finally {
            setLoading(false);
        }
    }, []);

    return { prefectures, cities, loading, error, fetchPrefectures, fetchCities };
}
