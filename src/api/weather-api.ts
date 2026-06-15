const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export async function getPrefectures(): Promise<string[]> {
    const res = await fetch(`${BASE_URL}/api/ame-notification/place/prefectures`);
    if (!res.ok) throw new Error("都道府県の取得に失敗しました");
    return res.json();
}

export type City = {
    city: string;
    city_code: string;
};

export async function getCities(prefecture: string): Promise<City[]> {
    const res = await fetch(
        `${BASE_URL}/api/ame-notification/place/cities?prefecture=${encodeURIComponent(prefecture)}`
    );
    if (!res.ok) throw new Error("市区町村の取得に失敗しました");
    return res.json();
}
