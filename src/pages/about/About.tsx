import "./About.css";

export default function About() {
    return (
        <div className="about py-4">

            {/* ヒーロー */}
            <section className="about-hero card p-4 mb-4 shadow-sm">
                <div className="about-hero__icon mb-2">☔</div>
                <h2 className="about-hero__title">アメノン（AmeNotification）</h2>
                <p className="about-hero__sub text-muted">
                    雨の日を見逃さない。LINEに届く天気通知サービス。
                </p>
                <a
                    href={`https://chiketools.com/login?redirect=${encodeURIComponent("https://chiketools.com/ame-notification")}`}
                    className="btn about-login-btn mt-3"
                >
                    ログインして始める
                </a>
            </section>

            {/* ターゲット */}
            <section className="mb-4">
                <h3 className="about-section-title">こんな人におすすめ</h3>
                <div className="row g-3">
                    {[
                        { icon: "📵", text: "天気情報を自分から確認しない" },
                        { icon: "🔔", text: "天気アプリの通知を見逃してしまう" },
                        { icon: "💬", text: "LINEのメッセージはちゃんと確認する" },
                    ].map(({ icon, text }) => (
                        <div className="col-12 col-md-4" key={text}>
                            <div className="about-target-card card p-3 text-center shadow-sm h-100">
                                <div className="about-target-card__icon">{icon}</div>
                                <p className="mb-0 mt-2">{text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* サービス説明 */}
            <section className="mb-4">
                <h3 className="about-section-title">サービスについて</h3>
                <div className="card p-4 shadow-sm">
                    <p>
                        <strong>ちけの雨通知</strong>は、設定した地域の天気予報を毎日確認し、
                        雨が予報されている場合に<strong>LINE</strong>へ通知をお届けするサービスです。
                    </p>
                    <ul className="mb-0">
                        <li>当日・前日を選んで通知タイミングを設定できます</li>
                        <li>通知時刻を自由に設定できます</li>
                        <li>LINEと連携するだけですぐに使えます</li>
                    </ul>
                </div>
            </section>

            {/* 画面イメージ */}
            <section className="mb-4">
                <h3 className="about-section-title">画面イメージ</h3>
                <div className="row g-3">
                    <div className="col-12 col-md-6">
                        <div className="about-mockup card shadow-sm">
                            <div className="about-mockup__label">ダッシュボード画面</div>
                            <div className="about-mockup__screen">
                                <div className="about-mockup__header">☀️ 今日の天気</div>
                                <div className="about-mockup__row">
                                    {[
                                        { label: "今日", icon: "🌧️", telop: "雨" },
                                        { label: "明日", icon: "⛅", telop: "曇り" },
                                        { label: "明後日", icon: "☀️", telop: "晴れ" },
                                    ].map(({ label, icon, telop }) => (
                                        <div className="about-mockup__card" key={label}>
                                            <div className="about-mockup__card-label">{label}</div>
                                            <div className="about-mockup__card-icon">{icon}</div>
                                            <div className="about-mockup__card-telop">{telop}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-6">
                        <div className="about-mockup card shadow-sm">
                            <div className="about-mockup__label">LINE通知イメージ</div>
                            <div className="about-mockup__screen about-mockup__screen--line">
                                <div className="about-mockup__line-header">
                                    <span className="about-mockup__line-icon">🤖</span>
                                    <span>ちけの雨通知Bot</span>
                                </div>
                                <div className="about-mockup__bubble">
                                    ☔ 雨予報です！<br />
                                    今日は傘を忘れずに！<br />
                                    <span className="about-mockup__bubble-time">T06:00〜T12:00: 60%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 使い方 */}
            <section className="mb-4">
                <h3 className="about-section-title">使い方</h3>
                <div className="row g-3">
                    {[
                        { step: "1", icon: "🔗", title: "LINEと紐づけ", desc: "設定ページからLINEアカウントと連携します。" },
                        { step: "2", icon: "⚙️", title: "通知設定", desc: "地域・通知タイミング・通知時刻を設定します。" },
                        { step: "3", icon: "💬", title: "LINEに通知が届く", desc: "雨予報の日に、設定した時刻にLINEへ通知が届きます。" },
                    ].map(({ step, icon, title, desc }) => (
                        <div className="col-12 col-md-4" key={step}>
                            <div className="about-step card p-3 shadow-sm h-100">
                                <div className="about-step__num">STEP {step}</div>
                                <div className="about-step__icon">{icon}</div>
                                <div className="about-step__title">{title}</div>
                                <p className="about-step__desc mb-0">{desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}