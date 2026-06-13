import { useEffect, useState } from "react";
import "./SetUp.css";
import { supabase } from "../../lib/supabase";

export default function SetUp() {
    const [username, setUsername] = useState("");
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
    const [userId, setUserId] = useState<string | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            if (session?.user) {
                setUserId(session.user.id);
                supabase
                    .from("user_profiles")
                    .select("username")
                    .eq("id", session.user.id)
                    .maybeSingle()
                    .then(({ data }) => {
                        if (data?.username) setUsername(data.username);
                    });
            }
        });
    }, []);

    const handleSave = async () => {
        if (!username.trim()) {
            setMessage({ type: "error", text: "ユーザー名を入力してください" });
            return;
        }
        if (!userId) {
            setMessage({ type: "error", text: "ログインが必要です" });
            return;
        }
        setSaving(true);
        setMessage(null);
        const { error } = await supabase
            .from("user_profiles")
            .upsert({ id: userId, username: username.trim() });

        if (error) {
            setMessage({ type: "error", text: "保存に失敗しました" });
        } else {
            setMessage({ type: "success", text: "プロフィールを保存しました" });
        }
        setSaving(false);
    };

    return (
        <div className="setup py-4">
            <h2 className="mb-4">プロフィール設定</h2>
            <div className="card p-4 shadow-sm" style={{ maxWidth: 480 }}>
                <div className="mb-3">
                    <label className="form-label fw-semibold">ユーザー名</label>
                    <input
                        type="text"
                        className="form-control"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="表示名を入力"
                    />
                </div>

                {message && (
                    <div className={`alert alert-${message.type === "success" ? "success" : "danger"} py-2`}>
                        {message.text}
                    </div>
                )}

                <button className="btn btn-primary w-100" onClick={handleSave} disabled={saving}>
                    {saving ? <span className="spinner-border spinner-border-sm me-2" /> : null}
                    保存する
                </button>
            </div>
        </div>
    );
}
