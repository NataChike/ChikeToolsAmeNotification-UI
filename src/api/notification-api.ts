const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getLineLoginUrl(token: string): Promise<{ url: string }> {
    const res = await fetch(`${BASE_URL}/api/ame-notification/line/login`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("LINEログインURLの取得に失敗しました");
    return res.json();
}
