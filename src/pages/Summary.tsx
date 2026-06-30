import { Link } from "react-router-dom";
import { getAllExercises } from "../lib/storage";
import { CheckCircle, Circle } from "lucide-react";

const ALL_TRACKS = [
  {
    name: "מנהיגות רואה",
    nums: [1, 2, 3, 4],
    resultPath: "/ExerciseResult",
    color: "var(--primary-text)",
  },
  {
    name: "מנהיגות פועלת",
    nums: [5, 6, 7, 8],
    resultPath: "/Track2Result",
    color: "#ca8a04",
  },
  {
    name: "מנהיגות יוצרת",
    nums: [9, 10, 11, 12],
    resultPath: "/Track3Result",
    color: "#059669",
  },
];

const ELEMENT_SUMMARIES = [
  { element: "חשיפה", summary: "איזון בין נוכחות יתר (סנוור) להיעלמות (חשיפת חסר). הפריים הניהולי שלך – מה מאיר ומה מאפיל על כל השאר?" },
  { element: "עומק שדה", summary: "קביעת סדרי עדיפויות – מה בפוקוס ומה מטושטש. מהו העניין הספציפי שעליו אתה שם את מרכז הפוקוס הניהולי שלך כרגע?" },
  { element: "צללים", summary: "זיהוי הדינמיקות הסמויות והחסמים שמתחת לפני השטח." },
  { element: "קומפוזיציה", summary: "ארגון מחדש של כל האלמנטים לכדי תמונה הרמונית של פעולה." },
];

export default function Summary() {
  const allExercises = getAllExercises();

  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.4)" }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 800, color: "var(--primary-text)" }}>
          סיכום המסע
        </h1>
        <p style={{ margin: 0, fontSize: 16, color: "var(--secondary-text)" }}>
          כל 4 האלמנטים, התמונות והתובנות שלך
        </p>

        {/* Overall progress */}
        <div style={{ marginTop: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
            <span style={{ fontSize: 14, color: "var(--secondary-text)" }}>התקדמות כוללת</span>
            <span style={{ fontSize: 14, fontWeight: 700 }}>{allExercises.length}/12 תרגילים</span>
          </div>
          <div style={{ height: 10, background: "#e5e7eb", borderRadius: 5, overflow: "hidden" }}>
            <div style={{
              height: "100%",
              borderRadius: 5,
              background: "linear-gradient(90deg, #FFE100, #58595B)",
              width: `${(allExercises.length / 12) * 100}%`,
              transition: "width 0.5s",
            }} />
          </div>
        </div>
      </div>

      {/* Tracks overview */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 32 }}>
        {ALL_TRACKS.map(({ name, nums, resultPath, color }) => {
          const completed = nums.filter(n => allExercises.some(e => e.exerciseNum === n)).length;
          return (
            <div key={name} style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--primary-text)" }}>{name}</h3>
                <span style={{ fontSize: 13, fontWeight: 600, color }}>{completed}/4</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {nums.map((n, i) => {
                  const done = allExercises.some(e => e.exerciseNum === n);
                  return (
                    <div key={n} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      {done
                        ? <CheckCircle size={16} style={{ color: "#22c55e", flexShrink: 0 }} />
                        : <Circle size={16} style={{ color: "#d1d5db", flexShrink: 0 }} />
                      }
                      <span style={{ fontSize: 14, color: done ? "var(--primary-text)" : "var(--secondary-text)" }}>
                        {["חשיפה", "עומק שדה", "צללים", "קומפוזיציה"][i]}
                      </span>
                    </div>
                  );
                })}
              </div>
              <Link to={resultPath} style={{ textDecoration: "none" }}>
                <button style={{
                  marginTop: 16,
                  width: "100%",
                  padding: "10px",
                  background: "#f3f4f6",
                  border: "none",
                  borderRadius: 10,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  fontSize: 13,
                  fontWeight: 600,
                  color: "var(--primary-text)",
                }}>
                  צפה בסיכום המסלול →
                </button>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Element summaries */}
      <div style={{ background: "white", borderRadius: 16, padding: 32, marginBottom: 32, boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
        <h2 style={{ margin: "0 0 20px", fontSize: 22, fontWeight: 700, color: "var(--primary-text)" }}>
          4 עקרונות הצילום – סיכום
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {ELEMENT_SUMMARIES.map(({ element, summary }, i) => (
            <div key={element} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                background: "var(--action-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 800,
                fontSize: 15,
                flexShrink: 0,
                color: "var(--primary-text)",
              }}>
                {i + 1}
              </div>
              <div>
                <h4 style={{ margin: "0 0 6px", fontSize: 16, fontWeight: 700, color: "var(--primary-text)" }}>{element}</h4>
                <p style={{ margin: 0, fontSize: 14, color: "var(--secondary-text)", lineHeight: 1.6 }}>{summary}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quote */}
      <div style={{ background: "white", borderRadius: 16, padding: 32, textAlign: "center", marginBottom: 32, boxShadow: "0 4px 24px rgba(194,221,233,0.3)" }}>
        <p style={{ margin: "0 0 8px", fontSize: 20, fontStyle: "italic", color: "var(--primary-text)", lineHeight: 1.6 }}>
          "יצירתיות היא ראיית העולם בעיניים של ילד –<br />עם הניסיון של מנהיג."
        </p>
        <p style={{ margin: "0 0 20px", fontSize: 14, color: "var(--secondary-text)" }}>
          יש לך את החזון, המציאות, המודעות לחסמים ותוכנית יצירתית. הגיע הזמן ליצור.
        </p>
        <Link to="/Submit">
          <button style={{
            padding: "14px 36px",
            background: "var(--action-color)",
            color: "var(--primary-text)",
            border: "none",
            borderRadius: 12,
            fontSize: 16,
            fontWeight: 700,
            cursor: "pointer",
            fontFamily: "inherit",
          }}>
            שלח את הסיכום במייל →
          </button>
        </Link>
      </div>
    </div>
  );
}
