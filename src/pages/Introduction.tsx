import { Link } from "react-router-dom";
import { ArrowLeft, Eye, Aperture, Layers, Sun } from "lucide-react";

const ELEMENTS = [
  { title: "חשיפה", desc: "איזון בין נוכחות יתר (סנוור) להיעלמות (חשיפת חסר). הפריים הניהולי שלך – מה מאיר ומה מאפיל על כל השאר?", icon: Sun, bg: "rgba(255, 225, 0, 0.15)", color: "#ca8a04" },
  { title: "עומק שדה", desc: "קביעת סדרי עדיפויות – מה בפוקוס ומה מטושטש. מהו העניין הספציפי שעליו אתה שם את מרכז הפוקוס הניהולי שלך?", icon: Aperture, bg: "rgba(99, 102, 241, 0.1)", color: "#4f46e5" },
  { title: "צללים", desc: "זיהוי הדינמיקות הסמויות והחסמים שמתחת לפני השטח. מה נמצא בצל – מה הדברים הלא נאמרים שמעכבים אותך?", icon: Eye, bg: "rgba(75, 85, 99, 0.1)", color: "#374151" },
  { title: "קומפוזיציה", desc: "ארגון מחדש של כל האלמנטים לכדי תמונה הרמונית של פעולה. איך אתה מסדר מחדש את האתגר, הפוקוס והצללים לכדי תוכנית עבודה?", icon: Layers, bg: "rgba(16, 185, 129, 0.1)", color: "#059669" },
];

export default function Introduction() {
  return (
    <div>
      <div style={{
        background: "white",
        borderRadius: 20,
        padding: "40px 36px",
        marginBottom: 24,
        boxShadow: "0 4px 24px rgba(194,221,233,0.4)",
      }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 800, color: "var(--primary-text)" }}>
          מבוא לסדנה
        </h1>
        <p style={{ margin: 0, fontSize: 16, color: "var(--secondary-text)" }}>פיתוח מנהיגות קשובה ונוכחת דרך עקרונות הצילום</p>
      </div>

      <div style={{ background: "white", borderRadius: 16, padding: 32, marginBottom: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
        <p style={{ margin: "0 0 16px", fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
          פיתוח מנהיגות קשובה ונוכחת בארגונים דרך חוויה צילומית – כזו שמאפשרת למנהלים לראות: את עצמם, את הצוות, ואת המרחב הארגוני שבו הם פועלים.
        </p>
        <p style={{ margin: "0 0 16px", fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
          הסדנה יוצרת גשר בין אמנות הצילום לבין אתגרי ניהול בני זמננו: נראות, הקשבה, איזון, והובלה אנושית. היא מספקת למנהלים כלי חדש להתבוננות על אופי הניהול שלהם.
        </p>
        <p style={{ margin: 0, fontSize: 16, color: "var(--primary-text)", lineHeight: 1.8 }}>
          הסדנה מיועדת למנהלים ומפקדים שהיו רוצים להתבונן על אופי הניהול שלהם מזווית חדשה ויצירתית.
        </p>
      </div>

      <div style={{ background: "linear-gradient(135deg, #fffde7, #fff9c4)", borderRadius: 16, padding: 24, marginBottom: 24, borderRight: "4px solid var(--action-color)" }}>
        <p style={{ margin: 0, fontSize: 15, color: "var(--primary-text)", lineHeight: 1.7 }}>
          <strong>📱 ציוד נדרש:</strong> סמארטפון בלבד (לא נדרש ידע מוקדם בצילום)
        </p>
      </div>

      <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "var(--primary-text)" }}>
        4 עקרונות הצילום שנלמד
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16, marginBottom: 32 }}>
        {ELEMENTS.map(({ title, desc, icon: Icon, bg, color }) => (
          <div key={title} style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
              <Icon size={22} style={{ color }} />
            </div>
            <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, color: "var(--primary-text)" }}>{title}</h3>
            <p style={{ margin: 0, fontSize: 14, color: "var(--secondary-text)", lineHeight: 1.6 }}>{desc}</p>
          </div>
        ))}
      </div>

      <div style={{ background: "white", borderRadius: 16, padding: 32, marginBottom: 32, textAlign: "center", boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
        <p style={{ margin: "0 0 8px", fontSize: 20, fontStyle: "italic", color: "var(--primary-text)", lineHeight: 1.6 }}>
          "האיזון בין תת ליתר חשיפה הוא המפתח לניהול נכון"
        </p>
        <p style={{ margin: 0, color: "var(--secondary-text)", fontWeight: 600 }}>כל צילום הוא מבט. כל תשובה – מראה.</p>
      </div>

      <div style={{ display: "flex", justifyContent: "center" }}>
        <Link to="/Exercise1">
          <button style={{
            padding: "16px 48px",
            background: "var(--action-color)",
            color: "var(--primary-text)",
            border: "none",
            borderRadius: 14,
            fontSize: 18,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}>
            התחל תרגיל 1
            <ArrowLeft size={20} />
          </button>
        </Link>
      </div>
    </div>
  );
}
