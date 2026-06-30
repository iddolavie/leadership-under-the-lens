import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { INSTRUCTOR_PHOTO } from "../lib/data";

const TOPICS = [
  { title: "צילום כמטאפורה", desc: "שימוש בעקרונות הצילום (חשיפה, פוקוס, צל, קומפוזיציה) ככלי להבנת מנהיגות", color: "rgba(255, 225, 0, 0.25)" },
  { title: "פוטותרפיה ארגונית", desc: "שילוב כלים פסיכולוגיים עם חוויה ויזואלית לפיתוח מודעות עצמית", color: "rgba(194, 221, 233, 0.4)" },
  { title: "מנהיגות קשובה", desc: "פיתוח היכולת לראות את הצוות, להקשיב לדינמיקות ולהוביל בנוכחות", color: "rgba(16, 185, 129, 0.15)" },
  { title: "תובנות בזמן אמת", desc: "כל משתתף מקבל תובנות אישיות מותאמות המבוססות על התרגילים שלו", color: "rgba(255, 225, 0, 0.2)" },
];

export default function AboutInstructor() {
  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}>
          <img
            src={INSTRUCTOR_PHOTO}
            alt="עדו לביא"
            style={{ width: 192, height: 192, objectFit: "cover", borderRadius: "50%", boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}
          />
        </div>

        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <h1 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 800, color: "var(--primary-text)" }}>עדו לביא</h1>
          <p style={{ margin: "0 0 8px", fontSize: 18, color: "var(--primary-text)", fontWeight: 600 }}>צלם ופוטותרפיסט</p>
          <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>
            מפתח סדנאות להתמודדות עם אתגרים בארגונים באמצעות צילום ודימויים
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 680, margin: "0 auto" }}>
          <p style={{ margin: 0, fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
            <strong>עדו לביא</strong> הוא צלם ופוטותרפיסט המתמחה בפיתוח סדנאות חווייתיות ייחודיות המשלבות בין עולם הצילום לבין עולם הארגון והמנהיגות.
          </p>
          <p style={{ margin: 0, fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
            בסדנאותיו, עדו משתמש בצילום ככלי להתבוננות – לא רק על העולם שסביבנו, אלא גם על <strong>עצמנו כמנהלים</strong>, על הצוותים שלנו, ועל הדינמיקות בארגון.
          </p>
          <div style={{ background: "#f8f9fa", borderRadius: 14, padding: 20, borderRight: "4px solid var(--action-color)" }}>
            <p style={{ margin: 0, fontSize: 16, fontStyle: "italic", color: "var(--primary-text)", lineHeight: 1.7 }}>
              <strong>התובנה המרכזית:</strong><br />
              כל צילום הוא מבט. כל תשובה – מראה.<br />
              הדרך שבה אנחנו רואים את העולם משקפת את הדרך שבה אנחנו מנהלים.
            </p>
          </div>
          <p style={{ margin: 0, fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
            עדו מפתח סדנאות המותאמות לארגונים שונים - מצבא ועד הייטק, מבתי חולים ועד מוסדות חינוך - ועוזר למנהלים <strong>לראות אחרת</strong>.
          </p>
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <h2 style={{ margin: "0 0 24px", fontSize: 22, fontWeight: 700, color: "var(--primary-text)" }}>
          נושאים מרכזיים בסדנאות
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
          {TOPICS.map(({ title, desc, color }) => (
            <div key={title} style={{ background: color, borderRadius: 14, padding: 20 }}>
              <h4 style={{ margin: "0 0 8px", fontSize: 16, fontWeight: 700, color: "var(--primary-text)" }}>{title}</h4>
              <p style={{ margin: 0, fontSize: 13, color: "var(--secondary-text)", lineHeight: 1.6 }}>{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        background: "linear-gradient(135deg, #fff9c4, #fffde7)",
        borderRadius: 16,
        padding: 32,
        marginBottom: 32,
        textAlign: "center",
        boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
      }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 700, color: "var(--primary-text)" }}>רוצים לדעת עוד?</h3>
        <p style={{ margin: "0 0 20px", fontSize: 15, color: "var(--secondary-text)" }}>
          בקרו באתר האישי של עדו למידע נוסף על סדנאות, פרויקטים ומאמרים
        </p>
        <a href="https://iddolavie.com" target="_blank" rel="noopener noreferrer">
          <button style={{
            padding: "14px 32px",
            background: "var(--action-color)",
            color: "var(--primary-text)",
            border: "none",
            borderRadius: 12,
            fontSize: 16,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}>
            לאתר של עדו לביא
            <ExternalLink size={16} />
          </button>
        </a>
      </div>

      <div style={{ textAlign: "center" }}>
        <Link to="/">
          <button style={{
            padding: "12px 32px",
            background: "transparent",
            color: "var(--primary-text)",
            border: "2px solid var(--border-color)",
            borderRadius: 12,
            fontSize: 15,
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "inherit",
          }}>
            חזרה לדף הבית
          </button>
        </Link>
      </div>
    </div>
  );
}
