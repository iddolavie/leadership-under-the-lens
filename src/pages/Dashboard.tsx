import { useState, useEffect } from "react";
import { RefreshCw, Users, BarChart2, Trash2, Share2, Lock } from "lucide-react";
import { getAllExercises, clearAllExercises, getDashboardShared, setDashboardShared } from "../lib/storage";
import { getExercise } from "../lib/data";

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "כעת";
  if (mins < 60) return `לפני ${mins} דק'`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `לפני ${hrs} שעות`;
  return `לפני ${Math.floor(hrs / 24)} ימים`;
}

export default function Dashboard() {
  const [exercises, setExercises] = useState(getAllExercises());
  const [shared, setSharedState] = useState(getDashboardShared());
  const [showConfirm, setShowConfirm] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setExercises(getAllExercises());
      setLastUpdate(new Date());
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  function handleClear() {
    clearAllExercises();
    setExercises([]);
    setShowConfirm(false);
  }

  function handleToggleShare() {
    const next = !shared;
    setSharedState(next);
    setDashboardShared(next);
  }

  const totalWords = exercises.reduce((acc, e) => acc + (e.reflectionText?.split(" ").length ?? 0), 0);
  const avgWords = exercises.length ? Math.round(totalWords / exercises.length) : 0;
  const withInsight = exercises.filter(e => e.aiInsight).length;

  const elementStats = [1, 2, 3, 4].map(i => ({
    name: ["חשיפה", "עומק שדה", "צללים", "קומפוזיציה"][i - 1],
    count: exercises.filter(e => ((e.exerciseNum - 1) % 4) + 1 === i).length,
  }));

  const maxCount = Math.max(...elementStats.map(s => s.count), 1);

  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "32px 36px", marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: "var(--primary-text)" }}>
            דשבורד מנחה
          </h1>
          <div style={{ display: "flex", gap: 10 }}>
            <button
              onClick={() => { setExercises(getAllExercises()); setLastUpdate(new Date()); }}
              style={{ background: "#f3f4f6", border: "none", borderRadius: 10, padding: "8px 14px", cursor: "pointer", fontFamily: "inherit", fontSize: 13, display: "flex", alignItems: "center", gap: 6, color: "var(--primary-text)" }}
            >
              <RefreshCw size={14} /> רענן
            </button>
            <button
              onClick={handleToggleShare}
              style={{
                background: shared ? "rgba(255,225,0,0.2)" : "#f3f4f6",
                border: "none",
                borderRadius: 10,
                padding: "8px 14px",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: 13,
                display: "flex",
                alignItems: "center",
                gap: 6,
                color: "var(--primary-text)",
                fontWeight: 600,
              }}
            >
              {shared ? <><Share2 size={14} /> משותף עם משתתפים</> : <><Lock size={14} /> שתף עם משתתפים</>}
            </button>
          </div>
        </div>
        <p style={{ margin: 0, fontSize: 14, color: "var(--secondary-text)" }}>
          תצוגה קבוצתית חיה של התרגילים • מתעדכן כל 10 שניות • עודכן: {lastUpdate.toLocaleTimeString("he-IL")}
        </p>
      </div>

      {!shared && (
        <div style={{ background: "#f3f4f6", borderRadius: 16, padding: 24, marginBottom: 24, textAlign: "center" }}>
          <Lock size={32} style={{ color: "#9ca3af", marginBottom: 12 }} />
          <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>
            הדשבורד אינו זמין כרגע.<br />
            המנחה יפתח את הדשבורד כשיגיע הזמן המתאים.
          </p>
        </div>
      )}

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16, marginBottom: 24 }}>
        {[
          { label: "סה\"כ הגשות", value: exercises.length, icon: Users },
          { label: "ממוצע מילים לתרגיל", value: avgWords, icon: BarChart2 },
          { label: "תובנות AI", value: withInsight, icon: RefreshCw },
        ].map(({ label, value, icon: Icon }) => (
          <div key={label} style={{ background: "white", borderRadius: 16, padding: 20, boxShadow: "0 10px 40px rgba(0,0,0,0.08)", textAlign: "center" }}>
            <Icon size={24} style={{ color: "var(--primary-text)", marginBottom: 8 }} />
            <div style={{ fontSize: 32, fontWeight: 800, color: "var(--primary-text)", marginBottom: 4 }}>{value}</div>
            <div style={{ fontSize: 13, color: "var(--secondary-text)" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Element analysis */}
      <div style={{ background: "white", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 18, fontWeight: 700, color: "var(--primary-text)" }}>ניתוח לפי אלמנט</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {elementStats.map(({ name, count }) => (
            <div key={name}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: "var(--primary-text)" }}>{name}</span>
                <span style={{ fontSize: 14, color: "var(--secondary-text)" }}>{count} הגשות</span>
              </div>
              <div style={{ height: 8, background: "#e5e7eb", borderRadius: 4, overflow: "hidden" }}>
                <div style={{
                  height: "100%",
                  borderRadius: 4,
                  background: "linear-gradient(90deg, #FFE100, #58595B)",
                  width: `${count === 0 ? 0 : (count / maxCount) * 100}%`,
                  transition: "width 0.5s",
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Live insights feed */}
      <div style={{ background: "rgba(194, 221, 233, 0.2)", borderRadius: 16, padding: 28, marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--action-color)" }} className="animate-pulse-dot" />
          <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "var(--primary-text)" }}>
            תזרים תובנות חי - מה קורה בקבוצה כעת
          </h3>
        </div>
        {exercises.length === 0 ? (
          <p style={{ margin: 0, textAlign: "center", color: "var(--secondary-text)", padding: "32px 0" }}>
            אין עדיין הגיגים להצגה
          </p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxHeight: 400, overflowY: "auto" }}>
            {[...exercises]
              .filter(e => e.reflectionText || e.aiInsight)
              .sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime())
              .map((ex, i) => {
                const cfg = getExercise(ex.exerciseNum);
                return (
                  <div key={i} style={{ background: "white", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ background: cfg?.iconBg, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600, color: cfg?.iconColor }}>
                        תרגיל {ex.exerciseNum}: {cfg?.title}
                      </span>
                      <span style={{ fontSize: 12, color: "var(--secondary-text)" }}>{timeAgo(ex.createdDate)}</span>
                    </div>
                    {ex.reflectionText && (
                      <p style={{ margin: 0, fontSize: 14, color: "var(--primary-text)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {ex.reflectionText}
                      </p>
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </div>

      {/* Danger zone */}
      <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        {!showConfirm ? (
          <button
            onClick={() => setShowConfirm(true)}
            style={{ background: "#fee2e2", color: "#dc2626", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}
          >
            <Trash2 size={16} /> אפס דשבורד
          </button>
        ) : (
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 15, color: "var(--primary-text)" }}>
              האם אתה בטוח שברצונך למחוק את כל הנתונים? פעולה זו אינה הפיכה.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={handleClear} style={{ background: "#dc2626", color: "white", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600 }}>מחק הכל</button>
              <button onClick={() => setShowConfirm(false)} style={{ background: "#f3f4f6", border: "none", borderRadius: 10, padding: "10px 20px", cursor: "pointer", fontFamily: "inherit", fontSize: 14, color: "var(--primary-text)" }}>ביטול</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
