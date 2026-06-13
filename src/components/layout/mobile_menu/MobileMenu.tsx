import "./MobileMenu.css";
import { supabase } from "../../../lib/supabase";
import type { UserProfile } from "../../../contexts/AuthContextValue";


type MobileMenuProps = {
    isOpen: boolean;
    onClose: () => void;
    profile: UserProfile | null;
    loading: boolean;
};

export default function MobileMenu({
    isOpen,
    onClose,
    profile,
    loading
}: MobileMenuProps) {
    const handleLogout = async () => {
        await supabase.auth.signOut();
    };

    return (
        <div className={`mobile-menu d-md-none ${isOpen ? "open" : ""}`}>
            <div className="border-top p-3">
                <ul className="list-unstyled mb-0">
                    {loading ? (
                        <li>
                            <span className="spinner-border spinner-border-sm text-secondary" role="status" />
                        </li>
                    ) : (
                        <>
                            <li>
                                <span
                                    className="d-block mb-2"
                                    style={{ cursor: "pointer" }}
                                    onClick={() => { window.location.href="/user-profile-setup"; onClose(); }}
                                >
                                    ようこそ <strong>{profile?.username}</strong> さん
                                </span>
                            </li>

                            <li>
                                <span
                                    className="logout-text"
                                    onClick={handleLogout}
                                >
                                    ログアウト
                                </span>
                            </li>
                        </>
                    )}
                    <li>
                        <a href="https://chiketools.com/manager-profile">
                            <i className="bi bi-person-circle"></i>
                            管理者プロフィール
                        </a>
                    </li>

                    <li>
                        <a href="https://chiketools.com/contact">
                            <i className="bi bi-envelope-fill"></i>
                            お問い合わせ
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
}