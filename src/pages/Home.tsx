import { Link } from "react-router-dom";
import { Camera, Zap, Layers, Star, User, LayoutDashboard, BookOpen, ChevronLeft } from "lucide-react";

const TRACKS = [
  {
    number: 1,
    title: "מנהיגות רואה",
    subtitle: "להסתכל על העולם הניהולי דרך העדשה",
    description: "4 תרגילי צילום ליסודות המנהיגות – חשיפה, עומק שדה, צללים וקומפוזיציה",
    Icon: Camera,
    color: "rgba(255, 225, 0, 0.3)",
    startPage: "/Exercise1",
    available: true,
  },
  {
    number: 2,
    title: "מנהיגות פועלת",
    subtitle: "לפתור אתגרים בוערים",
    description: 'סדנה אישית למנכ"לים ומנהלים בכירים – מיקוד, התמודדות, חסמים ותוכנית עבודה',
    Icon: Zap,
    color: "rgba(194, 221, 233, 0.5)",
    startPage: "/Track2Exercise1",
    available: true,
  },
  {
    number: 3,
    title: "מנהיגות יוצרת",
    subtitle: "לבנות את החזון",
    description: "מחזון לפעולה – חשיפה, עומק שדה, צללים וקומפוזיציה לפריצת דרך יצירתית",
    Icon: Layers,
    color: "rgba(16, 185, 129, 0.15)",
    startPage: "/Track3Exercise1",
    available: true,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-5xl animate-fade-in-up">

        {/* Hero */}
        <div className="text-center mb-10 md:mb-16">
          <div
            className="inline-flex items-center justify-center w-24 h-24 md:w-32 md:h-32 rounded-full mb-6 md:mb-8 relative"
            style={{ backgroundColor: "rgba(194, 221, 233, 0.4)" }}
          >
            <div
              className="absolute inset-0 rounded-full animate-pulse"
              style={{ backgroundColor: "rgba(255, 225, 0, 0.2)" }}
            />
            <Camera className="w-16 h-16 relative z-10" style={{ color: "var(--primary-text)" }} />
          </div>

          <h1
            className="text-3xl md:text-7xl font-bold mb-4 md:mb-6 leading-tight"
            style={{ color: "var(--primary-text)" }}
          >
            מנהיגות תחת העדשה
          </h1>

          <p
            className="text-xl md:text-3xl mb-4 md:mb-6"
            style={{ color: "var(--secondary-text)", fontWeight: 300, letterSpacing: "0.02em" }}
          >
            תובנה בזמן אמת
          </p>

          <div
            className="flex items-center justify-center gap-2 md:gap-3 text-base md:text-xl mb-8 md:mb-12"
            style={{ color: "var(--secondary-text)" }}
          >
            <Star className="w-6 h-6" style={{ color: "var(--action-color)" }} />
            <span>כל צילום הוא מבט. כל תשובה – מראה.</span>
            <Star className="w-6 h-6" style={{ color: "var(--action-color)" }} />
          </div>
        </div>

        {/* Track cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {TRACKS.map(({ number, title, subtitle, description, Icon, color, startPage, available }) => (
            <div
              key={number}
              className="elegant-shadow border-0 bg-white/90 backdrop-blur-sm rounded-2xl hover:scale-105 smooth-transition"
            >
              <div className="p-8 text-center flex flex-col h-full">
                <div
                  className="w-20 h-20 mx-auto mb-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: color }}
                >
                  <Icon className="w-10 h-10" style={{ color: "var(--primary-text)" }} />
                </div>
                <h2 className="text-2xl font-bold mb-1" style={{ color: "var(--primary-text)" }}>
                  {title}
                </h2>
                <p className="text-sm font-medium mb-3" style={{ color: "var(--secondary-text)" }}>
                  {subtitle}
                </p>
                <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: "var(--secondary-text)" }}>
                  {description}
                </p>
                {available ? (
                  <Link to={startPage}>
                    <button
                      className="w-full py-5 text-base font-semibold rounded-xl flex items-center justify-center gap-2"
                      style={{ backgroundColor: "var(--action-color)", color: "var(--primary-text)" }}
                    >
                      התחל
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                  </Link>
                ) : (
                  <button
                    disabled
                    className="w-full py-5 text-base font-semibold rounded-xl border-2"
                    style={{ color: "var(--secondary-text)", borderColor: "var(--border-color)" }}
                  >
                    בקרוב
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Secondary nav buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link to="/AboutInstructor">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-medium"
              style={{ borderColor: "var(--border-color)", color: "var(--secondary-text)", background: "white" }}
            >
              <User className="w-4 h-4" />
              על המנחה
            </button>
          </Link>
          <Link to="/Dashboard">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-medium"
              style={{ borderColor: "var(--border-color)", color: "var(--secondary-text)", background: "white" }}
            >
              <LayoutDashboard className="w-4 h-4" />
              דשבורד למנחים
            </button>
          </Link>
          <Link to="/programoverview">
            <button
              className="flex items-center gap-2 px-6 py-3 rounded-xl border-2 font-medium"
              style={{ borderColor: "var(--border-color)", color: "var(--secondary-text)", background: "white" }}
            >
              <BookOpen className="w-4 h-4" />
              סקירת התוכנית (PDF)
            </button>
          </Link>
        </div>

        {/* Footer quote */}
        <div className="text-center">
          <p className="text-base md:text-xl italic mb-2" style={{ color: "var(--secondary-text)" }}>
            "כל צילום הוא מבט. כל תשובה – מראה."
          </p>
          <a
            href="https://iddolavie.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-base md:text-lg font-semibold hover:underline"
            style={{ color: "var(--primary-text)" }}
          >
            עדו לביא
          </a>
          <p className="mt-4 text-sm" style={{ color: "var(--secondary-text)" }}>
            © כל הזכויות שמורות
          </p>
        </div>

      </div>
    </div>
  );
}
