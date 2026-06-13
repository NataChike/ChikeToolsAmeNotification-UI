import { useEffect, useState } from "react";
import "./Setting.css";
import NotificationForm from "../../components/layout/notificationForm/NotificationForm";
import { supabase } from "../../lib/supabase";

export default function Setting() {
    const [token, setToken] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setToken(session?.access_token ?? null);
            setLoading(false);
        });
    }, []);

    if (loading) {
        return (
            <div className="text-center py-5">
                <span className="spinner-border text-primary" />
            </div>
        );
    }

    if (!token) {
        return (
            <div className="alert alert-warning mt-4">
                ログインが必要です。
            </div>
        );
    }

    return (
        <div className="setting py-4">
            <h2 className="mb-4">通知設定</h2>
            <NotificationForm token={token} />
        </div>
    );
}
