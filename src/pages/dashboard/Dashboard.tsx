import { useEffect, useState } from "react";
import "./Dashboard.css";
import WeatherCard from "../../components/layout/weatherCard/WeatherCard";
import { supabase } from "../../lib/supabase";
import { getNotificationSetting } from "../../api/notification-setting-api";
import { getCities, getWeather, type Weather } from "../../api/weather-api";

// type WeatherData = {
//     today_telop: string | null;
//     today_chance_of_rain: Record<string, string> | null;
//     tomorrow_telop: string | null;
//     tomorrow_chance_of_rain: Record<string, string> | null;
//     day_after_tomorrow_telop: string | null;
//     day_after_tomorrow_chance_of_rain: Record<string, string> | null;
// };

export default function Dashboard() {
    const [cityName, setCityName] = useState<string | null>(null);
    const [weather, setWeather] = useState<Weather | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const { data: { session } } = await supabase.auth.getSession();
                const token = session?.access_token;
                if (!token) { setLoading(false); return; }

                const setting = await getNotificationSetting(token).catch(() => null);
                if (!setting?.city_code) { setLoading(false); return; }
                console.log("setting",setting);
                console.log("city_code", setting.city_code)
                console.log("city_code", String(setting.city_code))

                // 都市名を取得（prefecture情報がないので city_code からキャッシュを引く）
                // const { data: weatherRow } = await supabase
                //     .from("weather_cache")
                //     .select("*")
                //     .maybeSingle();
                // console.log("weatherRow",weatherRow);
                const weatherRow = await getWeather(setting.city_code);
                console.log(weatherRow);
                if (weatherRow) setWeather(weatherRow);

                // 都市名を特定（全都市リストから逆引き）
                const allPrefRes = await fetch(
                    `${import.meta.env.VITE_API_BASE_URL}/api/ame-notification/place/prefectures`
                );
                if (allPrefRes.ok) {
                    const prefs: string[] = await allPrefRes.json();
                    for (const pref of prefs) {
                        const cities = await getCities(pref);
                        const found = cities.find((c) => c.city_code === setting.city_code);
                        if (found) { setCityName(found.city); break; }
                    }
                }
            } catch {
                setError("天気情報の取得に失敗しました");
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    return (
        <div className="dashboard py-4">
            <h2 className="mb-1">ダッシュボード</h2>
            {cityName && <p className="text-muted mb-4">📍 {cityName}の天気</p>}

            {loading && (
                <div className="text-center py-5">
                    <span className="spinner-border text-primary" />
                </div>
            )}

            {error && <div className="alert alert-danger">{error}</div>}

            {!loading && !weather && !error && (
                <div className="alert alert-info">
                    通知設定から地域を設定すると、ここに天気が表示されます。
                </div>
            )}

            {weather && (
                <div className="row g-3">
                    <div className="col-12 col-md-4">
                        <WeatherCard
                            label="今日"
                            telop={weather.today_telop}
                            chance_of_rain={weather.today_chance_of_rain}
                        />
                    </div>
                    <div className="col-12 col-md-4">
                        <WeatherCard
                            label="明日"
                            telop={weather.tomorrow_telop}
                            chance_of_rain={weather.tomorrow_chance_of_rain}
                        />
                    </div>
                    <div className="col-12 col-md-4">
                        <WeatherCard
                            label="明後日"
                            telop={weather.day_after_tomorrow_telop}
                            chance_of_rain={weather.day_after_tomorrow_chance_of_rain}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
