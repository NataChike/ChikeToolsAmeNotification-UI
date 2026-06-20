import "./WeatherCard.css";

type Props = {
    label: string;
    telop: string | null;
    chance_of_rain: string | null;
};

const TELOP_EMOJI: Record<string, string> = {
    "晴": "☀️",
    "曇": "☁️",
    "雨": "🌧️",
    "雪": "❄️",
};

const TIME_LABEL: Record<string, string> = {
    T00_06: "0時〜6時",
    T06_12: "6時〜12時",
    T12_18: "12時〜18時",
    T18_24: "18時〜24時",
};

function telopEmoji(telop: string): string {
    for (const [key, emoji] of Object.entries(TELOP_EMOJI)) {
        if (telop.includes(key)) return emoji;
    }
    return "🌤️";
}

function parseChanceOfRain(raw: string | null): Record<string, string> | null {
    if (!raw) return null;
    try {
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

export default function WeatherCard({ label, telop, chance_of_rain }: Props) {
    const rainData = parseChanceOfRain(chance_of_rain);

    return (
        <div className="weather-card card text-center p-3 shadow-sm">
            <div className="weather-card__label text-muted small mb-1">{label}</div>
            {telop ? (
                <>
                    <div className="weather-card__emoji fs-2">{telopEmoji(telop)}</div>
                    <div className="weather-card__telop fw-semibold">{telop}</div>
                    {rainData && (
                        <div className="weather-card__rain mt-2">
                            {Object.entries(rainData).map(([key, pct]) => (
                                <div key={key} className="weather-card__rain-row">
                                    <span className="weather-card__rain-time">
                                        {TIME_LABEL[key] ?? key}
                                    </span>
                                    <span className="weather-card__rain-pct">{pct}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </>
            ) : (
                <div className="text-muted small">データなし</div>
            )}
        </div>
    );
}