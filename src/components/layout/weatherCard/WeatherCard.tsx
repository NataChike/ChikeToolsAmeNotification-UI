import "./WeatherCard.css";

type Props = {
    label: string;
    telop: string | null;
    chanceOfRain: Record<string, string> | null;
};

const RAIN_EMOJI: Record<string, string> = {
    "晴れ": "☀️",
    "曇り": "☁️",
    "雨": "🌧️",
    "雪": "❄️",
    "晴れ時々曇り": "⛅",
    "曇り時々雨": "🌦️",
};

function telopEmoji(telop: string): string {
    for (const key of Object.keys(RAIN_EMOJI)) {
        if (telop.includes(key)) return RAIN_EMOJI[key];
    }
    return "🌤️";
}

export default function WeatherCard({ label, telop, chanceOfRain }: Props) {
    return (
        <div className="weather-card card text-center p-3 shadow-sm">
            <div className="weather-card__label text-muted small mb-1">{label}</div>
            {telop ? (
                <>
                    <div className="weather-card__emoji fs-2">{telopEmoji(telop)}</div>
                    <div className="weather-card__telop fw-semibold">{telop}</div>
                    {chanceOfRain && (
                        <div className="weather-card__rain mt-2">
                            {Object.entries(chanceOfRain).map(([time, pct]) => (
                                <span key={time} className="badge bg-info text-dark me-1">
                                    {time}: {pct}
                                </span>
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
