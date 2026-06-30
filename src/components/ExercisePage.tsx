import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, Image, CheckCircle, Loader2, Sun, Zap, Layers } from "lucide-react";
import { type ExerciseConfig, GALLERY_IMAGES } from "../lib/data";
import { saveExercise, getExercise } from "../lib/storage";

interface Props {
  config: ExerciseConfig;
  nextPath: string;
}

const TRACK_CONFIG = {
  1: { title: "מנהיגות רואה",   Icon: Camera,  color: "rgba(255, 225, 0, 0.25)" },
  2: { title: "מנהיגות פועלת",  Icon: Zap,     color: "rgba(194, 221, 233, 0.5)" },
  3: { title: "מנהיגות יוצרת",  Icon: Layers,  color: "rgba(16, 185, 129, 0.15)" },
} as const;

const QUOTES_BY_EXERCISE: Record<number, { text: string; author: string }[]> = {
  1: [
    { text: "המנהיג הטוב ביותר הוא זה שבוחר אנשים טובים ולא מתערב להם.", author: "תיאודור רוזוולט" },
    { text: "כשאתה מנהיג, ההצלחה היא לגדל אחרים.", author: "ק וולש" },
    { text: "נוכחות אמיתית היא לא להיות בכל מקום, אלא להיות שם כשזה חשוב.", author: "מרשל גולדסמית" },
    { text: "תפקיד המנהיג הוא ליצור עוד מנהיגים, לא עוקבים.", author: "ראלף ניידר" },
  ],
  2: [
    { text: "שמור על הדבר החשוב כדבר החשוב ביותר.", author: "סטיבן קאווי" },
    { text: "אין טעם לעשות ביעילות דבר שלא צריך לעשות בכלל.", author: "פיטר דרוקר" },
    { text: "אנשים מאוד מצליחים אומרים לא כמעט לכל דבר.", author: "וורן באפט" },
    { text: "פוקוס הוא לומר לא לדברים טובים כדי לפנות מקום למצוינים.", author: "סטיב ג'ובס" },
  ],
  3: [
    { text: "פגיעות היא לא חולשה, היא אומץ.", author: "ברנה בראון" },
    { text: "מה שלא מביאים לאור - שולט בנו.", author: "קרל יונג" },
    { text: "הפיל בחדר לא נעלם אם מתעלמים ממנו - הוא רק גדל.", author: "" },
    { text: "אמון נבנה משיחות אמיתיות, לא משיחות נוחות.", author: "" },
  ],
  4: [
    { text: "צוות מנצח הוא לא אוסף של הטובים ביותר, אלא אלה שעובדים הכי טוב יחד.", author: "ריד הופמן" },
    { text: "מבנה טוב מאפשר לאנשים להצליח, מבנה רע מונע מהם.", author: "פיטר דרוקר" },
  ],
  5: [
    { text: "עשה קודם את הדברים החשובים ביותר – ואת הדברים האחרים אל תעשה בכלל.", author: "גתה" },
    { text: "מי שמנסה להגן על הכל, לא מגן על כלום.", author: "סון דזה" },
  ],
  6: [
    { text: "הסימן לביטחון עצמי הוא לא היעדר פחד, אלא היכולת להודות בטעויות וללמוד מהן.", author: "אדם גרנט" },
  ],
  7: [
    { text: "למדתי שאומץ אינו היעדר פחד, אלא הניצחון עליו.", author: "נלסון מנדלה" },
    { text: "שתיקה היא הצל המאיים ביותר על חדשנות וביצועים בצוות.", author: "איימי אדמונדסון" },
    { text: "בלי ביטחון פסיכולוגי, אנשים לא יחשפו את הצללים של הארגון.", author: "איימי אדמונדסון" },
  ],
  8: [
    { text: "ביצוע הוא הדיסציפלינה של חיבור האסטרטגיה למציאות.", author: "לורנס בוסיידי" },
    { text: "מנהיגות היא לא רק חזון, היא היכולת להושיב את האנשים הנכונים בכיסאות הנכונים.", author: "" },
    { text: "עדיף 'עשוי' על 'מושלם'.", author: "שריל סנדברג" },
  ],
  9: [
    { text: "אם אתה יכול לחלום על זה, אתה יכול לעשות את זה.", author: "וולט דיסני" },
    { text: "דמיון חשוב יותר מידע. ידע הוא מוגבל, דמיון מקיף את העולם.", author: "אלברט איינשטיין" },
    { text: "אמנות היא חיסול המיותר.", author: "פבלו פיקאסו" },
  ],
  10: [
    { text: "אם משהו מספיק חשוב, אתה צריך לעשות אותו גם אם הסיכויים נגדך.", author: "אילון מאסק" },
    { text: "העיקר הוא לשמור על העיקר כעיקר.", author: "סטיבן קובי" },
    { text: "המיקוד הוא המטבע של המנהיג. אל תבזבז אותו על דברים זניחים.", author: "רובין שארמה" },
  ],
  11: [
    { text: "אי אפשר לחיות בלי להיכשל במשהו, אלא אם כן אתה חי בזהירות כזו שמוטב היה שלא חיית בכלל.", author: "ג'יי קיי רולינג" },
    { text: "הזמן שלך מוגבל, אל תבזבז אותו בלחיות חיים של מישהו אחר.", author: "סטיב ג'ובס" },
    { text: "הבושה מתה כשהיא נחשפת לאור.", author: "" },
  ],
  12: [
    { text: "יצירתיות דורשת אומץ.", author: "הנרי מאטיס" },
    { text: "גאונות היא אחוז אחד של השראה ותשעים ותשעה אחוזים של זיעה.", author: "תומאס אדיסון" },
    { text: "כדי להיות בלתי ניתן להחלפה, אדם חייב תמיד להיות שונה.", author: "קוקו שאנל" },
    { text: "המוח שלך נועד לייצר רעיונות, לא לאחסן אותם.", author: "דייוויד אלן" },
  ],
};

const WEEKLY_TOOLS: Record<number, string> = {
  1: '"מה רמת הנוכחות הניהולית שלי - האם אני מצליח לשמור על איזון להיות נוכח ברמה שנכונה לצוות שלי"',
  2: '"מה בפוקוס שלי עכשיו – ומה אני מאפשר להישאר מטושטש? האם סדרי העדיפויות שלי משרתים את המטרה?"',
  3: '"מה הדבר אחד שקשה לנו להגיד בקול רם?" – ותן מקום לצללים.',
  4: '"האם הפריים שבניתי היום שירת את המטרה? אילו שינויים בקומפוזיציה ישרתו אותי טוב יותר מחר?"',
  5: '"האם אני מודע להתמודדות המרכזית שלי ופועל למסגר אותה בגבולות שטובים לי?"',
  6: '"מה בפוקוס שלי ברגע זה – ומה אני בוחר להשאיר מחוץ לפריים? האם הפוקוס הזה משרת את המטרה?"',
  7: '"מה הצל שאני מביא לחדר? האם הפחדים שלי משפיעים על ההחלטות שאני עומד לקבל?"',
  8: '"האם הפריים שבניתי היום שירת את המטרה? אילו שינויים בקומפוזיציה ישרתו אותי טוב יותר מחר?"',
  9: '"האם הפעולות שאני עושה היום מקרבות אותי לחזון שלי – או שאני מתנהל בתגובה לשגרה בלבד?"',
  10: '"מה בפוקוס שלי ברגע זה – ומה אני בוחר להשאיר מחוץ לפריים? האם הפוקוס הזה משרת את החזון שלי?"',
  11: '"מה הצל שחוסם אותי כאן? האם זה פחד ישן שחוזר – ואיך אני בוחר להפיג את הפחד?"',
  12: '"האם זו פעולה יצירתית שמקדמת את החזון – או תגובה אוטומטית למציאות? מה הקומפוזיציה החדשה שאני בוחר לבנות?"',
};

export default function ExercisePage({ config, nextPath }: Props) {
  const navigate = useNavigate();
  const track = TRACK_CONFIG[config.trackNumber];
  const TrackIcon = track.Icon;

  const [tab, setTab] = useState<"capture" | "gallery">("capture");
  const [preview, setPreview] = useState<string | null>(null);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [reflection, setReflection] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = getExercise(config.number);
    if (saved) {
      setPreview(saved.photoUrl);
      setPhotoUrl(saved.photoUrl);
      setReflection(saved.reflectionText);
      if (saved.reflectionText) setSubmitted(true);
    }
    setLoading(false);
  }, [config.number]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      const url = ev.target?.result as string;
      setPreview(url);
      setPhotoUrl(url);
    };
    reader.readAsDataURL(file);
    setTab("capture");
  }

  function handleGallerySelect(url: string) {
    setPreview(url);
    setPhotoUrl(url);
    setTab("capture");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!photoUrl) { alert("נא להעלות תמונה"); return; }
    if (!reflection.trim()) { alert("נא לכתוב את המחשבות שלך"); return; }

    setSubmitting(true);

    saveExercise({
      exerciseNum: config.number,
      photoUrl,
      reflectionText: reflection,
      aiInsight: "",
      createdDate: new Date().toISOString(),
      shareConsent: true,
    });

    setSubmitting(false);
    setSubmitted(true);
  }

  const quote = (QUOTES_BY_EXERCISE[config.number] ?? QUOTES_BY_EXERCISE[1])[0];
  const weeklyTool = WEEKLY_TOOLS[config.number] ?? "";
  const isLastExercise = nextPath.toLowerCase().includes("result");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-12 h-12 animate-spin" style={{ color: "var(--action-color)" }} />
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 py-12">
      <div className="w-full max-w-4xl mx-auto animate-fade-in-up">

        {/* Track indicator */}
        <div className="mb-8">
          <div
            className="flex items-center gap-3 px-5 py-3 rounded-xl elegant-shadow border border-gray-100"
            style={{ background: "rgba(255,255,255,0.8)", backdropFilter: "blur(8px)", width: "fit-content" }}
          >
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: track.color }}
            >
              <TrackIcon className="w-5 h-5" style={{ color: "var(--primary-text)" }} />
            </div>
            <div>
              <p className="text-xs font-medium" style={{ color: "var(--secondary-text)" }}>
                שלב {config.trackNumber} מתוך 3
              </p>
              <h2 className="text-lg font-bold leading-tight" style={{ color: "var(--primary-text)" }}>
                {track.title}
              </h2>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div className="text-center mb-12">
          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6"
            style={{ backgroundColor: config.iconBg }}
          >
            <TrackIcon className="w-10 h-10" style={{ color: config.iconColor }} />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "var(--primary-text)" }}>
            {config.title}
          </h1>
          <p className="text-2xl mb-6" style={{ color: "var(--secondary-text)" }}>
            {config.subtitle}
          </p>
        </div>

        {/* Concept card */}
        <div className="elegant-shadow border-0 bg-white/90 backdrop-blur-sm rounded-2xl mb-8">
          <div className="px-6 pt-6 pb-2">
            <h2 className="flex items-center gap-2 text-2xl font-bold" style={{ color: "var(--primary-text)" }}>
              <Sun className="w-6 h-6" style={{ color: "var(--action-color)" }} />
              רעיון מרכזי
            </h2>
          </div>
          <div className="px-6 pb-6 space-y-4 text-lg">
            <p style={{ color: "var(--primary-text)" }}>
              <strong>בצילום</strong> {config.conceptIntro}
            </p>
            <div className="space-y-3 pr-4">
              {config.concept.map((c, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0 mt-0.5">{c.icon}</span>
                  <div style={{ color: "var(--primary-text)" }}>
                    <strong>{c.title}</strong> {c.desc}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 p-6 rounded-xl" style={{ backgroundColor: "rgba(194, 221, 233, 0.3)" }}>
              <p className="font-semibold mb-3" style={{ color: "var(--primary-text)" }}>
                בניהול זה בדיוק אותו הדבר:
              </p>
              <ul className="space-y-2" style={{ color: "var(--primary-text)" }}>
                {config.managementParallel.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Exercise card */}
        <div className="elegant-shadow border-0 bg-white/90 backdrop-blur-sm rounded-2xl mb-8">
          <div className="px-6 pt-6 pb-2">
            <h2 className="flex items-center gap-2 text-2xl font-bold" style={{ color: "var(--primary-text)" }}>
              <Camera className="w-6 h-6" style={{ color: "var(--action-color)" }} />
              התרגיל שלך
            </h2>
          </div>
          <div className="px-6 pb-6">

            {/* Main question */}
            <div className="mb-8 p-6 rounded-xl" style={{ backgroundColor: "rgba(255, 225, 0, 0.1)" }}>
              <p className="text-2xl leading-relaxed font-semibold mb-4" style={{ color: "var(--primary-text)" }}>
                {config.mainQuestion.split("\n")[0]}
              </p>
              {config.mainQuestion.split("\n").slice(1).map((line, i) => (
                <p key={i} className="text-lg" style={{ color: "var(--primary-text)" }}>{line}</p>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Photo section */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0"
                    style={{ backgroundColor: "var(--action-color)", color: "var(--primary-text)" }}
                  >
                    📷
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: "var(--primary-text)" }}>
                    {config.photoPrompt}
                  </h3>
                </div>

                {config.cameraTip && (
                  <div className="p-4 mb-3 rounded-xl" style={{ backgroundColor: "rgba(194, 221, 233, 0.2)" }}>
                    <p className="text-sm mb-3">
                      <strong>💡 טיפ טכני:</strong> {config.cameraTip}
                    </p>
                    {config.number === 1 && (
                      <div className="flex items-start gap-3 text-sm mb-3">
                        <img
                          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/68f778068ddb2fb929778902/5f9699e21_.jpg"
                          alt="אייקון חשיפה"
                          className="w-12 h-auto rounded border border-gray-300 flex-shrink-0"
                        />
                        <p>תראה אייקון כזה - גרור אותו כדי להאיר או להכהות את התמונה</p>
                      </div>
                    )}
                    {config.cameraTip.includes("אנדרואיד") && (
                      <p className="text-sm">
                        <strong>באנדרואיד:</strong> גרור ימינה/שמאלה<br />
                        <strong>באייפון:</strong> גרור למעלה/למטה
                      </p>
                    )}
                  </div>
                )}

                {/* Tab buttons */}
                <div className="flex gap-3 mb-4">
                  {(["capture", "gallery"] as const).map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTab(t)}
                      className={`flex-1 py-3 rounded-xl border-2 flex items-center justify-center gap-2 font-semibold transition ${
                        tab === t ? "border-yellow-400 bg-yellow-50" : "border-gray-200 bg-white"
                      }`}
                      style={{ color: tab === t ? "var(--primary-text)" : "var(--secondary-text)" }}
                    >
                      {t === "capture" ? <><Camera className="w-5 h-5" />צלם / העלה</> : <><Image className="w-5 h-5" />בחר מגלריה</>}
                    </button>
                  ))}
                </div>

                {/* Tab content */}
                {tab === "capture" ? (
                  preview ? (
                    <div className="relative">
                      <img src={preview} alt="photo" className="w-full aspect-square object-contain rounded-xl bg-gray-100" />
                      {photoUrl && (
                        <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" />
                          <span className="text-sm">נשמר</span>
                        </div>
                      )}
                      <label className="absolute bottom-2 left-2 cursor-pointer">
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                        <div className="px-4 py-2 bg-black/60 hover:bg-black/80 text-white rounded-md flex items-center gap-2">
                          <Camera className="w-4 h-4" />
                          <span>צלם שוב</span>
                        </div>
                      </label>
                    </div>
                  ) : (
                    <label className="relative w-full">
                      <input type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                      <div className="w-full py-8 border-2 border-dashed rounded-lg flex flex-col items-center justify-center hover:bg-gray-50 cursor-pointer gap-1">
                        <div className="flex items-center">
                          <Camera className="w-6 h-6 ml-2" />
                          <span>צלם או בחר תמונה</span>
                        </div>
                        <span className="text-xs" style={{ color: "var(--secondary-text)" }}>מהמצלמה או מהגלריה שלך</span>
                      </div>
                    </label>
                  )
                ) : (
                  preview ? (
                    <div className="relative">
                      <img src={preview} alt="photo" className="w-full aspect-square object-contain rounded-xl bg-gray-100" />
                      <div className="absolute top-2 left-2 bg-green-500 text-white px-3 py-1 rounded-full flex items-center gap-1">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm">נבחר</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => { setPreview(null); setPhotoUrl(null); }}
                        className="absolute bottom-2 left-2 px-4 py-2 bg-black/60 hover:bg-black/80 text-white rounded-md flex items-center gap-2"
                      >
                        <Image className="w-4 h-4" />
                        <span>בחר תמונה אחרת</span>
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm mb-2" style={{ color: "var(--secondary-text)" }}>בחר תמונה מתוך האוסף:</p>
                      <div className="grid grid-cols-4 gap-2">
                        {GALLERY_IMAGES.map((url, i) => (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleGallerySelect(url)}
                            className="aspect-square rounded-lg overflow-hidden border-2 border-transparent hover:border-yellow-400 transition"
                          >
                            <img src={url} alt={`תמונה ${i + 1}`} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )
                )}
              </div>

              {/* Reflection */}
              {preview && (
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold flex-shrink-0"
                      style={{ backgroundColor: "var(--action-color)", color: "var(--primary-text)" }}
                    >
                      ✍️
                    </div>
                    <div>
                      <h3 className="text-xl font-bold" style={{ color: "var(--primary-text)" }}>
                        עכשיו חשוב על זה:
                      </h3>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4 text-lg" style={{ color: "var(--primary-text)" }}>
                    {config.reflectionPrompts.map((p, i) => <p key={i}>{p}</p>)}
                  </div>
                  <p className="text-lg font-semibold mb-3" style={{ color: "var(--primary-text)" }}>כתוב את המחשבות שלך:</p>
                  <textarea
                    value={reflection}
                    onChange={e => setReflection(e.target.value)}
                    placeholder="שתף את המחשבות והתובנות שלך מהתרגיל..."
                    rows={5}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl text-lg resize-y focus:outline-none focus:border-gray-400"
                    style={{ direction: "rtl", fontFamily: "inherit", color: "var(--primary-text)" }}
                  />
                </div>
              )}

              {/* Submit / Next button */}
              {!submitted ? (
                <button
                  type="submit"
                  disabled={!photoUrl || !reflection.trim() || submitting}
                  className="w-full mt-8 py-8 text-xl font-bold rounded-xl flex items-center justify-center gap-3"
                  style={{
                    backgroundColor: photoUrl && reflection.trim() ? "var(--action-color)" : "#e5e7eb",
                    color: "var(--primary-text)",
                    cursor: photoUrl && reflection.trim() ? "pointer" : "not-allowed",
                  }}
                >
                  {submitting ? (
                    <><Loader2 className="w-6 h-6 ml-3 animate-spin" />מעבד את התרגיל...</>
                  ) : (
                    <>{isLastExercise ? "לסיכום ✨" : "לאלמנט הבא"}</>
                  )}
                </button>
              ) : (
                isLastExercise ? (
                  <div className="flex gap-3 mt-8">
                    <button
                      type="button"
                      onClick={() => navigate("/")}
                      className="flex-1 py-6 text-lg font-bold rounded-xl border-2"
                      style={{ borderColor: "var(--border-color)", background: "white", color: "var(--primary-text)", cursor: "pointer" }}
                    >
                      🏠 דף הבית
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate(nextPath)}
                      className="flex-[2] py-6 text-lg font-bold rounded-xl flex items-center justify-center gap-2"
                      style={{ backgroundColor: "var(--action-color)", color: "var(--primary-text)", cursor: "pointer" }}
                    >
                      ✨ לסיכום המלא
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => navigate(nextPath)}
                    className="w-full mt-8 py-8 text-xl font-bold rounded-xl flex items-center justify-center gap-3"
                    style={{ backgroundColor: "var(--action-color)", color: "var(--primary-text)", cursor: "pointer" }}
                  >
                    לאלמנט הבא
                  </button>
                )
              )}
            </form>
          </div>
        </div>

        {/* Weekly tool card */}
        {submitted && weeklyTool && (
          <div className="elegant-shadow border-0 rounded-2xl mb-8" style={{ background: "linear-gradient(135deg, #fefce8, #fef9c3)" }}>
            <div className="px-6 pt-6 pb-2">
              <h3 className="text-xl font-bold" style={{ color: "var(--primary-text)" }}>🎁 כלי לשבוע הקרוב</h3>
            </div>
            <div className="px-6 pb-6">
              <p className="text-lg leading-relaxed mb-4" style={{ color: "var(--primary-text)" }}>
                השבוע, <strong>לפני כל החלטה או פגישה חשובה</strong>, עצור ושאל את עצמך:
              </p>
              <p className="text-xl font-semibold p-4 rounded-xl bg-white/60" style={{ color: "var(--primary-text)" }}>
                {weeklyTool}
              </p>
            </div>
          </div>
        )}

        {/* Quote */}
        {quote && (
          <div className="elegant-shadow border-0 bg-white/90 backdrop-blur-sm rounded-2xl mb-8">
            <div className="px-6 pb-6 pt-6">
              <div className="border-r-4 pr-4" style={{ borderColor: "var(--action-color)" }}>
                <p className="text-base italic leading-relaxed" style={{ color: "var(--secondary-text)" }}>
                  "{quote.text}"
                </p>
                {quote.author && (
                  <p className="text-sm font-semibold mt-1" style={{ color: "var(--primary-text)" }}>
                    — {quote.author}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center py-6 mt-4" style={{ color: "var(--secondary-text)", fontSize: "0.85rem" }}>
          © כל הזכויות שמורות
        </div>

      </div>
    </div>
  );
}
