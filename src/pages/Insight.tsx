import { useState, useEffect } from "react";
import { Lightbulb } from "lucide-react";
import { getAllExercises } from "../lib/storage";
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

export default function Insight() {
  const [exercises, setExercises] = useState(getAllExercises());

  useEffect(() => {
    const interval = setInterval(() => setExercises(getAllExercises()), 10000);
    return () => clearInterval(interval);
  }, []);

  const withInsights = [...exercises]
    .filter(e => e.reflectionText || e.aiInsight)
    .sort((a, b) => new Date(b.createdDate).getTime() - new Date(a.createdDate).getTime());

  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
          <div style={{ width: 10, height: 10, borderRadius: "50%", background: "var(--action-color)" }} className="animate-pulse-dot" />
          <h1 style={{ margin: 0, fontSize: 28, fontWeight: 800, color: "var(--primary-text)" }}>
            תזרים תובנות חי
          </h1>
        </div>
        <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>
          מה קורה בקבוצה כעת – מתעדכן כל 10 שניות
        </p>
      </div>

      {withInsights.length === 0 ? (
        <div style={{ background: "white", borderRadius: 16, padding: 48, textAlign: "center", boxShadow: "0 10px 40px rgba(0,0,0,0.08)" }}>
          <Lightbulb size={48} style={{ color: "#d1d5db", marginBottom: 16 }} />
          <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>
            אין עדיין הגיגים להצגה
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {withInsights.map((ex, i) => {
            const cfg = getExercise(ex.exerciseNum);
            return (
              <div key={i} style={{
                background: "white",
                borderRadius: 16,
                padding: 24,
                boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                borderRight: `4px solid ${cfg?.iconColor ?? "#FFE100"}`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{
                      background: cfg?.iconBg,
                      padding: "4px 12px",
                      borderRadius: 20,
                      fontSize: 12,
                      fontWeight: 700,
                      color: cfg?.iconColor,
                    }}>
                      תרגיל {ex.exerciseNum}: {cfg?.title}
                    </span>
                    <span style={{ fontSize: 12, color: "var(--secondary-text)" }}>{cfg?.trackName}</span>
                  </div>
                  <span style={{ fontSize: 12, color: "var(--secondary-text)", flexShrink: 0 }}>
                    {timeAgo(ex.createdDate)}
                  </span>
                </div>

                {ex.reflectionText && (
                  <div style={{ marginBottom: ex.aiInsight ? 12 : 0 }}>
                    <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 600, color: "var(--secondary-text)" }}>✍️ מה כתבת</p>
                    <p style={{ margin: 0, fontSize: 14, color: "var(--primary-text)", lineHeight: 1.7 }}>{ex.reflectionText}</p>
                  </div>
                )}

                {ex.aiInsight && (
                  <div style={{ background: "rgba(194, 221, 233, 0.3)", borderRadius: 10, padding: 14 }}>
                    <p style={{ margin: "0 0 4px", fontSize: 12, fontWeight: 600, color: "var(--primary-text)" }}>✨ תובנה להשראה</p>
                    <p style={{ margin: 0, fontSize: 14, color: "#374151", lineHeight: 1.6 }}>{ex.aiInsight}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
