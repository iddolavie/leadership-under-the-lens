import { useState } from "react";
import { Send, CheckCircle, Mail } from "lucide-react";
import { getAllExercises, getParticipantName, saveParticipantName } from "../lib/storage";
import { getExercise } from "../lib/data";

export default function Submit() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState(getParticipantName());
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const exercises = getAllExercises();

  function buildEmailBody(): string {
    let body = `שלום ${name || ""},\n\nהנה סיכום המסע שלך בסדנת "מנהיגות תחת העדשה":\n\n`;
    exercises.forEach(ex => {
      const cfg = getExercise(ex.exerciseNum);
      body += `=== תרגיל ${ex.exerciseNum}: ${cfg?.title ?? ""} (${cfg?.trackName ?? ""}) ===\n`;
      body += `מה כתבתי: ${ex.reflectionText}\n`;
      if (ex.aiInsight) body += `תובנה להשראה: ${ex.aiInsight}\n`;
      body += "\n";
    });
    body += "\nכל צילום הוא מבט. כל תשובה – מראה.\n— עדו לביא";
    return body;
  }

  function handleSend() {
    if (!email) return;
    saveParticipantName(name);
    setSending(true);

    const subject = encodeURIComponent("סיכום המסע שלי – מנהיגות תחת העדשה");
    const body = encodeURIComponent(buildEmailBody());
    window.open(`mailto:${email}?subject=${subject}&body=${body}`, "_blank");

    setTimeout(() => {
      setSending(false);
      setSent(true);
    }, 1000);
  }

  const QUOTES = [
    "התמודד עם המציאות כפי שהיא, לא כפי שהייתה או כפי שהיית רוצה שתהיה.",
    "אין סודות להצלחה. היא תוצאה של הכנה, עבודה קשה ולמידה מכישלון.",
    "מה שאנחנו הכי מפחדים לעשות הוא בדרך כלל מה שאנחנו הכי צריכים לעשות.",
  ];

  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
          <div style={{ width: 52, height: 52, borderRadius: "50%", background: "rgba(255,225,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Mail size={24} style={{ color: "var(--primary-text)" }} />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: "var(--primary-text)" }}>שלח את הסיכום</h1>
            <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>כל 4 התמונות והתובנות שלך במייל אחד מסודר ויפה</p>
          </div>
        </div>
      </div>

      {sent ? (
        <div style={{ background: "white", borderRadius: 20, padding: 48, textAlign: "center", boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
          <CheckCircle size={64} style={{ color: "#22c55e", marginBottom: 20 }} />
          <h2 style={{ margin: "0 0 12px", fontSize: 24, fontWeight: 700, color: "var(--primary-text)" }}>אפליקציית המייל נפתחה!</h2>
          <p style={{ margin: 0, fontSize: 16, color: "var(--secondary-text)", lineHeight: 1.7 }}>
            הסיכום מוכן לשליחה.<br />
            <strong style={{ color: "var(--primary-text)" }}>לחץ "שלח" באפליקציית המייל שנפתחה כדי לסיים.</strong><br />
            אם לא ראית את האפליקציה — בדוק שחסימת חלונות קופצים מכובה.
          </p>
        </div>
      ) : (
        <div>
          <div style={{ background: "white", borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--primary-text)", marginBottom: 8 }}>שמך</label>
                <input
                  type="text"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder="שם מלא"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1.5px solid var(--border-color)",
                    borderRadius: 10,
                    fontSize: 15,
                    direction: "rtl",
                    fontFamily: "inherit",
                    outline: "none",
                    color: "var(--primary-text)",
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 14, fontWeight: 600, color: "var(--primary-text)", marginBottom: 8 }}>כתובת מייל לשליחה</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    padding: "12px 16px",
                    border: "1.5px solid var(--border-color)",
                    borderRadius: 10,
                    fontSize: 15,
                    direction: "ltr",
                    fontFamily: "inherit",
                    outline: "none",
                    color: "var(--primary-text)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          {exercises.length > 0 && (
            <div style={{ background: "white", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
              <h3 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 700, color: "var(--primary-text)" }}>
                תצוגה מקדימה – {exercises.length} תרגילים
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {exercises.map(ex => {
                  const cfg = getExercise(ex.exerciseNum);
                  return (
                    <div key={ex.exerciseNum} style={{ background: "#f8f9fa", borderRadius: 10, padding: 16, display: "flex", gap: 12, alignItems: "flex-start" }}>
                      {ex.photoUrl && (
                        <img src={ex.photoUrl} alt="" style={{ width: 60, height: 60, objectFit: "cover", borderRadius: 8, flexShrink: 0 }} />
                      )}
                      <div style={{ flex: 1 }}>
                        <p style={{ margin: "0 0 4px", fontSize: 13, fontWeight: 600, color: cfg?.iconColor }}>
                          {cfg?.title} – {cfg?.trackName}
                        </p>
                        <p style={{ margin: 0, fontSize: 13, color: "var(--secondary-text)", lineHeight: 1.5, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                          {ex.reflectionText}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {exercises.length === 0 && (
            <div style={{ background: "#f8f9fa", borderRadius: 16, padding: 28, marginBottom: 24, textAlign: "center" }}>
              <p style={{ margin: 0, color: "var(--secondary-text)", fontSize: 15 }}>
                טרם השלמת תרגילים. השלם לפחות תרגיל אחד לפני השליחה.
              </p>
            </div>
          )}

          <div style={{ marginBottom: 28 }}>
            {QUOTES.map((q, i) => (
              <p key={i} style={{ margin: "0 0 8px", padding: "10px 16px", background: "#f8f9fa", borderRadius: 10, fontSize: 13, color: "var(--secondary-text)", lineHeight: 1.6, borderRight: "3px solid rgba(255,225,0,0.5)" }}>
                {q}
              </p>
            ))}
          </div>

          <div style={{ background: "rgba(255,225,0,0.15)", borderRadius: 12, padding: "14px 20px", marginBottom: 20, border: "1px solid rgba(255,225,0,0.4)" }}>
            <p style={{ margin: 0, fontSize: 14, color: "var(--primary-text)", lineHeight: 1.7 }}>
              ℹ️ לאחר הלחיצה, תיפתח אצלך <strong>אפליקציית המייל</strong> עם הסיכום מוכן.
              עליך ללחוץ <strong>"שלח"</strong> שם כדי שהמייל יגיע אליך.
            </p>
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              onClick={handleSend}
              disabled={!email || sending || exercises.length === 0}
              style={{
                padding: "16px 48px",
                background: email && exercises.length > 0 ? "var(--action-color)" : "#e5e7eb",
                color: "var(--primary-text)",
                border: "none",
                borderRadius: 14,
                fontSize: 17,
                fontWeight: 700,
                cursor: email && exercises.length > 0 ? "pointer" : "not-allowed",
                fontFamily: "inherit",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              {sending ? "שולח..." : <><Send size={18} /> שלח את הסיכום במייל</>}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
