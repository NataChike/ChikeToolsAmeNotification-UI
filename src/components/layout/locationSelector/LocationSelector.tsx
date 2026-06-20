import { useEffect } from "react";
import Select from "react-select";
import "./LocationSelector.css";
import { useWeather } from "../../../hooks/useWeather";
import type { City } from "../../../api/weather-api";

type Props = {
    selectedPrefecture: string;
    selectedCityCode: string | null;
    onPrefectureChange: (prefecture: string) => void;
    onCityChange: (city: City) => void;
};

type Option = {
    value: string;
    label: string;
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

    const prefectureOptions: Option[] = prefectures.map((pref) => ({
        value: pref,
        label: pref,
    }));

    const cityOptions: Option[] = cities.map((city) => ({
        value: String(city.city_code),
        label: city.city,
    }));

    const selectedPrefectureOption =
        prefectureOptions.find(
            (option) => option.value === selectedPrefecture
        ) ?? null;

    const selectedCityOption =
        cityOptions.find(
            (option) => option.value === String(selectedCityCode)
        ) ?? null;

    return (
        <div className="location-selector">
            <div className="mb-2">
                <label className="form-label fw-semibold">都道府県</label>
                    <Select<Option>
                        options={prefectureOptions}
                        value={selectedPrefectureOption}
                        onChange={(option) => {
                            if (!option) return;

                            onPrefectureChange(option.value);
                        }}
                        placeholder="都道府県を選択"
                        isLoading={loading}
                        isClearable
                        isSearchable
                        noOptionsMessage={() => "候補がありません"}
                    />
            </div>

            <div className="mb-2">
                <label className="form-label fw-semibold">市区町村</label>
                    <Select<Option>
                        options={cityOptions}
                        value={selectedCityOption}
                        onChange={(option) => {
                            if (!option) return;
                            const city = cities.find(
                                (c) =>
                                    String(c.city_code) === option.value
                            );
                            if (city) {
                                onCityChange(city);
                            }
                        }}
                        placeholder="市区町村を選択"
                        isDisabled={!selectedPrefecture || loading}
                        isLoading={loading}
                        isClearable
                        isSearchable
                        noOptionsMessage={() => "候補がありません"}
                    />
            </div>
        </div>
    );
}