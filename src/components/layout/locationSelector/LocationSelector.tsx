import { useEffect } from "react";
import "./LocationSelector.css";
import { useWeather } from "../../../hooks/useWeather";
import type { City } from "../../../api/weather-api";

type Props = {
    selectedPrefecture: string;
    selectedCityCode: number | null;
    onPrefectureChange: (prefecture: string) => void;
    onCityChange: (city: City) => void;
};

export default function LocationSelector({
    selectedPrefecture,
    selectedCityCode,
    onPrefectureChange,
    onCityChange,
}: Props) {
    const { prefectures, cities, loading, fetchPrefectures, fetchCities } = useWeather();

    useEffect(() => {
        fetchPrefectures();
    }, [fetchPrefectures]);

    useEffect(() => {
        if (selectedPrefecture) fetchCities(selectedPrefecture);
    }, [selectedPrefecture, fetchCities]);

    return (
        <div className="location-selector">
            <div className="mb-2">
                <label className="form-label fw-semibold">都道府県</label>
                <select
                    className="form-select"
                    value={selectedPrefecture}
                    onChange={(e) => onPrefectureChange(e.target.value)}
                    disabled={loading}
                >
                    <option value="">選択してください</option>
                    {prefectures.map((pref) => (
                        <option key={pref} value={pref}>{pref}</option>
                    ))}
                </select>
            </div>

            <div className="mb-2">
                <label className="form-label fw-semibold">市区町村</label>
                <select
                    className="form-select"
                    value={selectedCityCode ?? ""}
                    onChange={(e) => {
                        const city = cities.find((c) => c.city_code === Number(e.target.value));
                        if (city) onCityChange(city);
                    }}
                    disabled={!selectedPrefecture || loading}
                >
                    <option value="">選択してください</option>
                    {cities.map((city) => (
                        <option key={city.city_code} value={city.city_code}>
                            {city.city}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}
