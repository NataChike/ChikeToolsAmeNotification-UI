import { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { supabase } from "./lib/supabase";
import Dashboard from "./pages/dashboard/Dashboard";
import Setting from "./pages/setting/Setting";
import SetUp from "./pages/setup/SetUp";
import About from "./pages/about/About";

type AuthState = "loading" | "authenticated" | "unauthenticated";

export default function Router() {
    const [authState, setAuthState] = useState<AuthState>("loading");

    useEffect(() => {
        // 初回セッション確認
        supabase.auth.getSession().then(({ data: { session } }) => {
            setAuthState(session ? "authenticated" : "unauthenticated");
        });

        // ログイン・ログアウト変化を監視
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (_event, session) => {
                setAuthState(session ? "authenticated" : "unauthenticated");
            }
        );

        return () => subscription.unsubscribe();
    }, []);

    // セッション確認中はスピナーを表示
    if (authState === "loading") {
        return (
            <div className="text-center py-5">
                <span className="spinner-border text-primary" role="status" />
            </div>
        );
    }

    return (
        <Routes>
            {/* 未認証の場合は全ルートをaboutへリダイレクト */}
            {authState === "unauthenticated" ? (
                <>
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<Navigate to="/about" replace />} />
                </>
            ) : (
                <>
                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/setting" element={<Setting />} />
                    <Route path="/setup" element={<SetUp />} />
                    <Route path="/about" element={<About />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </>
            )}
        </Routes>
    );
}