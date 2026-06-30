import { Link } from "react-router-dom";
import { Eye, Zap, Layers, ArrowLeft } from "lucide-react";

const TRACKS = [
  {
    num: 1,
    title: "מנהיגות רואה",
    subtitle: "4 תרגילי צילום ליסודות המנהיגות",
    desc: "חשיפה, עומק שדה, צללים וקומפוזיציה – ארבעה תרגילי צילום שמשקפים את יסודות המנהיגות הקשובה.",
    icon: Eye,
    color: "#58595B",
    bg: "rgba(194, 221, 233, 0.3)",
    exercises: ["חשיפה – נוכחות ניהולית", "עומק שדה – סדרי עדיפויות", "צללים – דינמיקות סמויות", "קומפוזיציה – מבנה הצוות"],
    path: "/Exercise1",
  },
  {
    num: 2,
    title: "מנהיגות פועלת",
    subtitle: "מיקוד, התמודדות, חסמים ותוכנית עבודה",
    desc: "מסלול למנהלים בכירים המתמודדים עם אתגרי ניהול מורכבים – תוך שימוש בעקרונות הצילום כמראה.",
    icon: Zap,
    color: "#ca8a04",
    bg: "rgba(255, 225, 0, 0.12)",
    exercises: ["חשיפה – ההתמודדות הגדולה", "עומק שדה – מה בפוקוס", "צללים – חסמים ופחדים", "קומפוזיציה – תוכנית פעולה"],
    path: "/Track2Exercise1",
  },
  {
    num: 3,
    title: "מנהיגות יוצרת",
    subtitle: "מחזון לפעולה – פריצת דרך יצירתית",
    desc: "מסלול לפריצת דרך יצירתית – מהחזון דרך המציאות, דרך הצללים, עד לקומפוזיציה של פעולה חדשה.",
    icon: Layers,
    color: "#059669",
    bg: "rgba(16, 185, 129, 0.08)",
    exercises: ["חשיפה – החזון שלך", "עומק שדה – המציאות הנוכחית", "צללים – מה מעכב", "קומפוזיציה – פעולה יצירתית"],
    path: "/Track3Exercise1",
  },
];

export default function ProgramOverview() {
  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 800, color: "var(--primary-text)" }}>
          סקירת התוכנית
        </h1>
        <p style={{ margin: 0, fontSize: 16, color: "var(--secondary-text)" }}>
          3 מסלולים | 12 תרגילים | סדנה חווייתית
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 24, marginBottom: 32 }}>
        {TRACKS.map(({ num, title, subtitle, desc, icon: Icon, color, bg, exercises, path }) => (
          <div key={num} style={{ background: "white", borderRadius: 20, padding: 32, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 20, marginBottom: 20 }}>
              <div style={{ width: 56, height: 56, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={26} style={{ color }} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color, marginBottom: 4 }}>מסלול {num}</div>
                <h2 style={{ margin: "0 0 4px", fontSize: 24, fontWeight: 700, color: "var(--primary-text)" }}>{title}</h2>
                <p style={{ margin: "0 0 8px", fontSize: 15, color: "var(--secondary-text)", fontWeight: 500 }}>{subtitle}</p>
                <p style={{ margin: 0, fontSize: 14, color: "var(--secondary-text)", lineHeight: 1.6 }}>{desc}</p>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, marginBottom: 20 }}>
              {exercises.map((ex, i) => (
                <div key={i} style={{
                  background: bg,
                  borderRadius: 10,
                  padding: "10px 14px",
                  fontSize: 14,
                  color: "var(--primary-text)",
                  fontWeight: 500,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}>
                  <span style={{ fontWeight: 800, color, fontSize: 15 }}>{i + 1}.</span>
                  {ex}
                </div>
              ))}
            </div>

            <Link to={path}>
              <button style={{
                padding: "12px 28px",
                background: "var(--action-color)",
                color: "var(--primary-text)",
                border: "none",
                borderRadius: 12,
                fontSize: 15,
                fontWeight: 700,
                cursor: "pointer",
                fontFamily: "inherit",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
              }}>
                התחל מסלול {num}
                <ArrowLeft size={16} />
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
