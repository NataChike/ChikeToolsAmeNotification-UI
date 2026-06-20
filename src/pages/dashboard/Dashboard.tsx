import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import WeatherCard from "../../components/layout/weatherCard/WeatherCard";
import { supabase } from "../../lib/supabase";
import { getNotificationSetting } from "../../api/notification-setting-api";
import { getWeather, type Weather } from "../../api/weather-api";

// LINE公式アカウントの情報
// const LINE_FRIEND_URL = import.meta.env.LINE_FRIEND_URL;
// const LINE_QR_URL = import.meta.env.LINE_QR_URL;
const LINE_FRIEND_URL = "https://lin.ee/PL4YAQY";
const LINE_QR_URL = "https://qr-official.line.me/gs/M_158ysaur_GW.png?oat_content=qr";
export default function Dashboard() {
    const navigate = useNavigate();
    const [weather, setWeather] = useState<Weather | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showQr, setShowQr] = useState(false);

    useEffect(() => {
        const load = async () => {
            setLoading(true);
            try {
                const { data: { session } } = await supabase.auth.getSession();
                const token = session?.access_token;
                if (!token) { setLoading(false); return; }

                const setting = await getNotificationSetting(token).catch(() => null);
                if (!setting?.city_code) { setLoading(false); return; }

                const weatherRow = await getWeather(setting.city_code);
                if (weatherRow) setWeather(weatherRow);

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
            <div className="d-flex align-items-center justify-content-between mb-1">
                <h2 className="mb-0">ダッシュボード</h2>
                <button
                    className="btn dashboard-setting-btn"
                    onClick={() => navigate("/setting")}
                >
                    <i className="bi bi-gear-fill me-1" />
                    通知設定
                </button>
            </div>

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
                <>
                    <p className="text-muted mb-4">📍 {weather?.prefecture} {weather?.city}の天気</p>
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
                </>
            )}

            {/* LINE友達追加 */}
            <div className="dashboard-line card p-3 mt-4 shadow-sm">
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                    <div>
                        <div className="dashboard-line__title">
                            💬 LINE友達追加
                        </div>
                        <div className="dashboard-line__desc text-muted">
                            友達を削除してしまった方はこちらから再登録できます
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                        <a
                            href={LINE_FRIEND_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn dashboard-line__btn"
                        >
                            <i className="bi bi-person-plus-fill me-1" />
                            友達追加
                        </a>
                        <button
                            className="btn dashboard-line__qr-btn"
                            onClick={() => setShowQr(!showQr)}
                        >
                            <i className="bi bi-qr-code me-1" />
                            QRコード
                        </button>
                    </div>
                </div>
                {showQr && (
                    <div className="dashboard-line__qr mt-3 text-center">
                        <img
                            src={LINE_QR_URL}
                            alt="LINE友達追加QRコード"
                            className="dashboard-line__qr-img"
                        />
                        <p className="text-muted small mt-1">カメラで読み取って友達追加できます</p>
                    </div>
                )}
            </div>
        </div>
    );
}