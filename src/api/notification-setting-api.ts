const BASE_URL = import.meta.env.VITE_API_BASE_URL;

export type NotificationSettingRequest = {
    city_code: number;
    notify_day: number | null;
    notify_time: string | null;
    pickup_notification_enable: boolean;
    ame_notification_enable: boolean;
};

export type NotificationSettingResponse = NotificationSettingRequest;

export async function getNotificationSetting(token: string): Promise<NotificationSettingResponse> {
    const res = await fetch(`${BASE_URL}/api/ame-notification/notification-setting/`, {
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("通知設定の取得に失敗しました");
    return res.json();
}

export async function saveNotificationSetting(
    token: string,
    body: NotificationSettingRequest
): Promise<NotificationSettingResponse> {
    const res = await fetch(`${BASE_URL}/api/ame-notification/notification-setting/`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error("通知設定の保存に失敗しました");
    return res.json();
}
