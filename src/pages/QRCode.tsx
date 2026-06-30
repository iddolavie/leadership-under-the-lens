import { useState } from "react";
import { Copy, Check, Smartphone } from "lucide-react";

const APP_URL = "https://seeing-leadership-29778902.base44.app";

export default function QRCode() {
  const [copied, setCopied] = useState(false);

  function copyLink() {
    navigator.clipboard.writeText(APP_URL).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=280x280&data=${encodeURIComponent(APP_URL)}`;

  return (
    <div>
      <div style={{ background: "white", borderRadius: 20, padding: "40px 36px", marginBottom: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.4)" }}>
        <h1 style={{ margin: "0 0 8px", fontSize: 32, fontWeight: 800, color: "var(--primary-text)" }}>
          QR Code
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: "var(--secondary-text)" }}>
          סרוק את הקוד לגישה מהיישומון הנייד
        </p>
      </div>

      <div style={{
        background: "white",
        borderRadius: 20,
        padding: 48,
        textAlign: "center",
        boxShadow: "0 4px 24px rgba(194,221,233,0.4)",
        marginBottom: 24,
      }}>
        <div style={{
          display: "inline-block",
          padding: 16,
          background: "white",
          borderRadius: 16,
          boxShadow: "0 4px 24px rgba(0,0,0,0.08)",
          marginBottom: 24,
        }}>
          <img src={qrUrl} alt="QR Code" style={{ display: "block", width: 280, height: 280 }} />
        </div>

        <p style={{ margin: "0 0 16px", fontSize: 16, color: "var(--primary-text)", fontWeight: 600 }}>
          מנהיגות תחת העדשה
        </p>
        <p style={{ margin: "0 0 24px", fontSize: 14, color: "var(--secondary-text)" }}>
          {APP_URL}
        </p>

        <button
          onClick={copyLink}
          style={{
            padding: "12px 28px",
            background: copied ? "rgba(34,197,94,0.15)" : "var(--action-color)",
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
            transition: "all 0.2s",
          }}
        >
          {copied ? <><Check size={16} /> הועתק!</> : <><Copy size={16} /> העתק קישור</>}
        </button>
      </div>

      <div style={{ background: "white", borderRadius: 16, padding: 24, boxShadow: "0 4px 24px rgba(194,221,233,0.3)", display: "flex", alignItems: "flex-start", gap: 16 }}>
        <Smartphone size={28} style={{ color: "var(--primary-text)", flexShrink: 0, marginTop: 2 }} />
        <div>
          <h3 style={{ margin: "0 0 8px", fontSize: 17, fontWeight: 700, color: "var(--primary-text)" }}>איך משתמשים?</h3>
          <ol style={{ margin: 0, padding: "0 20px", color: "var(--secondary-text)", fontSize: 14, lineHeight: 1.8 }}>
            <li>פתח את מצלמת הטלפון</li>
            <li>כוון אותה לקוד ה-QR</li>
            <li>לחץ על הקישור שיופיע</li>
            <li>האפליקציה תיפתח בדפדפן הנייד</li>
          </ol>
          <p style={{ margin: "12px 0 0", fontSize: 13, color: "var(--secondary-text)" }}>
            📱 ציוד נדרש: סמארטפון בלבד (לא נדרש ידע מוקדם בצילום)
          </p>
        </div>
      </div>
    </div>
  );
}
