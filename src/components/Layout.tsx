import { Link, useLocation } from "react-router-dom";
import { Home, BookOpen, User, LayoutDashboard, Send, QrCode, Lightbulb } from "lucide-react";
import { LOGO_URL } from "../lib/data";

const NAV_ITEMS = [
  { path: "/", label: "בית", icon: Home },
  { path: "/Introduction", label: "מבוא", icon: BookOpen },
  { path: "/Dashboard", label: "דשבורד", icon: LayoutDashboard },
  { path: "/Insight", label: "תובנות", icon: Lightbulb },
  { path: "/Submit", label: "שלח", icon: Send },
  { path: "/AboutInstructor", label: "על המנחה", icon: User },
  { path: "/QRCode", label: "QR", icon: QrCode },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  return (
    <div style={{ minHeight: "100vh", direction: "rtl" }}>
      {/* Header */}
      <header style={{
        background: "rgba(255,255,255,0.85)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(194,221,233,0.5)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 20px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
            <Link to="/" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
              <img src={LOGO_URL} alt="לוגו" style={{ height: 40, objectFit: "contain" }} />
              <div>
                <div style={{ fontWeight: 700, fontSize: 16, color: "var(--primary-text)" }}>מנהיגות תחת העדשה</div>
                <div style={{ fontSize: 12, color: "var(--secondary-text)" }}>לראות, לפעול, ליצור</div>
              </div>
            </Link>

            <nav style={{ display: "flex", gap: 4 }}>
              {NAV_ITEMS.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "8px 12px",
                    borderRadius: 10,
                    textDecoration: "none",
                    fontSize: 13,
                    fontWeight: 500,
                    color: location.pathname === path ? "var(--primary-text)" : "var(--secondary-text)",
                    background: location.pathname === path ? "rgba(255,225,0,0.2)" : "transparent",
                    transition: "all 0.2s",
                  }}
                >
                  <Icon size={15} />
                  <span className="hidden md:inline">{label}</span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 20px" }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: "center",
        padding: "24px 20px",
        color: "var(--secondary-text)",
        fontSize: 13,
        borderTop: "1px solid rgba(194,221,233,0.4)",
        marginTop: 40,
      }}>
        © כל הזכויות שמורות | עדו לביא |{" "}
        <a href="https://iddolavie.com" target="_blank" rel="noopener noreferrer"
          style={{ color: "var(--primary-text)", textDecoration: "none" }}>
          iddolavie.com
        </a>
      </footer>
    </div>
  );
}
