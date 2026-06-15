import { useEffect, useState } from "react";
import "./LocationSelector.css";
import { useWeather } from "../../../hooks/useWeather";
import type { City } from "../../../api/weather-api";

type Props = {
    selectedPrefecture: string;
    selectedCityCode: string | null;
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
    const [prefInput, setPrefInput] = useState("");
    const [cityInput, setCityInput] = useState("");

    useEffect(() => {
        fetchPrefectures();
    }, [fetchPrefectures]);

    useEffect(() => {
        if (selectedPrefecture) fetchCities(selectedPrefecture);
    }, [selectedPrefecture, fetchCities]);

    // 親からの初期値を入力欄に反映
    useEffect(() => {
        setPrefInput(selectedPrefecture);
    }, [selectedPrefecture]);

    useEffect(() => {
        if (!selectedCityCode) return;
        const city = cities.find((c) => String(c.city_code) === String(selectedCityCode));
        if (city) setCityInput(city.city);
    }, [selectedCityCode, cities]);

    const handlePrefChange = (value: string) => {
        setPrefInput(value);
        // datalistの選択肢と一致したら確定
        if (prefectures.includes(value)) {
            onPrefectureChange(value);
            setCityInput("");
        }
    };

    const handleCityChange = (value: string) => {
        setCityInput(value);
        const city = cities.find((c) => c.city === value);
        if (city) onCityChange(city);
    };

    return (
        <div className="location-selector">
            <div className="mb-2">
                <label className="form-label fw-semibold">都道府県</label>
                <input
                    className="form-control"
                    list="prefecture-list"
                    value={prefInput}
                    onChange={(e) => handlePrefChange(e.target.value)}
                    placeholder="都道府県を入力または選択"
                    disabled={loading}
                />
                <datalist id="prefecture-list">
                    {prefectures.map((pref) => (
                        <option key={pref} value={pref} />
                    ))}
                </datalist>
            </div>

            <div className="mb-2">
                <label className="form-label fw-semibold">市区町村</label>
                <input
                    className="form-control"
                    list="city-list"
                    value={cityInput}
                    onChange={(e) => handleCityChange(e.target.value)}
                    placeholder="市区町村を入力または選択"
                    disabled={!selectedPrefecture || loading}
                />
                <datalist id="city-list">
                    {cities.map((city) => (
                        <option key={city.city_code} value={city.city} />
                    ))}
                </datalist>
            </div>
        </div>
    );
}