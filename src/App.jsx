import { useEffect, useRef, useState } from 'react';

const positions = ['שוער', 'בלם', 'מגן ימני', 'מגן שמאלי', 'קשר אחורי', 'קשר מרכזי', 'קשר התקפי', 'כנף ימני', 'כנף שמאלי', 'חלוץ'];
const goals = ['טכניקה', 'מהירות', 'סיבולת', 'כוח'];
const levels = ['מתחיל', 'בינוני', 'מתקדם'];
const rank = { מתחיל: 1, בינוני: 2, מתקדם: 3 };
const allPositions = positions;
const drills = [
  { id: 'warm', title: 'חימום דינמי עם כדור', type: 'הכנה', minutes: 8, level: 'מתחיל', goals, positions: allPositions, text: 'הנעת מפרקים, ריצה קלה ונגיעות קצרות בכדור.' },
  { id: 'first-touch', title: 'קבלה וסריקה לפני מסירה', type: 'טכניקה', minutes: 12, level: 'מתחיל', goals: ['טכניקה'], positions: ['קשר אחורי', 'קשר מרכזי', 'קשר התקפי', 'מגן ימני', 'מגן שמאלי'], text: 'סרוק מעבר לכתף, פתח גוף וקבל לכיוון הפעולה הבאה.' },
  { id: 'dribble', title: 'כדרור ושינויי כיוון', type: 'טכניקה', minutes: 12, level: 'מתחיל', goals: ['טכניקה', 'מהירות'], positions: ['כנף ימני', 'כנף שמאלי', 'חלוץ', 'קשר התקפי', 'מגן ימני', 'מגן שמאלי'], text: 'התקדם בין סמנים, החלף קצב וגע בכדור בשתי הרגליים.' },
  { id: 'passing', title: 'מסירות בקצב משתנה', type: 'טכניקה', minutes: 10, level: 'מתחיל', goals: ['טכניקה'], positions: ['שוער', 'בלם', 'מגן ימני', 'מגן שמאלי', 'קשר אחורי', 'קשר מרכזי', 'קשר התקפי'], text: 'עבוד בזוגות: שתי נגיעות, נגיעה אחת ואז מסירה לרגל הרחוקה.' },
  { id: 'sprint', title: 'האצות קצרות 10–20 מטר', type: 'מהירות', minutes: 14, level: 'בינוני', goals: ['מהירות'], positions: allPositions, text: 'בצע האצות חדות עם מנוחה מלאה בין חזרה לחזרה.' },
  { id: 'reaction', title: 'תגובה ויציאה לכדור', type: 'מהירות', minutes: 12, level: 'בינוני', goals: ['מהירות', 'טכניקה'], positions: ['שוער', 'בלם', 'מגן ימני', 'מגן שמאלי', 'קשר אחורי', 'קשר מרכזי'], text: 'התחל מעמידה ניטרלית וצא לכיוון שהמאמן מסמן.' },
  { id: 'intervals', title: 'ריצות אינטרוולים', type: 'סיבולת', minutes: 18, level: 'בינוני', goals: ['סיבולת'], positions: allPositions, text: 'החלף בין קטעי ריצה מהירים לקצב התאוששות נשלט.' },
  { id: 'shuttle', title: 'ריצות שינוי כיוון', type: 'סיבולת', minutes: 16, level: 'בינוני', goals: ['סיבולת', 'מהירות'], positions: ['שוער', 'בלם', 'מגן ימני', 'מגן שמאלי', 'קשר אחורי', 'קשר מרכזי', 'קשר התקפי'], text: 'רוץ בין נקודות, האט בשליטה והאץ מחדש בלי לאבד יציבה.' },
  { id: 'strength', title: 'כוח רגליים ומשקל גוף', type: 'כוח', minutes: 16, level: 'מתחיל', goals: ['כוח'], positions: allPositions, text: 'סקוואט, לאנג׳, גשר ותרגילי ליבה בטווח תנועה נוח.' },
  { id: 'keeper', title: 'קליטה וניתור לשוער', type: 'שוערים', minutes: 16, level: 'מתחיל', goals: ['טכניקה', 'מהירות'], positions: ['שוער'], text: 'תרגל עמידת מוצא, קליטת כדור וניתור לצדדים בהדרגה.' },
  { id: 'keeper-feet', title: 'משחק רגל לשוער', type: 'שוערים', minutes: 14, level: 'בינוני', goals: ['טכניקה'], positions: ['שוער'], text: 'קבלה תחת לחץ, מסירה קצרה והעברת משחק לרגל הרחוקה.' },
  { id: 'finish', title: 'סיומת לשער משתי רגליים', type: 'סיומת', minutes: 15, level: 'בינוני', goals: ['טכניקה', 'מהירות'], positions: ['חלוץ', 'כנף ימני', 'כנף שמאלי', 'קשר התקפי'], text: 'קבל בתנועה וסיים בנגיעה או שתיים, פעם בכל צד.' },
  { id: 'cross', title: 'הרמה ותנועה לרחבה', type: 'טכניקה', minutes: 14, level: 'בינוני', goals: ['טכניקה'], positions: ['מגן ימני', 'מגן שמאלי', 'כנף ימני', 'כנף שמאלי'], text: 'הרם אחרי נגיעה קדימה ותרגל מסירות לאזורי מטרה שונים.' },
  { id: 'aerial', title: 'תזמון ונגיחות', type: 'הגנה', minutes: 12, level: 'בינוני', goals: ['כוח', 'טכניקה'], positions: ['שוער', 'בלם', 'חלוץ'], text: 'התמקד בתזמון, מיקום הגוף ונחיתה בטוחה.' },
  { id: 'recovery', title: 'שחרור ותנועתיות', type: 'התאוששות', minutes: 10, level: 'מתחיל', goals, positions: allPositions, text: 'הליכה קלה, נשימה ותנועתיות עדינה ללא כאב.' },
];
const defaultProfile = { position: 'קשר מרכזי', level: 'בינוני', goal: 'טכניקה', days: 4, players: 1 };
const navigation = [
  { id: 'home', label: 'סקירה' },
  { id: 'plan', label: 'תוכנית אימונים' },
  { id: 'library', label: 'ספריית תרגילים' },
  { id: 'progress', label: 'התקדמות' },
];

function stored(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
}

function todayKey() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}


const positionTraining = {
  'שוער': {
    'טכניקה': ['עמידת מוצא וקליטת כדור', 'ניתור והדיפת כדורים לצדדים', 'משחק רגל ופתיחת התקפה'],
    'מהירות': ['צעדי הכנה ותגובה לבעיטה', 'יציאה מהירה לכדור עומק', 'תנועה מהירה בין הקורות'],
    'סיבולת': ['תנועה רציפה בין הקורות', 'סבבי תגובה והתאוששות', 'תנועה קדימה ואחורה לאורך הרחבה'],
    'כוח': ['חיזוק רגליים לניתור', 'יציבות ליבה וכתפיים', 'נחיתה בטוחה ובלימה']
  },
  'בלם': {
    'טכניקה': ['הגנה על קו המסירה וחילוץ', 'תזמון תיקול ויירוט', 'מסירה קדימה ושבירת לחץ'],
    'מהירות': ['צעדי צד מול חלוץ', 'סיבוב ורדיפה אחרי כדור עומק', 'האצה לסגירת שטח'],
    'סיבולת': ['שמירת קו הגנה בתנועה', 'יציאה וחזרה לקו', 'ריצות כיסוי בין מרכז לאגף'],
    'כוח': ['מאבקי גוף מבוקרים', 'יציבות ושיווי משקל בהגנה', 'חיזוק רגליים וקפיצה לכדור גובה']
  },
  'מגן ימני': {
    'טכניקה': ['הגנה מול שחקן כנף', 'הרמה מדויקת מהאגף הימני', 'קבלת כדור ויציאה קדימה'],
    'מהירות': ['חפיפה והאצה לאורך הקו', 'חזרה מהירה לעמדת הגנה', 'שינויי כיוון באגף'],
    'סיבולת': ['עליות וירידות לאורך הקו', 'ריצות חפיפה במקטעים', 'מעבר מהתקפה להגנה'],
    'כוח': ['כוח מתפרץ בצעד הראשון', 'חיזוק רגליים ליציבות', 'מאבק כתף מול שחקן כנף']
  },
  'מגן שמאלי': {
    'טכניקה': ['הגנה מול שחקן כנף', 'הרמה מדויקת מהאגף השמאלי', 'קבלת כדור ויציאה קדימה'],
    'מהירות': ['חפיפה והאצה לאורך הקו', 'חזרה מהירה לעמדת הגנה', 'שינויי כיוון באגף'],
    'סיבולת': ['עליות וירידות לאורך הקו', 'ריצות חפיפה במקטעים', 'מעבר מהתקפה להגנה'],
    'כוח': ['כוח מתפרץ בצעד הראשון', 'חיזוק רגליים ליציבות', 'מאבק כתף מול שחקן כנף']
  },
  'קשר אחורי': {
    'טכניקה': ['סריקה לפני קבלת כדור', 'מסירה בנגיעה תחת לחץ', 'חטיפה וסגירת קו מסירה'],
    'מהירות': ['תגובה לכדור שני', 'סיבוב מהיר ויציאה קדימה', 'סגירת שטח בין הקווים'],
    'סיבולת': ['תנועה מצד לצד מול הכדור', 'תמיכה בהגנה ובהתקפה', 'לחץ וחזרה לעמדה'],
    'כוח': ['יציבות במאבק במרכז', 'חיזוק ליבה לשמירת כדור', 'כוח רגליים לשינויי כיוון']
  },
  'קשר מרכזי': {
    'טכניקה': ['סריקה וקבלת כדור בחצי סיבוב', 'מסירות עומק ושינוי צד', 'שליטה בכדור תחת לחץ'],
    'מהירות': ['סיבוב ויציאה לשטח פנוי', 'תגובה לכדור חוזר', 'האצה אחרי מסירה'],
    'סיבולת': ['תנועה לתמיכה בכל אזורי המגרש', 'ריצות קו לקו', 'לחץ והתמקמות מחדש'],
    'כוח': ['שמירת כדור במגע', 'יציבות ליבה ואגן', 'כוח רגליים לשינויי קצב']
  },
  'קשר התקפי': {
    'טכניקה': ['קבלת כדור בין הקווים', 'מסירת עומק לחלוץ', 'סיבוב מהיר ובעיטה לשער'],
    'מהירות': ['תנועה לשטח מאחורי ההגנה', 'האצה אחרי הטעיה', 'תגובה לכדור חוזר ברחבה'],
    'סיבולת': ['תנועה בין קישור להתקפה', 'לחץ על בלמי היריב', 'ריצות תמיכה והצטרפות לרחבה'],
    'כוח': ['יציבות עם הגב לשער', 'כוח מתפרץ בצעד ראשון', 'שיווי משקל לפני בעיטה']
  },
  'כנף ימני': {
    'טכניקה': ['אחד על אחד באגף ימין', 'כדרור פנימה ובעיטה', 'הרמה תוך כדי תנועה'],
    'מהירות': ['האצה לאורך הקו', 'הטעיה ויציאה מהמקום', 'ריצה לשטח מאחורי המגן'],
    'סיבולת': ['ספרינטים חוזרים באגף', 'לחץ על המגן וחזרה', 'תנועה לעומק לאורך המשחק'],
    'כוח': ['כוח מתפרץ בצעד ראשון', 'יציבות במגע עם מגן', 'חיזוק רגליים לשינויי כיוון']
  },
  'כנף שמאלי': {
    'טכניקה': ['אחד על אחד באגף שמאל', 'כדרור פנימה ובעיטה', 'הרמה תוך כדי תנועה'],
    'מהירות': ['האצה לאורך הקו', 'הטעיה ויציאה מהמקום', 'ריצה לשטח מאחורי המגן'],
    'סיבולת': ['ספרינטים חוזרים באגף', 'לחץ על המגן וחזרה', 'תנועה לעומק לאורך המשחק'],
    'כוח': ['כוח מתפרץ בצעד ראשון', 'יציבות במגע עם מגן', 'חיזוק רגליים לשינויי כיוון']
  },
  'חלוץ': {
    'טכניקה': ['סיומת בנגיעה מתוך הרחבה', 'תנועה לקבלה בין הבלמים', 'הטעיה ובעיטה לשתי הפינות'],
    'מהירות': ['תזמון ריצה מעבר לקו ההגנה', 'האצה לשטח אחרי מסירה', 'תגובה לכדור חוזר'],
    'סיבולת': ['לחץ על בלמי היריב', 'תנועה לרוחב קו ההגנה', 'ריצות עומק חוזרות'],
    'כוח': ['שמירת כדור עם הגב לשער', 'יציבות במאבק עם בלם', 'כוח מתפרץ לניתור ולסיומת']
  }
};

const goalDescriptions = {
  'טכניקה': 'התמקד באיכות המגע, דיוק וביצוע נכון לפני שמגבירים קצב.',
  'מהירות': 'בצע חזרות קצרות ומהירות עם מנוחה מספקת כדי לשמור על איכות.',
  'סיבולת': 'עבוד במקטעים רציפים ומבוקרים, ושמור על קצב אחיד לאורך כל הסבב.',
  'כוח': 'בצע תנועות מבוקרות עם טכניקה טובה, בלי להוסיף עומס שמפריע לשליטה.'
};

function makeProgram(profile) {
  const warm = drills.find((drill) => drill.id === 'warm');
  const recovery = drills.find((drill) => drill.id === 'recovery');
  const roleDrills = positionTraining[profile.position] || positionTraining['קשר מרכזי'];
  const goal = goals.includes(profile.goal) ? profile.goal : 'טכניקה';
  const level = levels.includes(profile.level) ? profile.level : 'מתחיל';
  const playerCount = Math.max(1, Number(profile.players) || 1);
  const levelDetails = {
    'מתחיל': { sets: '2 סבבים', reps: '6–8 חזרות', rest: 'מנוחה של 60–90 שניות בין סבבים', modifier: 'למד את התנועה בקצב איטי ומדויק.' },
    'בינוני': { sets: '3 סבבים', reps: '8–10 חזרות', rest: 'מנוחה של 45–60 שניות בין סבבים', modifier: 'הוסף קצב וקבל החלטה תוך כדי ביצוע.' },
    'מתקדם': { sets: '4 סבבים', reps: '10–12 חזרות', rest: 'מנוחה של 30–45 שניות בין סבבים', modifier: 'הוסף לחץ, הגבלת זמן וביצוע בשתי הרגליים.' }
  }[level];
  const groupFormat = playerCount === 1
    ? 'אימון אישי: בצע לבד מול שער, קיר או סמנים.'
    : playerCount <= 4
      ? `קבוצה של ${playerCount}: עבד בזוגות או בתורות, והחלף תפקיד בכל סבב.`
      : playerCount <= 8
        ? `קבוצה של ${playerCount}: התחלק לשתי קבוצות קטנות ועבוד בתחנות.`
        : `קבוצה של ${playerCount}: חלק לקבוצות של 3–4 שחקנים ובנה תחנות עם חילופים.`;
  const weeklyDays = Math.min(4, Math.max(2, Number(profile.days) || 3));
  const names = ['אימון עמדה וטכניקה', 'אימון מטרה וכושר', 'אימון מצבי משחק', 'אימון חיזוק ושיפור'];
  const positionExercises = roleDrills[goal];
  const weeklyPool = positionExercises.map((name) => ({ name, goal }));

  return Array.from({ length: weeklyDays }, (_, dayIndex) => {
    // Every workout stays focused on the selected goal and the chosen position.
    // Rotate the three role-specific drills to avoid repeating the same pair. 
    const chosen = [
      weeklyPool[(dayIndex * 2) % weeklyPool.length],
      weeklyPool[(dayIndex * 2 + 1) % weeklyPool.length]
    ];
    const specificDrills = chosen.map((item, drillIndex) => ({
      id: `custom-${profile.position}-${goal}-${level}-${playerCount}-${dayIndex}-${drillIndex}`,
      title: item.name,
      type: item.goal,
      minutes: item.goal === 'סיבולת' ? 14 : item.goal === 'כוח' ? 12 : 10,
      level,
      goals: [item.goal],
      positions: [profile.position],
      text: `${item.name}. ${goalDescriptions[item.goal]} ${levelDetails.modifier} ${groupFormat} ${levelDetails.sets}, ${levelDetails.reps}; ${levelDetails.rest}.`
    }));
    const selected = [warm, ...specificDrills, recovery];
    const unique = selected.filter((drill, itemIndex) => selected.findIndex((item) => item.id === drill.id) === itemIndex);
    return {
      id: `session-${profile.position}-${goal}-${level}-${playerCount}-${weeklyDays}-${dayIndex + 1}`,
      name: names[dayIndex] || `אימון ${dayIndex + 1}`,
      drills: unique,
      minutes: unique.reduce((sum, drill) => sum + drill.minutes, 0)
    };
  });
}

function lastSevenDays(log) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    return { key, short: new Intl.DateTimeFormat('he-IL', { weekday: 'short' }).format(date), day: date.getDate(), count: log.filter((item) => item.date === key).length, today: index === 6 };
  });
}

function App() {
  const [profile, setProfile] = useState(() => stored('playform-profile', defaultProfile));
  const [log, setLog] = useState(() => stored('playform-log', []));
  const [page, setPage] = useState('home');
  const [session, setSession] = useState(null);
  const [demoDrill, setDemoDrill] = useState(null);
  const [demoQueue, setDemoQueue] = useState([]);
  const [demoIndex, setDemoIndex] = useState(0);
  const [checked, setChecked] = useState([]);
  const [filter, setFilter] = useState('הכול');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState('');
  const program = makeProgram(profile);
  const week = lastSevenDays(log);
  const categories = ['הכול', ...new Set(drills.map((drill) => drill.type))];
  const doneToday = new Set(log.filter((item) => item.date === todayKey()).map((item) => item.sessionId));
  const next = program.find((item) => !doneToday.has(item.id)) || program[0];
  const completedToday = log.filter((item) => item.date === todayKey()).length;
  const weeklyCount = week.reduce((sum, day) => sum + day.count, 0);
  const filtered = drills.filter((drill) => (filter === 'הכול' || drill.type === filter) && `${drill.title} ${drill.type} ${drill.text}`.includes(search.trim()));

  useEffect(() => localStorage.setItem('playform-profile', JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem('playform-log', JSON.stringify(log)), [log]);

  function updateProfile(key, value) { setProfile((current) => ({ ...current, [key]: value })); }
  function startSession(item) { setSession(item); setChecked([]); }
  function openDemo(drill, queue = [drill]) { setDemoQueue(queue); setDemoIndex(Math.max(0, queue.findIndex((item) => item.id === drill.id))); setDemoDrill(drill); }
  function advanceDemo() { const nextIndex = demoIndex + 1; if (nextIndex < demoQueue.length) { setDemoIndex(nextIndex); setDemoDrill(demoQueue[nextIndex]); } else { setDemoDrill(null); setDemoQueue([]); } }
  function completeSession() {
    if (doneToday.has(session.id)) return;
    setLog((current) => [...current, { id: `${session.id}-${Date.now()}`, sessionId: session.id, name: session.name, date: todayKey(), minutes: session.minutes }]);
    setSession(null);
    setToast('האימון נשמר. עבודה טובה!');
    window.setTimeout(() => setToast(''), 2600);
  }

  return <div className="app">
    <aside className="sidebar">
      <a className="brand" href="#home" onClick={(event) => { event.preventDefault(); setPage('home'); }}><span className="brand-ball">●</span><span>PLAY<span>FORM</span></span></a>
      <p className="side-label">מרחב השחקן</p>
      <nav aria-label="ניווט ראשי">{navigation.map((item, index) => <button key={item.id} className={`nav-item ${page === item.id ? 'active' : ''}`} onClick={() => setPage(item.id)}><small>0{index + 1}</small>{item.label}<span>←</span></button>)}</nav>
      <div className="pitch" aria-hidden="true"><i /><b /><span /><em /></div>
      <p className="motto">התקדמות נבנית<br /><strong>אימון אחרי אימון.</strong></p>
      <small className="local-note">הנתונים נשמרים במכשיר הזה</small>
    </aside>
    <main className="main">
      <header className="topbar"><span><b>PLAYFORM</b><i>/</i>{navigation.find((item) => item.id === page)?.label}</span><div><small>עונת 2025 / 26</small><b className="avatar">{profile.position[0]}</b></div></header>
      {page === 'home' && <section className="content">
        <div className="heading"><div><p className="eyebrow">אזור השחקן שלך</p><h1>בונים משחק.<br /><span>מתקדמים כל יום.</span></h1><p className="intro">תוכנית אישית ל{profile.position}, רמה {profile.level}, מיקוד {profile.goal}, לקבוצה של {profile.players || 1} שחקנים.</p></div><div className="today-date"><small>היום</small><strong>{new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'long' }).format(new Date())}</strong><small>{new Intl.DateTimeFormat('he-IL', { weekday: 'long' }).format(new Date())}</small></div></div>
        <div className="dashboard">
          <div className="column">
            <section className="hero"><div className="hero-copy"><small className="hero-label"><i /> התוכנית השבועית שלך</small><p>האימון הבא שלך</p><h2>{next.name}</h2><small>{next.drills.slice(1, 3).map((drill) => drill.title).join(' · ')}</small><div className="hero-meta"><span>{next.minutes} דקות</span><i />{next.drills.length} תחנות<i />מיקוד {profile.goal}</div><button className="primary" onClick={() => startSession(next)}>פתח אימון <b>←</b></button></div><div className="hero-art"><span className="ring ring-one" /><span className="ring ring-two" /><span className="ball">●</span><small>{profile.position.toUpperCase()}<br />{profile.goal.toUpperCase()}</small></div></section>
            <section className="block"><div className="section-head"><div><small>הקצב שלך</small><h2>השבוע במגרש</h2></div><button onClick={() => setPage('progress')}>לכל ההתקדמות ←</button></div><div className="week-chart">{week.map((day) => <div className={`week-day ${day.today ? 'is-today' : ''}`} key={day.key}><small>{day.short}</small><div className="bar-track"><span style={{ height: `${day.count ? Math.min(100, 35 + day.count * 24) : 7}%` }} /></div><small>{day.day}</small></div>)}<div className="week-total"><b>{weeklyCount}</b><small>אימונים<br />השבוע</small></div></div></section>
            <section className="block"><div className="section-head"><div><small>נבנה לפי הפרופיל שלך</small><h2>מה בתוכנית</h2></div><button onClick={() => setPage('plan')}>לכל התוכנית ←</button></div><div className="session-list">{program.slice(0, 3).map((item, index) => <button className="session-row" key={item.id} onClick={() => startSession(item)}><small>0{index + 1}</small><span><b>{item.name}</b><small>{item.drills.slice(1, 3).map((drill) => drill.type).join(' · ')}</small></span><small>{item.minutes} דק׳</small><i>←</i></button>)}</div></section>
          </div>
          <aside className="rail">
            <section className="card profile"><div className="card-title"><b>פרופיל שחקן</b><small>עריכה</small></div><label htmlFor="position">עמדה במגרש</label><select id="position" value={profile.position} onChange={(event) => updateProfile('position', event.target.value)}>{positions.map((item) => <option key={item}>{item}</option>)}</select><label htmlFor="level">רמת משחק</label><select id="level" value={profile.level} onChange={(event) => updateProfile('level', event.target.value)}>{levels.map((item) => <option key={item}>{item}</option>)}</select><label htmlFor="goal">מטרה מרכזית</label><select id="goal" value={profile.goal} onChange={(event) => updateProfile('goal', event.target.value)}>{goals.map((item) => <option key={item}>{item}</option>)}</select><label htmlFor="players">כמה שחקנים משתתפים באימון?</label><select id="players" value={profile.players || 1} onChange={(event) => updateProfile('players', Number(event.target.value))}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 20].map((count) => <option key={count} value={count}>{count} שחקנים</option>)}</select><label className="days-label" htmlFor="days">אימונים בשבוע <b>{profile.days}</b></label><input id="days" type="range" min="2" max="4" value={profile.days} onChange={(event) => updateProfile('days', Number(event.target.value))} /><div className="range-ends"><small>2 ימים</small><small>4 ימים</small></div></section>
            <section className="card count-card"><small>היום שלך</small><div><strong>{String(completedToday).padStart(2, '0')}</strong><span>/ {profile.days} אימונים הושלמו</span></div><div className="progress-track"><span style={{ width: `${Math.min(100, completedToday / profile.days * 100)}%` }} /></div><p>{completedToday ? 'כל אימון הוא צעד קדימה.' : 'האימון הראשון שלך עוד מחכה.'}</p></section>
            <p className="safety">אימון טוב מתחיל בהקשבה לגוף. עצור אם מופיע כאב והתאם את העומס למצבך.</p>
          </aside>
        </div>
      </section>}
      {page === 'plan' && <section className="content"><div className="heading"><div><p className="eyebrow">התוכנית שלך</p><h1>תוכנית האימונים<br /><span>של {profile.position}.</span></h1><p className="intro">{program.length} אימונים בשבוע · {profile.players || 1} שחקנים · מיקוד {profile.goal} · רמה {profile.level}</p></div></div><div className="program-grid">{program.map((item, index) => <article className="program-card" key={item.id}><div><small>אימון 0{index + 1}</small><small>{doneToday.has(item.id) ? 'הושלם ✓' : `${item.minutes} דקות`}</small></div><h2>{item.name}</h2>{item.drills.map((drill) => <p key={drill.id}><i />{drill.title}<small>{drill.minutes} דק׳</small></p>)}<button className="outline" onClick={() => startSession(item)}>{doneToday.has(item.id) ? 'לצפייה באימון' : 'התחל אימון'} ←</button></article>)}</div><p className="disclaimer">כל אימון מותאם לעמדה, למטרה, לרמת המשחק ולמספר המשתתפים שהוגדרו. יש להתאים את העומס לגיל וליכולת.</p></section>}
      {page === 'library' && <section className="content"><div className="heading"><div><p className="eyebrow">ארגז הכלים שלך</p><h1>ספריית<br /><span>התרגילים.</span></h1><p className="intro">תרגילים לכל עמדה, רמה ומטרת משחק.</p></div><div className="today-date"><small>תרגילים</small><strong>{filtered.length}</strong><small>בספרייה</small></div></div><label className="search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="חיפוש תרגיל או מיומנות" aria-label="חיפוש תרגילים" /></label><div className="filters">{categories.map((item) => <button key={item} className={filter === item ? 'selected' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div>{filtered.length ? <div className="drill-grid">{filtered.map((drill, index) => <article className="drill-card" key={drill.id}><div className={`drill-art art-${index % 4}`}><small>0{index + 1}</small><b>{drill.type}</b><span /></div><div className="drill-body"><small>{drill.type} <i /> {drill.minutes} דק׳</small><h2>{drill.title}</h2><p>{drill.text}</p><div><span>{drill.level}</span><span>{drill.goals.includes(profile.goal) ? 'מתאים למטרה שלך' : drill.goals[0]}</span></div><button className="video-link library-video" type="button" onClick={() => openDemo(drill)}><span aria-hidden="true">▶</span> צפה בהדגמה</button></div></article>)}</div> : <div className="empty"><b>לא מצאנו תרגיל כזה</b><p>נסה מילה אחרת או קטגוריה שונה.</p></div>}</section>}
      {page === 'progress' && <section className="content"><div className="heading"><div><p className="eyebrow">הנתונים שלך</p><h1>רואים את<br /><span>העבודה.</span></h1><p className="intro">כל אימון שהשלמת מקרב אותך ליעד הבא.</p></div><div className="today-date"><small>אימונים השבוע</small><strong>{weeklyCount}</strong><small>היעד: {profile.days}</small></div></div><div className="metrics"><article><small>אימונים ב־7 ימים</small><b>{weeklyCount}</b><small>יעד אישי: {profile.days}</small></article><article><small>דקות אימון</small><b>{log.reduce((sum, item) => sum + item.minutes, 0)}</b><small>זמן מצטבר</small></article><article><small>אימונים שהושלמו</small><b>{log.length}</b><small>מאז תחילת המעקב</small></article></div><section className="block chart-block"><div className="section-head"><div><small>עקביות מנצחת</small><h2>שבעת הימים האחרונים</h2></div></div><div className="large-chart">{week.map((day) => <div className={`large-day ${day.today ? 'is-today' : ''}`} key={day.key}><small>{day.count || ''}</small><div><span style={{ height: `${day.count ? Math.min(90, 25 + day.count * 25) : 3}%` }} /></div><small>{day.short} {day.day}</small></div>)}</div></section><section className="block"><div className="section-head"><div><small>יומן עבודה</small><h2>האימונים האחרונים</h2></div>{log.length > 0 && <button className="reset" onClick={() => setLog([])}>איפוס היסטוריה</button>}</div>{log.length ? [...log].reverse().slice(0, 8).map((item) => <div className="history-row" key={item.id}><b>✓</b><strong>{item.name}</strong><span>{item.minutes} דקות</span><small>{new Intl.DateTimeFormat('he-IL', { day: 'numeric', month: 'short' }).format(new Date(`${item.date}T12:00:00`))}</small></div>) : <div className="empty"><b>האימון הראשון עוד לפניך</b><p>השלם אימון מהתוכנית והמעקב יתחיל להתמלא.</p></div>}</section></section>}
    </main>
    {demoDrill && <DemoModal drill={demoDrill} onEnded={advanceDemo} onClose={() => { setDemoDrill(null); setDemoQueue([]); }} queueIndex={demoIndex} queueLength={demoQueue.length} />}
    {session && <SessionModal session={session} checked={checked} setChecked={setChecked} done={doneToday.has(session.id)} onClose={() => setSession(null)} onComplete={completeSession} onDemo={(drill) => openDemo(drill, session.drills)} />}
    {toast && <div className="toast" role="status">✓ {toast}</div>}
  </div>;
}

const videoByDrill = {
  warm: { id: 'OL2_OrmhjW0', title: 'Dynamic Warm Up with Ball – 5 variations' },
  'first-touch': { id: 'TpksWMf9zOw', title: '3 Drills To Improve First Touch' },
  dribble: { id: '2QDqXO8g8Qs', title: 'Dribbling and close ball control' },
  passing: { id: 'nr6Z0cDNJqg', title: '2-touch Passing – receive and pass' },
  sprint: { id: '2Dt2DbjAKbo', title: 'Acceleration Training for Footballers' },
  reaction: { id: '0gBRxzG0zY8', title: 'Reactionary Agility for Football' },
  intervals: { id: '2Dt2DbjAKbo', title: 'Acceleration and shuttle conditioning' },
  shuttle: { id: '2Dt2DbjAKbo', title: 'Forward/backward shuttle runs' },
  strength: { id: 'CO-Mvpl0QUY', title: 'Bodyweight Workout for Footballers' },
  keeper: { id: 'y5DPfp1-oGc', title: 'Goalkeeper Footwork Drills' },
  'keeper-feet': { id: 'y5DPfp1-oGc', title: 'Goalkeeper Footwork and movement' },
  finish: { id: 'z_9yNkyLUek', title: 'Soccer Finishing Drills – Finishing Challenge' },
  cross: { id: 'mh-ZyNNZN0c', title: 'Improve Your Crossing Technique' },
  aerial: { id: 'qQTs1Qc_b5o', title: 'Training Exercise to Improve Heading Technique' },
  recovery: { id: '60Zr3pn69iM', title: 'Post Soccer Training Cool Down' },
};

function DemoModal({ drill, onClose, onEnded, queueIndex, queueLength }) {
  const [videoError, setVideoError] = useState(false);
  const [videoLoading, setVideoLoading] = useState(true);
  const playerHost = useRef(null);
  const playerRef = useRef(null);
  const endedRef = useRef(onEnded);
  const videoInfo = videoByDrill[drill.id];
  const searchUrl = "https://www.youtube.com/results?search_query=" + encodeURIComponent(drill.title + " football soccer training drill " + drill.positions?.[0]);
  endedRef.current = onEnded;
  useEffect(() => {
    if (!videoInfo) { setVideoLoading(false); return undefined; }
    let cancelled = false;
    let player;
    setVideoError(false); setVideoLoading(true);
    const createPlayer = () => {
      if (cancelled || !playerHost.current || !window.YT?.Player) return;
      player = new window.YT.Player(playerHost.current, {
        videoId: videoInfo.id,
        playerVars: { autoplay: 1, controls: 1, rel: 0, playsinline: 1, modestbranding: 1 },
        events: { onReady: (event) => { playerRef.current = event.target; event.target.unMute(); event.target.setVolume(100); event.target.playVideo(); setVideoLoading(false); }, onError: () => { setVideoLoading(false); setVideoError(true); }, onStateChange: (event) => { if (event.data === window.YT.PlayerState.PLAYING) { event.target.unMute(); event.target.setVolume(100); } if (event.data === window.YT.PlayerState.ENDED) endedRef.current(); } },
      });
    };
    if (window.YT?.Player) createPlayer();
    else {
      const previousReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { previousReady?.(); createPlayer(); };
      if (!document.querySelector('script[data-youtube-iframe-api]')) {
        const script = document.createElement('script'); script.src = 'https://www.youtube.com/iframe_api';
        script.dataset.youtubeIframeApi = 'true'; document.head.appendChild(script);
      }
    }
    return () => { cancelled = true; playerRef.current = null; try { player?.destroy(); } catch {} };
  }, [drill.id, videoInfo]);
  return <div className="modal-bg demo-bg" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-title">
      <header><small>סרטון הדרכה · {drill.minutes} דקות לתרגיל</small><button onClick={onClose} aria-label="סגירה">×</button></header>
      <h2 id="demo-title">{drill.title}</h2><p className="modal-intro">{drill.text}</p>
      {videoInfo ? <div className="real-video"><div ref={playerHost} />{videoLoading && !videoError && <div className="video-overlay">טוען סרטון...</div>}{videoError && <div className="video-overlay video-error"><b>הסרטון לא זמין כרגע</b><a href={searchUrl} target="_blank" rel="noreferrer">חפש סרטון חלופי ב־YouTube ↗</a></div>}</div> : <div className="real-video"><div className="video-overlay video-error"><b>הדגמה מותאמת לתרגיל: {drill.title}</b><a href={searchUrl} target="_blank" rel="noreferrer">פתח סרטוני הדגמה לתרגיל הזה ב־YouTube ↗</a></div></div>}
      <p className="video-note"><b>{videoInfo?.title || `חיפוש סרטון ממוקד: ${drill.title}`}</b><br />{videoInfo ? 'הסרטון המוכר מוגדר להתחיל אוטומטית עם קול. אם הדפדפן חוסם הפעלה אוטומטית עם קול, ייתכן שתידרש הפעלה ידנית.' : 'הקישור מחפש את שם התרגיל המדויק יחד עם אימון כדורגל והעמדה המתאימה, כדי שלא תקבל שוב הדגמה כללית של תרגיל אחר.'} {queueLength > 1 ? `(${queueIndex + 1} מתוך ${queueLength})` : ''}</p>
      <div className="demo-instructions"><b>דגשים לביצוע</b><ol><li>התחל בקצב נשלט והקפד על טכניקה נכונה.</li><li>{drill.text}</li><li>עצור למנוחה אם אתה מרגיש כאב או סחרחורת.</li></ol></div>
      <button className="primary finish" onClick={onEnded}>{queueIndex + 1 < queueLength ? 'דלג לתרגיל הבא' : 'סיום ההדגמה'} <b>←</b></button>
    </section></div>;
}
function SessionModal({ session, checked, setChecked, done, onClose, onComplete, onDemo }) {
  return <div className="modal-bg" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <header><small>{session.minutes} דקות · {session.drills.length} תחנות</small><button onClick={onClose} aria-label="סגירה">×</button></header>
      <h2 id="modal-title">{session.name}</h2>
      <p className="modal-intro">סמן כל תחנה לאחר שביצעת אותה. קח מנוחה לפי הצורך.</p>
      {session.drills.map((drill, index) => <div className={`modal-drill ${checked.includes(drill.id) ? 'checked' : ''}`} key={drill.id}>
        <label className="drill-check"><input type="checkbox" checked={checked.includes(drill.id)} onChange={() => setChecked((current) => current.includes(drill.id) ? current.filter((id) => id !== drill.id) : [...current, drill.id])} /><small>0{index + 1}</small><span><b>{drill.title}</b><small>{drill.text}</small></span></label>
        <button className="video-link" type="button" onClick={() => onDemo(drill)} aria-label={`פתח הדגמה עבור ${drill.title}`}><span aria-hidden="true">▶</span> צפה בהדגמה</button>
        <small className="drill-time">{drill.minutes} דק׳</small>
      </div>)}
      {done ? <p className="done-message">האימון כבר הושלם היום ✓</p> : <button className="primary finish" disabled={checked.length !== session.drills.length} onClick={onComplete}>{checked.length === session.drills.length ? 'סיימתי את האימון' : `סמן את כל התחנות · ${checked.length}/${session.drills.length}`} ←</button>}
      <p className="modal-safety">התאם את הקצב ליכולת שלך. כאב הוא סימן לעצור.</p>
    </section>
  </div>;
}

export default App;