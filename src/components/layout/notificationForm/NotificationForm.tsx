import { useState, useEffect } from "react";
import "./NotificationForm.css";
import LocationSelector from "../locationSelector/LocationSelector";
import { getNotificationSetting, saveNotificationSetting } from "../../../api/notification-setting-api";
import { getLineLoginUrl } from "../../../api/notification-api";
import type { City } from "../../../api/weather-api";

type Props = {
    token: string;
};

export default function NotificationForm({ token }: Props) {
    const [prefecture, setPrefecture] = useState("");
    const [cityCode, setCityCode] = useState<string | null>(null);
    const [notifyDay, setNotifyDay] = useState<number>(0);
    const [notifyTime, setNotifyTime] = useState("07:00");
    const [ameEnabled, setAmeEnabled] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

    useEffect(() => {
        getNotificationSetting(token)
            .then((data) => {
                if (data.city_code) setCityCode(String(data.city_code));
                if (data.notify_day !== null) setNotifyDay(data.notify_day ?? 0);
                if (data.notify_time) setNotifyTime(data.notify_time.slice(0, 5));
                setAmeEnabled(data.ame_notification_enable);
            })
            .catch(() => {/* 未設定の場合は無視 */});
    }, [token]);

    const handleSave = async () => {
        if (!cityCode) {
            setMessage({ type: "error", text: "市区町村を選択してください" });
            return;
        }
        setSaving(true);
        setMessage(null);
        try {
            await saveNotificationSetting(token, {
                city_code: cityCode,
                notify_day: notifyDay,
                notify_time: notifyTime,
                pickup_notification_enable: true,
                ame_notification_enable: ameEnabled,
            });
            setMessage({ type: "success", text: "設定を保存しました" });
        } catch {
            setMessage({ type: "error", text: "保存に失敗しました" });
        } finally {
            setSaving(false);
        }
    };

    const handleLineConnect = async () => {
        try {
            const { url } = await getLineLoginUrl(token);
            window.location.href = url;
        } catch {
            setMessage({ type: "error", text: "LINE連携URLの取得に失敗しました" });
        }
    };

    return (
        <div className="notification-form card p-4 shadow-sm">
            <h5 className="mb-4">☔ 雨通知設定</h5>

            <LocationSelector
                selectedPrefecture={prefecture}
                selectedCityCode={cityCode}
                onPrefectureChange={setPrefecture}
                onCityChange={(city: City) => setCityCode(String(city.city_code))}
            />

            <div className="mb-3">
                <label className="form-label fw-semibold">通知タイミング</label>
                    <div className="form-check form-check-inline form-control">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="notifyDay"
                            id="notifyDay0"
                            value="0"
                            checked={notifyDay === 0}
                            onChange={() => setNotifyDay(0)}
                        />
                        <label className="form-check-label" htmlFor="notifyDay0">
                            当日
                        </label>
                    </div>

                    <div className="form-check form-check-inline form-control">
                        <input
                            className="form-check-input"
                            type="radio"
                            name="notifyDay"
                            id="notifyDay1"
                            value="1"
                            checked={notifyDay === 1}
                            onChange={() => setNotifyDay(1)}
                        />
                        <label className="form-check-label" htmlFor="notifyDay1">
                            前日
                        </label>
                    </div>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">通知時刻</label>
                <input
                    type="time"
                    className="form-control"
                    value={notifyTime}
                    onChange={(e) => setNotifyTime(e.target.value)}
                />
            </div>

            <div className="mb-4 form-check">
                <input
                    type="checkbox"
                    className="form-check-input"
                    id="ameEnabled"
                    checked={ameEnabled}
                    onChange={(e) => setAmeEnabled(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="ameEnabled">
                    雨通知を有効にする
                </label>
            </div>

            {message && (
                <div className={`alert alert-${message.type === "success" ? "success" : "danger"} py-2`}>
                    {message.text}
                </div>
            )}

            <button className="btn btn-primary w-100 mb-3" onClick={handleSave} disabled={saving}>
                {saving ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                設定を保存する
            </button>

            <button className="btn btn-success w-100" onClick={handleLineConnect}>
                <i className="bi bi-chat-dots-fill me-2" />
                LINEと連携する
            </button>
        </div>
    );
}