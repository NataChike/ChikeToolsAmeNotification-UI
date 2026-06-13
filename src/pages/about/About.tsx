import "./About.css";

export default function About() {
    return (
        <div className="about py-4">
            <h2 className="mb-3">このサービスについて</h2>
            <div className="card p-4 shadow-sm">
                <p>
                    <strong>ちけの雨通知</strong>は、設定した地域の天気予報を毎日確認し、
                    雨が予報されている場合にLINEへ通知をお届けするサービスです。
                </p>
                <ul className="mb-0">
                    <li>当日・前日を選んで通知タイミングを設定できます</li>
                    <li>通知時刻を自由に設定できます</li>
                    <li>LINEと連携することで通知を受け取れます</li>
                </ul>
            </div>
        </div>
    );
}
