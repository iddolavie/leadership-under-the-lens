import { useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle, Send } from "lucide-react";
import { type ExerciseConfig } from "../lib/data";
import { getExercise } from "../lib/storage";

interface Props {
  configs: ExerciseConfig[];
  trackTitle: string;
  nextPath: string;
  nextLabel: string;
}

const ELEMENT_ICONS: Record<string, string> = {
  "חשיפה": "☀️",
  "עומק שדה": "🔍",
  "צללים": "🌑",
  "קומפוזיציה": "🖼️",
  "מיקוד": "🎯",
  "אור": "💡",
  "פרספקטיבה": "👁️",
};

export default function ResultPage({ configs, trackTitle }: Props) {
  const savedExercises = configs.map(cfg => getExercise(cfg.number));
  const completedCount = savedExercises.filter(Boolean).length;

  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  function buildEmailBody(): string {
    let body = `סיכום המסע שלי – ${trackTitle}\n\n`;
    configs.forEach((cfg, idx) => {
      const saved = savedExercises[idx];
      if (!saved) return;
      const elementName = cfg.title.split(": ")[1] ?? cfg.title;
      body += `=== תרגיל ${idx + 1}: ${elementName} ===\n`;
      body += `המשמעות הניהולית:\n${cfg.managementParallel.join("\n")}\n\n`;
      body += `מה כתבתי:\n${saved.reflectionText}\n\n`;
    });
    body += "כל צילום הוא מבט. כל תשובה – מראה.\n— עדו לביא";
    return body;
  }

  function handleSend() {
    if (!email) return;
    const subject = encodeURIComponent(`סיכום המסע שלי – ${trackTitle}`);
    const body = encodeURIComponent(buildEmailBody());
    const a = document.createElement("a");
    a.href = `mailto:${email}?subject=${subject}&body=${body}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setSent(true);
  }

  return (
    <div style={{ minHeight: "100vh", padding: "48px 16px" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 36 }}>
          <h1 style={{ margin: "0 0 8px", fontSize: 36, fontWeight: 800, color: "var(--primary-text)" }}>
            המסע שלך הושלם! 🎉
          </h1>
          <p style={{ margin: 0, fontSize: 17, color: "var(--secondary-text)" }}>
            השלמת {completedCount} מתוך 4 תרגילים
          </p>
        </div>

        {/* 2-col exercise grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 20, marginBottom: 32 }}>
          {configs.map((cfg, idx) => {
            const saved = savedExercises[idx];
            const elementName = cfg.title.split(": ")[1] ?? cfg.title;

            return (
              <div key={cfg.number} style={{
                background: "white",
                borderRadius: 16,
                padding: 24,
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                opacity: saved ? 1 : 0.5,
              }}>
                {/* Card header */}
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                  <CheckCircle size={20} style={{ color: saved ? "#22c55e" : "#d1d5db" }} />
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "var(--primary-text)" }}>
                      {idx + 1}. {elementName}
                    </h3>
                    <div style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      background: cfg.iconBg,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 18,
                    }}>
                      {ELEMENT_ICONS[elementName] ?? "📷"}
                    </div>
                  </div>
                </div>

                {/* Management parallel */}
                {cfg.managementParallel?.length > 0 && (
                  <div style={{ background: "rgba(194, 221, 233, 0.25)", borderRadius: 10, padding: "12px 14px", marginBottom: 14 }}>
                    <p style={{ margin: "0 0 6px", fontSize: 12, fontWeight: 700, color: "var(--secondary-text)" }}>
                      המשמעות הניהולית ↓
                    </p>
                    {cfg.managementParallel.map((line, i) => (
                      <p key={i} style={{ margin: 0, fontSize: 13, color: "var(--primary-text)", lineHeight: 1.6 }}>{line}</p>
                    ))}
                  </div>
                )}

                {saved ? (
                  <>
                    {saved.photoUrl && (
                      <img
                        src={saved.photoUrl}
                        alt="תמונה"
                        style={{ width: "100%", height: "auto", borderRadius: 10, marginBottom: 14, display: "block" }}
                      />
                    )}
                    <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 700, color: "var(--secondary-text)" }}>מה כתבת ✍️</p>
                    <p style={{ margin: 0, fontSize: 14, color: "var(--primary-text)", lineHeight: 1.7 }}>
                      {saved.reflectionText}
                    </p>
                  </>
                ) : (
                  <p style={{ margin: 0, fontSize: 14, color: "var(--secondary-text)", textAlign: "center", padding: "12px 0" }}>
                    תרגיל זה טרם הושלם
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Email section */}
        <div style={{
          background: "white",
          borderRadius: 16,
          padding: 32,
          marginBottom: 24,
          boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 20 }}>📧</span>
            <h3 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: "var(--primary-text)" }}>
              קבל את הסיכום למייל
            </h3>
          </div>
          <p style={{ margin: "0 0 20px", fontSize: 14, color: "var(--secondary-text)" }}>
            כל 4 התמונות והתובנות שלך במייל אחד מסודר ויפה
          </p>

          {sent ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "14px 20px", background: "rgba(34,197,94,0.1)", borderRadius: 10 }}>
              <CheckCircle size={20} style={{ color: "#22c55e" }} />
              <div>
                <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "var(--primary-text)" }}>אפליקציית המייל נפתחה!</p>
                <p style={{ margin: 0, fontSize: 13, color: "var(--secondary-text)" }}>לחץ "שלח" באפליקציית המייל שנפתחה כדי לסיים.</p>
              </div>
            </div>
          ) : (
            <div style={{ display: "flex", gap: 12, alignItems: "flex-end" }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: "block", fontSize: 13, fontWeight: 600, color: "var(--primary-text)", marginBottom: 6 }}>
                  כתובת אימייל
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    border: "1.5px solid var(--border-color)",
                    borderRadius: 10,
                    fontSize: 15,
                    direction: "ltr",
                    fontFamily: "inherit",
                    outline: "none",
                    color: "var(--primary-text)",
                    boxSizing: "border-box",
                  }}
                />
              </div>
              <button
                onClick={handleSend}
                disabled={!email}
                style={{
                  padding: "11px 24px",
                  background: email ? "var(--action-color)" : "#e5e7eb",
                  color: "var(--primary-text)",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: email ? "pointer" : "not-allowed",
                  fontFamily: "inherit",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                <Send size={16} /> שלח סיכום
              </button>
            </div>
          )}
        </div>

        {/* Home button */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <Link to="/">
            <button style={{
              padding: "14px 40px",
              background: "white",
              color: "var(--primary-text)",
              border: "2px solid var(--border-color)",
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 700,
              cursor: "pointer",
              fontFamily: "inherit",
            }}>
              🏠 חזור לדף הבית
            </button>
          </Link>
        </div>

        <div style={{ textAlign: "center", paddingBottom: 24, fontSize: "0.85rem", color: "var(--secondary-text)" }}>
          © כל הזכויות שמורות
        </div>

      </div>
    </div>
  );
}
